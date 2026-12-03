from __future__ import annotations

from dataclasses import dataclass, replace
from datetime import date, datetime, timedelta
import hashlib
import json
from pathlib import Path
import re
from typing import Any
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup

from ..http import CachedClient


# Legacy article is an archive seed, not the current feed.
# Discover current Retail articles from Blizzard's official game index.
OFFICIAL_HOTFIX_INDEX = "https://news.blizzard.com/en-us/world-of-warcraft"
OFFICIAL_HOTFIX_URL = (
    "https://news.blizzard.com/en-us/article/24296142"
)

_DATE_RE = re.compile(
    r"^(January|February|March|April|May|June|July|August|"
    r"September|October|November|December)\s+\d{1,2},\s+\d{4}$"
)
_ARTICLE_DATE_RE = re.compile(r"hotfixes-([a-z]+)-(\d{1,2})-(20\d{2})")

_PERCENT_RE = re.compile(
    r"(?<![\d.])(?P<value>\d+(?:\.\d+)?)\s*%"
)

_OLD_PERCENT_RE = re.compile(
    r"\(was\s+(?P<value>\d+(?:\.\d+)?)\s*%\)",
    re.I,
)

_SECONDS_RE = re.compile(
    r"(?<![\d.])(?P<value>\d+(?:\.\d+)?)\s*"
    r"(?P<suffix>seconds?|sec)\b",
    re.I,
)

_OLD_SECONDS_RE = re.compile(
    r"\(was\s+(?P<value>\d+(?:\.\d+)?)\s*"
    r"(?:seconds?|sec)\)",
    re.I,
)

# Blizzard uses both "in PvP combat" and shorter wording such as "in PvP".
# The latter is safe to interpret as PvP-specific; other explicit wording
# should at least block a new snapshot until it can be reviewed.
_PVP_VALUE_CONTEXT_RE = re.compile(r"\bin\s+pvp\b", re.I)
_PVP_NOTE_CONTEXT_RE = re.compile(
    r"\b(?:in|during|for)\s+pvp\b|\bpvp[ -]only\b",
    re.I,
)
_PVP_EXCLUSION_RE = re.compile(
    r"\b(?:does\s+not|doesn['’]t|do\s+not|don['’]t)\s+"
    r"(?:apply\s+(?:to|in)|affect)\s+pvp\b",
    re.I,
)

_NAME_SPLIT_RE = re.compile(
    r"\s+(?:now\s+)?(?:increases|reduces|grants|causes|"
    r"deals|heals|empowers|(?:initial |direct )?damage|healing|absorption)\b",
    re.I,
)

_TARGET_OF_RE = re.compile(
    r"\bof\s+(?P<target>.+?)\s+by\s+"
    r"\d+(?:\.\d+)?\s*"
    r"(?:%|seconds?\b|sec\b)",
    re.I,
)


@dataclass(frozen=True)
class OfficialPvpHotfix:
    talent_name: str
    current_percent: float
    previous_percent: float | None
    target_hint: str | None
    text: str
    hotfix_date: date | None
    unit: str = "percent"
    mode: str = "absolute"
    context_path: tuple[str, ...] = ()
    source_url: str = OFFICIAL_HOTFIX_URL


def _clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", str(value or "")).strip()


def _normalize_name(value: str) -> str:
    return (
        _clean_text(value)
        .replace("’", "'")
        .replace("‘", "'")
        .replace("–", "-")
        .casefold()
        .removesuffix(" (pvp talent)")
        .strip()
    )


def _parse_date(value: str) -> date | None:
    text = _clean_text(value)
    if not _DATE_RE.fullmatch(text):
        return None
    try:
        return datetime.strptime(text, "%B %d, %Y").date()
    except ValueError:
        return None


def _direct_list_label(node) -> str:
    """Text owned by one list item, excluding nested sub-lists."""
    parts = []

    for child in getattr(
        node,
        "children",
        (),
    ):
        if getattr(
            child,
            "name",
            None,
        ) in {"ul", "ol"}:
            continue

        if hasattr(
            child,
            "get_text",
        ):
            value = child.get_text(
                " ",
                strip=True,
            )
        else:
            value = str(child)

        value = _clean_text(value)
        if value:
            parts.append(value)

    return _clean_text(
        " ".join(parts)
    )


def _inside_pvp_section(node) -> bool:
    """Recognize a leaf bullet nested below a Player versus Player label."""
    for parent in getattr(
        node,
        "parents",
        (),
    ):
        if getattr(
            parent,
            "name",
            None,
        ) != "li":
            continue

        label = _normalize_name(
            _direct_list_label(
                parent
            )
        )

        if label == "player versus player":
            return True

    return False



def _list_context_path(node) -> tuple[str, ...]:
    """Return stable outer->inner list labels surrounding one hotfix leaf."""
    labels = []
    parents = [
        parent
        for parent in getattr(node, "parents", ())
        if getattr(parent, "name", None) == "li"
    ]
    for parent in reversed(parents):
        label = _clean_text(_direct_list_label(parent))
        if not label:
            continue
        if _normalize_name(label) == "player versus player":
            continue
        labels.append(label)
    return tuple(labels)


def _hotfix_applies_to_catalog(
    hotfix: OfficialPvpHotfix,
    spec_catalog,
) -> bool:
    path = [
        _normalize_name(item)
        for item in hotfix.context_path
        if _clean_text(item)
    ]
    class_name = _normalize_name(
        getattr(spec_catalog, "class_name", "")
    )
    spec_name = _normalize_name(
        getattr(spec_catalog, "spec_name", "")
    )

    # The official article nests spec and hero headings below a class.
    # Current sibling spec names come from Raidbots; any other nested label
    # (such as a hero tree) does not narrow the specialization by itself.
    if path and class_name and path[0] != class_name:
        return False
    siblings = {
        _normalize_name(name)
        for name in getattr(spec_catalog, "class_spec_names", ())
    }
    if len(path) > 1 and path[1] in siblings and spec_name != path[1]:
        return False
    return True


def _extract_target_hint(
    text_before_was: str,
    *,
    unit: str,
) -> str | None:
    """Take the final 'of …' phrase immediately before the changed value.

    Talent names themselves can contain 'of' (Call of Ohn'ahra), so a regex
    beginning at the first 'of' is not safe.
    """
    unit_pattern = (
        r"(?:seconds?|sec)\b"
        if unit == "seconds"
        else r"%"
    )

    value_match = re.search(
        r"\s+by\s+"
        r"\d+(?:\.\d+)?\s*"
        + unit_pattern,
        text_before_was,
        re.I,
    )

    if value_match is None:
        return None

    prefix = text_before_was[
        :value_match.start()
    ]
    of_matches = list(
        re.finditer(
            r"\bof\b",
            prefix,
            re.I,
        )
    )

    if not of_matches:
        return None

    candidates = []

    for match in of_matches:
        candidate = _clean_text(
            prefix[
                match.end():
            ]
        )

        # The talent name itself may contain "of" (Call of Ohn'ahra).
        # Reject suffixes that still contain the action clause, then prefer
        # the longest remaining noun phrase. This also preserves names such
        # as "Prayer of Healing" instead of collapsing them to "Healing".
        if re.search(
            r"\b(?:now|increases|reduces|grants|causes|deals|heals)\b",
            candidate,
            re.I,
        ):
            continue

        if candidate:
            candidates.append(
                candidate
            )

    if not candidates:
        return None

    return max(
        candidates,
        key=len,
    )


def _parse_property_candidate(text, *, hotfix_date, context_path):
    """Parse a named property, never infer its meaning from a bare number.

    Nested bullets may inherit a subject explicitly named by their parent
    ("talents that apply ...:"). Keep that source scope and original prose.
    Count/time changes require both current and former values; unknown numeric
    prose still fails the article's coverage check.
    """
    number = r"\d+(?:\.\d+)?"
    previous = rf"\s*\(was\s+(?P<previous>{number})(?:\s+(?:seconds?|sec|yards?|times|targets))?\)\.?(?:\s+in PvP(?: combat)?)?\.?"
    patterns = [
        (rf"(?:(?P<name>.+?)\s+)?(?P<property>(?:spread\s+)?range|radius|cooldown|duration)\s+(?P<direction>increased|reduced|decreased)\s+(?P<operation>to|by)\s+(?P<current>{number})\s*(?P<unit>seconds?|sec|yards?|%)", None),
        (rf"(?P<name>.+?)\s+now\s+stacks\s+to\s+(?P<current>{number})\s+times", "stacks"),
        (rf"(?P<name>.+?)\s+now\s+(?:affects|spreads\s+to)\s+(?P<current>{number})\s+targets", "targets"),
        (rf"(?P<name>.+?)\s+now\s+allows\s+(?:a\s+)?maximum\s+of\s+(?P<current>{number})\s+.+?\s+to\s+be\s+active\s+at\s+a\s+time", "max_active"),
        (rf"(?P<name>.+?)\s+now\s+sacrifices\s+{number}%\s+health\s+every\s+(?P<current>{number})\s+seconds?", "interval"),
        (rf"(?P<name>.+?)\s+stuns\s+enemies\s+for\s+(?P<current>{number})\s+seconds?", "stun_duration"),
    ]
    for pattern, property_name in patterns:
        match = re.fullmatch(pattern + previous, text, re.I)
        # Relative radius tuning does not state a previous value.
        if match is None and property_name is None:
            match = re.fullmatch(pattern + r"\.", text, re.I)
        if match is None:
            continue
        values = match.groupdict()
        name = _clean_text(values.get("name") or "")
        name = re.sub(r"\s*\(PvP Talent\)\s*$|['’]s$", "", name, flags=re.I)
        if not name:
            for parent in reversed(context_path):
                inherited = re.search(r"\bthat\s+apply\s+(.+?):", parent, re.I)
                if inherited:
                    name = inherited[1]
                    break
        if not name:
            return None
        prop = property_name or str(values['property']).casefold().replace(' ', '_')
        unit = values.get('unit') or ('seconds' if prop in {'interval', 'stun_duration'} else 'count')
        unit = 'percent' if unit == '%' else 'seconds' if re.fullmatch(r'seconds?|sec', unit, re.I) else 'yards' if unit.casefold().startswith('yard') else unit
        relative = values.get('operation') == 'by'
        if relative and unit != 'percent':
            return None
        mode = ('property_relative_increase' if values.get('direction', '').casefold() == 'increased'
                else 'property_relative_reduction') if relative else 'property_absolute'
        return OfficialPvpHotfix(
            talent_name=name, current_percent=float(values['current']),
            previous_percent=float(values['previous']) if values.get('previous') else None,
            target_hint=prop, text=text, hotfix_date=hotfix_date, unit=unit,
            mode=mode, context_path=context_path,
        )
    return None


def _parse_candidate(
    text: str,
    *,
    hotfix_date: date | None,
    in_pvp_section: bool = False,
    context_path: tuple[str, ...] = (),
) -> OfficialPvpHotfix | None:
    text = _clean_text(text)

    if _PVP_EXCLUSION_RE.search(text):
        return None

    if (
        "pvp combat" not in text.casefold()
        and _PVP_VALUE_CONTEXT_RE.search(text) is None
        and not in_pvp_section
    ):
        return None

    # Modern Blizzard bullets sometimes put the hero-tree heading inline.
    # Keep it as scope and retain the verbatim source text for provenance.
    prefixed = re.fullmatch(r"(?P<scope>[^:]+):\s*(?P<body>.+)", text)
    if prefixed and context_path:
        child = _parse_candidate(prefixed["body"], hotfix_date=hotfix_date,
            in_pvp_section=in_pvp_section, context_path=(*context_path, prefixed["scope"]))
        if child is not None:
            return replace(child, text=text)

    # A percentage and a duration can coexist if the duration is explicitly
    # a constant qualifier, and only the percentage has a previous value.
    periodic = re.fullmatch(
        r"(?P<name>.+?) now causes (?P<target>.+?) to heal for an additional "
        r"(?P<current>\d+(?:\.\d+)?)% over (?P<duration>\d+(?:\.\d+)?) seconds? "
        r"in PvP(?: combat)? \(was (?P<previous>\d+(?:\.\d+)?)%\)\.", text, re.I)
    if periodic:
        return OfficialPvpHotfix(periodic["name"], float(periodic["current"]),
            float(periodic["previous"]), periodic["target"], text, hotfix_date,
            context_path=context_path)

    # Explicit source/trigger chance, not an arbitrary percentage in the talent.
    chance = re.fullmatch(
        r"(?P<name>.+?)['\u2019]s chance to be activated by (?P<target>.+?) "
        r"increased to (?P<current>\d+(?:\.\d+)?)% in PvP(?: combat)?\.", text, re.I)
    if chance:
        return OfficialPvpHotfix(chance["name"], float(chance["current"]), None,
            chance["target"], text, hotfix_date, context_path=context_path)

    property_change = _parse_property_candidate(
        text, hotfix_date=hotfix_date, context_path=context_path,
    )
    if property_change is not None:
        return property_change

    # We only auto-overlay notes that state an absolute current percentage.
    # Relative-only notes such as "damage increased by 20%" remain owned by
    # the exact-build effect pipeline because applying them to arbitrary
    # tooltip numbers would be unsafe.
    output_tuning = re.match(
        r"^(?P<name>.+?)\s+(?P<output>(?:initial |direct |periodic )?damage|healing|absorb(?:ption)?)"
        r"\s+(?:is\s+)?(?:no longer\s+)?(?:increased|i0ncreased|reduced)\s+by\s+"
        r"\d+(?:\.\d+)?%", text, re.I)
    split = _NAME_SPLIT_RE.search(text)
    if output_tuning:
        raw_name = output_tuning["name"].strip()
    elif split is not None:
        raw_name = text[:split.start()].strip()
    else:
        return None
    raw_name = re.sub(
        r"\s*\(PvP Talent\)\s*$",
        "",
        raw_name,
        flags=re.I,
    )

    if not raw_name:
        return None

    before_pvp = re.split(
        r"\bin PvP(?: combat)?\b",
        text,
        maxsplit=1,
        flags=re.I,
    )[0]

    before_was = re.split(
        r"\(was\b",
        before_pvp,
        maxsplit=1,
        flags=re.I,
    )[0]

    percent_values = [
        float(match.group("value"))
        for match in _PERCENT_RE.finditer(
            before_was
        )
    ]
    second_values = [
        float(match.group("value"))
        for match in _SECONDS_RE.finditer(
            before_was
        )
    ]

    # One directive must describe one unit family. Mixed-unit bullets stay
    # with the exact-build pipeline rather than relying on positional guesses.
    if percent_values and second_values:
        return None

    if percent_values:
        unit = "percent"
        values = percent_values
        previous_match = (
            _OLD_PERCENT_RE.search(
                text
            )
        )
    elif second_values:
        unit = "seconds"
        values = second_values
        previous_match = (
            _OLD_SECONDS_RE.search(
                text
            )
        )
    else:
        return None

    previous = (
        float(previous_match.group("value"))
        if previous_match
        else None
    )

    # Relative PvP tuning is not applied as a second text multiplier:
    # exact-build mechanics already contain the server-side coefficient/aura.
    # We still parse it so the refresh can prove that the corresponding
    # mechanic is present instead of silently publishing stale source data.
    removal_tuning = re.search(
        r"\bno\s+longer\s+"
        r"(?P<direction>increased|reduced)\s+by\s+"
        r"(?P<value>\d+(?:\.\d+)?)\s*%",
        before_was,
        re.I,
    )

    relative_tuning = re.search(
        r"\b(?P<direction>increased|i0ncreased|reduced)\s+by\s+"
        r"(?P<value>\d+(?:\.\d+)?)\s*%",
        before_was,
        re.I,
    )

    mode = "absolute"

    if removal_tuning is not None:
        direction = (
            removal_tuning
            .group("direction")
            .casefold()
        )
        direction = direction.replace("i0ncreased", "increased")
        return OfficialPvpHotfix(
            talent_name=raw_name,
            current_percent=float(
                removal_tuning.group("value")
            ),
            previous_percent=None,
            target_hint=None,
            text=text,
            hotfix_date=hotfix_date,
            unit="percent",
            mode=(
                "remove_relative_increase"
                if direction == "increased"
                else "remove_relative_reduction"
            ),
            context_path=context_path,
        )

    if (
        unit == "percent"
        and relative_tuning is not None
        and previous is None
        and not re.search(r"\bnow\s+(?:increases|reduces|grants|causes)\b", before_was, re.I)
    ):
        direction = (
            relative_tuning
            .group("direction")
            .casefold()
        )
        direction = direction.replace("i0ncreased", "increased")
        output = output_tuning["output"].casefold() if output_tuning else ""
        spec_wide = (
            re.fullmatch(r"all(?:\s+spell\s+and\s+ability)?", _normalize_name(raw_name)) is not None
            and output in {"damage", "healing"}
        )
        return OfficialPvpHotfix(
            talent_name=(
                "__SPEC_HEALING__" if spec_wide and output == "healing"
                else "__SPEC_DAMAGE__" if spec_wide
                else raw_name
            ),
            current_percent=float(
                relative_tuning.group("value")
            ),
            previous_percent=None,
            target_hint=None,
            text=text,
            hotfix_date=hotfix_date,
            unit="percent",
            mode=(
                (
                    "spec_relative_increase"
                    if direction == "increased"
                    else "spec_relative_reduction"
                )
                if spec_wide
                else (
                    "relative_increase"
                    if direction == "increased"
                    else "relative_reduction"
                )
            ),
            context_path=context_path,
        )

    if (
        previous is None
        and " now " not in text.casefold()
    ):
        return None

    target_hint = _extract_target_hint(
        before_was,
        unit=unit,
    )

    return OfficialPvpHotfix(
        talent_name=raw_name,
        current_percent=values[-1],
        previous_percent=previous,
        target_hint=target_hint,
        text=text,
        hotfix_date=hotfix_date,
        unit=unit,
        mode="absolute",
        context_path=context_path,
    )


def _top_level_section_marker(
    node,
    text: str,
) -> str | None:
    """Return a normalized article-section label for top-level headings.

    Blizzard's rolling hotfix article has used both heading tags and
    bold paragraphs for section names over time. Nested class/spec labels
    live inside list items and must not change the active section.
    """
    if getattr(
        node,
        "find_parent",
        None,
    ) is None:
        return None

    if node.find_parent("li") is not None:
        return None

    name = getattr(
        node,
        "name",
        None,
    )

    is_heading = name in {
        "h2", "h3", "h4", "h5", "h6"
    }

    is_bold_paragraph = (
        name == "p"
        and node.find(
            ["strong", "b"]
        ) is not None
        and len(text) <= 80
    )

    if not (
        is_heading
        or is_bold_paragraph
    ):
        return None

    return _normalize_name(
        text
    )


def parse_official_pvp_hotfixes(
    html: str,
    *,
    recent_days: int | None = 14,
    article_date: date | None = None,
) -> list[OfficialPvpHotfix]:
    soup = BeautifulSoup(html, "lxml")
    article_body = soup.select_one("section.blog")
    content = article_body if article_body is not None else soup

    current_date = None
    active_section = None
    parsed: list[OfficialPvpHotfix] = []
    dates_with_entries: set[date] = set()
    numeric_pvp_dates: set[date] = set()
    unparsed_numeric_pvp: list[tuple[date, str]] = []

    for node in content.find_all(
        ["h1", "h2", "h3", "h4", "p", "li"]
    ):
        text = _clean_text(
            node.get_text(" ", strip=True)
        )

        maybe_date = _parse_date(text) if node.name != "li" and node.find_parent("li") is None else None
        if maybe_date is not None:
            current_date = maybe_date
            active_section = None
            continue

        # A changed date format must not make new directives inherit the
        # preceding day's date and bypass the rolling-window coverage check.
        if (
            node.name in {"h2", "h3", "h4"}
            and re.search(r"\b20\d{2}\b", text)
            and re.search(
                r"January|February|March|April|May|June|July|August|"
                r"September|October|November|December|\b20\d{2}-\d{1,2}-\d{1,2}\b",
                text,
                re.I,
            )
            and not text.casefold().startswith("hotfixes")
        ):
            raise RuntimeError(
                f"Unrecognized Blizzard hotfix date heading: {text}"
            )

        section_marker = (
            _top_level_section_marker(
                node,
                text,
            )
        )

        if section_marker is not None:
            if (
                section_marker
                == "player versus player"
            ):
                active_section = "pvp"
            elif section_marker == "classes":
                active_section = "classes"
            else:
                active_section = None

        if node.name != "li":
            continue

        # Parent list items include all nested child text. Only leaf bullets
        # are actual hotfix statements.
        if node.find("li") is not None:
            continue

        if current_date is not None and text:
            dates_with_entries.add(current_date)

        context_path = (
            _list_context_path(
                node
            )
        )
        inside_pvp = (
            active_section == "pvp"
            or _inside_pvp_section(
                node
            )
        )

        pve_only = re.fullmatch(
            r"All (?:spell and ability )?(?P<output>damage|healing)(?: done)? "
            r"(?P<direction>increased|reduced) by (?P<value>\d+(?:\.\d+)?)%\. "
            r"Does not (?:affect|apply to) PvP combat\.", text, re.I)
        if active_section == "classes" and not inside_pvp and pve_only:
            # PvP coefficients are ratios against the PvE baseline. A PvE-only
            # change can therefore change that ratio even when PvP output is unchanged.
            item = OfficialPvpHotfix(
                "__SPEC_DAMAGE__" if pve_only["output"].casefold() == "damage" else "__SPEC_HEALING__",
                float(pve_only["value"]), None, None, text, current_date,
                mode="spec_pve_relative_increase" if pve_only["direction"].casefold() == "increased"
                    else "spec_pve_relative_reduction", context_path=context_path)
        elif inside_pvp:
            item = _parse_candidate(
                text,
                hotfix_date=current_date,
                in_pvp_section=True,
                context_path=context_path,
            )
        elif (
            active_section == "classes"
            and _PVP_EXCLUSION_RE.search(text) is None
        ):
            candidate = _parse_candidate(
                text,
                hotfix_date=current_date,
                in_pvp_section=True,
                context_path=context_path,
            )
            old_pattern = (
                _OLD_SECONDS_RE
                if (
                    candidate is not None
                    and candidate.unit
                    == "seconds"
                )
                else _OLD_PERCENT_RE
            )
            old_values = (
                list(
                    old_pattern.finditer(
                        text
                    )
                )
                if candidate is not None
                else []
            )
            item = (
                replace(
                    candidate,
                    mode="class_absolute",
                )
                if (
                    candidate is not None
                    and candidate.mode
                    == "absolute"
                    and candidate.previous_percent
                    is not None
                    and len(old_values) == 1
                )
                else None
            )
        else:
            # Some Blizzard entries name the PvP context without being nested
            # below a Player versus Player heading.
            item = _parse_candidate(
                text,
                hotfix_date=current_date,
                in_pvp_section=False,
                context_path=context_path,
            )

        if item is not None:
            parsed.append(item)

        # A new numeric PvP directive must not vanish while older, known
        # directives keep the scheduled build green. Check the newest date
        # with a numeric PvP leaf; earlier unsupported prose belongs to the
        # historical article and is not silently reinterpreted as current.
        if (
            current_date is not None
            and (inside_pvp or _PVP_NOTE_CONTEXT_RE.search(text))
            and re.search(r"\d", text)
            and _PVP_EXCLUSION_RE.search(text) is None
            and not text.casefold().startswith(("developers' notes:", "developers’ notes:", "developer's notes:"))
        ):
            numeric_pvp_dates.add(current_date)
            if item is None:
                unparsed_numeric_pvp.append((current_date, text))

    if numeric_pvp_dates:
        latest_numeric_date = max(numeric_pvp_dates)
        new_unparsed = [
            text for when, text in unparsed_numeric_pvp
            if when == latest_numeric_date
        ]
        if new_unparsed:
            raise RuntimeError(
                "Unparsed numeric PvP hotfix on "
                f"{latest_numeric_date.isoformat()}: "
                + "; ".join(new_unparsed)
            )

    if not parsed:
        # A newly rolled article may contain no PvP tuning. Accept that only
        # when the actual article body has entries for the date in its URL.
        if article_body is not None and article_date in dates_with_entries:
            return []
        raise RuntimeError(
            "Official Blizzard hotfix page yielded no parseable PvP "
            "percentage changes; refusing to claim fresh verification."
        )

    if not any(item.hotfix_date is not None for item in parsed):
        raise RuntimeError(
            "Official Blizzard PvP hotfix dates were not recognized; "
            "refusing to claim fresh verification."
        )

    dated = [
        item.hotfix_date
        for item in parsed
        if item.hotfix_date is not None
    ]

    if dated and recent_days is not None:
        cutoff = max(dated) - timedelta(
            days=max(0, int(recent_days) - 1)
        )
        parsed = [
            item
            for item in parsed
            if (
                item.hotfix_date is None
                or item.hotfix_date >= cutoff
            )
        ]

    # Apply chronologically. If Blizzard changes the same talent more than
    # once inside the rolling article, an older "was X" transition runs
    # before the newer one instead of overwriting it backwards.
    parsed.sort(
        key=lambda item: (
            item.hotfix_date or date.min,
            item.talent_name.casefold(),
            item.text,
        )
    )

    return parsed


def published_hotfix_keys(
    data_dir: str | Path,
) -> set[tuple[str, str]]:
    """Read official changes carried by the last verified site snapshot."""
    keys = set()
    for path in sorted(Path(data_dir).glob("*.json")):
        if path.name == "manifest.json":
            continue
        payload = json.loads(path.read_text(encoding="utf-8"))
        report = payload.get("official_hotfixes") or {}
        for status in ("applied", "already_current"):
            for item in report.get(status, []):
                if item.get("date") and item.get("text"):
                    keys.add((str(item["date"]), str(item["text"])))
    return keys


def select_official_pvp_hotfixes(
    html: str,
    *,
    previous_keys: set[tuple[str, str]] | None = None,
    recent_days: int = 14,
) -> list[OfficialPvpHotfix]:
    """Keep earlier verified directives while Blizzard still publishes them.

    A server-side PvP hotfix can outlive the recent-news window while the
    client-build spell dumps still contain its old value. The old verified
    dataset supplies only the identity of the previously published directive;
    its numbers are always re-read from Blizzard's current article. If an
    announcement disappears, require review before dropping its correction.
    """
    recent = parse_official_pvp_hotfixes(html, recent_days=recent_days)
    if not previous_keys:
        return recent

    all_items = parse_official_pvp_hotfixes(html, recent_days=None)
    def key(item: OfficialPvpHotfix) -> tuple[str, str]:
        return (
            item.hotfix_date.isoformat() if item.hotfix_date else "",
            item.text,
        )

    available = {key(item) for item in all_items}
    missing = previous_keys - available
    if missing:
        example_date, example_text = sorted(missing)[0]
        raise RuntimeError(
            "Previously verified Blizzard PvP hotfix disappeared from "
            f"the official article ({example_date}: {example_text}); "
            "refusing to publish an unverified older spell value."
        )

    selected = {item for item in recent}
    selected.update(item for item in all_items if key(item) in previous_keys)
    return sorted(
        selected,
        key=lambda item: (
            item.hotfix_date or date.min,
            item.talent_name.casefold(),
            item.text,
        ),
    )


def _official_article_id(url: str) -> str:
    """Validate source ownership; never follow arbitrary links from stored data."""
    parsed = urlsplit(url)
    match = re.fullmatch(r"/en-us/article/(\d+)(?:/hotfixes-[a-z]+-\d{1,2}-20\d{2})?/?", parsed.path)
    if (parsed.scheme != "https" or parsed.netloc != "news.blizzard.com"
            or parsed.query or parsed.fragment or match is None):
        raise ValueError(f"Not an official Retail hotfix article URL: {url}")
    return match[1]


def _official_article_date(url: str) -> date | None:
    slug = urlsplit(url).path.rstrip("/").rsplit("/", 1)[-1]
    match = _ARTICLE_DATE_RE.fullmatch(slug)
    if match is None:
        return None
    try:
        return datetime.strptime("-".join(match.groups()), "%B-%d-%Y").date()
    except ValueError:
        return None


def discover_official_hotfix_articles(html: str) -> list[str]:
    """Find Retail rolling articles, excluding Classic/Forever and other games."""
    candidates = {}
    for anchor in BeautifulSoup(html, "lxml").find_all("a", href=True):
        url = urljoin(OFFICIAL_HOTFIX_INDEX, anchor["href"])
        try:
            identity = _official_article_id(url)
        except ValueError:
            continue
        published = _official_article_date(url)
        if published is None:
            continue
        if identity not in candidates or published > candidates[identity][0]:
            candidates[identity] = (published, url)
    if not candidates:
        raise RuntimeError("No Retail hotfix article found on Blizzard's official game index")
    return [url for _, url in sorted(candidates.values(), reverse=True)]


def published_hotfix_sources(data_dir: str | Path) -> set[str]:
    """Keep the article identities used by previous verified publications."""
    sources = set()
    for path in sorted(Path(data_dir).glob("*.json")):
        if path.name == "manifest.json":
            continue
        payload = json.loads(path.read_text(encoding="utf-8"))
        report = payload.get("official_hotfixes") or {}
        for url in report.get("source_urls") or [report.get("source_url")]:
            if url:
                _official_article_id(url)
                sources.add(url)
    return sources


async def fetch_official_pvp_hotfixes(
    client: CachedClient,
    *,
    previous_keys: set[tuple[str, str]] | None = None,
    previous_sources: set[str] | None = None,
) -> list[OfficialPvpHotfix]:
    current_urls = discover_official_hotfix_articles(
        await client.get_text(OFFICIAL_HOTFIX_INDEX))
    urls = {}
    for url in sorted(previous_sources or ({OFFICIAL_HOTFIX_URL} if previous_keys else set())):
        urls[_official_article_id(url)] = url
    for url in reversed(current_urls):
        urls[_official_article_id(url)] = url

    previous_keys = previous_keys or set()
    all_items = {}
    current_ids = {_official_article_id(url) for url in current_urls}
    current_dates: set[date] = set()
    for identity, url in urls.items():
        html = await client.get_text(url)
        article_date = _official_article_date(url)
        try:
            items = parse_official_pvp_hotfixes(html, recent_days=None, article_date=article_date)
        except RuntimeError as exc:
            raise RuntimeError(f"Blizzard article {url}: {exc}") from exc
        if identity in current_ids:
            current_dates.update(item.hotfix_date for item in items if item.hotfix_date)
            if not items and article_date is not None:
                current_dates.add(article_date)
        for item in items:
            key = (item.hotfix_date.isoformat() if item.hotfix_date else "", item.text)
            item = replace(item, source_url=url)
            # The same wording can legitimately occur under different class
            # and spec headings. Deduplicate full directive identity, not text.
            identity_key = (key, item.context_path, item.talent_name, item.mode, item.unit)
            if identity_key in all_items and replace(all_items[identity_key], source_url=url) != item:
                raise RuntimeError(f"Conflicting Blizzard directive across articles: {identity_key}")
            all_items[identity_key] = item
    missing = previous_keys - {key[0] for key in all_items}
    if missing:
        raise RuntimeError(f"Previously verified Blizzard PvP hotfix missing from source articles: {sorted(missing)[0]}")
    newest = max(current_dates)
    previous_dates = [date.fromisoformat(day) for day, _ in previous_keys]
    if previous_dates and newest < max(previous_dates):
        raise RuntimeError("Blizzard current article is older than the verified directive history")
    # Include every parsed directive since the previous publication, not just
    # the last 14 days: a prolonged outage must not discard intervening tuning.
    # Anchor the tuning window to actual changes. A bulletin with no tuning
    # should not age out earlier directives that still affect the client.
    latest_change = max((item.hotfix_date for item in all_items.values() if item.hotfix_date), default=newest)
    cutoff = latest_change - timedelta(days=13)
    if previous_dates:
        cutoff = min(max(previous_dates), cutoff)
    selected = {item for key, item in all_items.items()
                if key[0] in previous_keys or (item.hotfix_date and item.hotfix_date >= cutoff)}
    context_keys = {(item.hotfix_date, item.context_path, item.talent_name) for item in selected
                    if item.mode.startswith("spec_relative_")}
    selected.update(item for item in all_items.values()
                    if item.mode.startswith("spec_pve_relative_")
                    and (item.hotfix_date, item.context_path, item.talent_name) in context_keys)
    return sorted(selected,
        key=lambda item: (item.hotfix_date or date.min, item.talent_name.casefold(), item.text,
                          item.context_path, item.mode),
    )


def _hotfix_dict(
    item: OfficialPvpHotfix,
) -> dict:
    return {
        "talent_name":
            item.talent_name,
        "current_percent":
            item.current_percent,
        "previous_percent":
            item.previous_percent,
        "target_hint":
            item.target_hint,
        "text":
            item.text,
        "hotfix_date": (
            item.hotfix_date.isoformat()
            if item.hotfix_date
            else None
        ),
        "unit":
            item.unit,
        "mode":
            item.mode,
        "context_path":
            list(item.context_path),
        "source_url":
            item.source_url,
    }


def snapshot_for_hotfixes(
    hotfixes: list[OfficialPvpHotfix],
) -> dict:
    items = [
        _hotfix_dict(item)
        for item in hotfixes
    ]
    canonical = json.dumps(
        items,
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    )
    dated = [
        item.hotfix_date
        for item in hotfixes
        if item.hotfix_date is not None
    ]

    return {
        "source":
            "Blizzard official hotfixes",
        "source_url": max(hotfixes, key=lambda item: item.hotfix_date or date.min).source_url if hotfixes else OFFICIAL_HOTFIX_URL,
        "source_urls": sorted({item.source_url for item in hotfixes}),
        "latest_date": (
            max(dated).isoformat()
            if dated
            else None
        ),
        "snapshot_hash":
            hashlib.sha256(
                canonical.encode("utf-8")
            ).hexdigest(),
        "items":
            items,
    }


def hotfixes_from_snapshot(
    snapshot: dict,
) -> list[OfficialPvpHotfix]:
    if (
        not isinstance(snapshot, dict)
        or not isinstance(
            snapshot.get("items"),
            list,
        )
    ):
        raise ValueError(
            "Invalid official hotfix snapshot"
        )

    result = []

    for raw in snapshot["items"]:
        raw_date = raw.get(
            "hotfix_date"
        )
        result.append(
            OfficialPvpHotfix(
                talent_name=str(
                    raw["talent_name"]
                ),
                current_percent=float(
                    raw["current_percent"]
                ),
                previous_percent=(
                    float(
                        raw[
                            "previous_percent"
                        ]
                    )
                    if raw.get(
                        "previous_percent"
                    )
                    is not None
                    else None
                ),
                target_hint=(
                    str(raw["target_hint"])
                    if raw.get(
                        "target_hint"
                    )
                    else None
                ),
                text=str(
                    raw["text"]
                ),
                hotfix_date=(
                    date.fromisoformat(
                        str(raw_date)
                    )
                    if raw_date
                    else None
                ),
                unit=str(
                    raw.get("unit")
                    or "percent"
                ),
                mode=str(
                    raw.get("mode")
                    or "absolute"
                ),
                context_path=tuple(
                    str(item)
                    for item in (
                        raw.get("context_path")
                        or []
                    )
                ),
                source_url=str(
                    raw.get(
                        "source_url"
                    )
                    or OFFICIAL_HOTFIX_URL
                ),
            )
        )

    calculated = snapshot_for_hotfixes(
        result
    )

    expected_hash = snapshot.get(
        "snapshot_hash"
    )
    if (
        expected_hash
        and expected_hash
        != calculated[
            "snapshot_hash"
        ]
    ):
        raise ValueError(
            "Official hotfix snapshot hash mismatch"
        )

    return result


def write_hotfix_snapshot(
    path: str | Path,
    hotfixes: list[OfficialPvpHotfix],
) -> dict:
    snapshot = snapshot_for_hotfixes(
        hotfixes
    )
    Path(path).write_text(
        json.dumps(
            snapshot,
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    return snapshot


def read_hotfix_snapshot(
    path: str | Path,
) -> tuple[list[OfficialPvpHotfix], dict]:
    snapshot = json.loads(
        Path(path).read_text(
            encoding="utf-8"
        )
    )
    hotfixes = hotfixes_from_snapshot(
        snapshot
    )
    canonical = snapshot_for_hotfixes(
        hotfixes
    )
    return hotfixes, canonical


def _format_number(
    value: float,
) -> str:
    if abs(
        value - round(value)
    ) <= 1e-9:
        return str(
            int(
                round(value)
            )
        )
    return f"{value:g}"



_COMPOSITE_PERCENT_RE = re.compile(
    r"\(\s*(?P<value>\d+(?:\.\d+)?)"
    r"(?P<tail>\s*\+\s*\d+(?:\.\d+)?\s*\)\s*%)"
)


@dataclass(frozen=True)
class _ValueMatch:
    token: str
    value: float
    start_pos: int
    end_pos: int

    def group(self, key=0):
        if key == 0:
            return self.token
        if key == "value":
            return _format_number(self.value)
        raise IndexError(key)

    def start(self, *_):
        return self.start_pos

    def end(self, *_):
        return self.end_pos


def _value_matches(
    segment: str,
    *,
    unit: str,
):
    if unit != "percent":
        return list(_SECONDS_RE.finditer(segment))

    composite = list(
        _COMPOSITE_PERCENT_RE.finditer(
            segment
        )
    )
    occupied = [
        (match.start(), match.end())
        for match in composite
    ]

    result = [
        _ValueMatch(
            token=match.group(0),
            value=float(match.group("value")),
            start_pos=match.start(),
            end_pos=match.end(),
        )
        for match in composite
    ]

    for match in _PERCENT_RE.finditer(
        segment
    ):
        if any(
            start <= match.start() < end
            for start, end in occupied
        ):
            continue
        result.append(match)

    return sorted(
        result,
        key=lambda match: match.start(),
    )


def _value_pattern(
    unit: str,
):
    return (
        _SECONDS_RE
        if unit == "seconds"
        else _PERCENT_RE
    )


def _match_value(
    match,
) -> float:
    return float(
        match.group("value")
    )


def _replacement_token(
    value: float,
    *,
    unit: str,
    template: str | None = None,
) -> str:
    number = _format_number(
        value
    )

    if unit == "seconds":
        template_cf = str(
            template
            or ""
        ).casefold()

        if "second" in template_cf:
            suffix = (
                "second"
                if abs(value - 1.0)
                <= 1e-9
                else "seconds"
            )
        else:
            suffix = "sec"

        return f"{number} {suffix}"

    if unit == "percent" and template:
        composite = _COMPOSITE_PERCENT_RE.fullmatch(
            str(template)
        )
        if composite is not None:
            return (
                str(template)[:composite.start("value")]
                + number
                + str(template)[composite.end("value"):]
            )

    return f"{number}%"


def _target_terms(
    target_hint: str | None,
) -> list[str]:
    if not target_hint:
        return []

    # Blizzard often writes "Slam and Mortal Strike" while the client
    # tooltip says "Mortal Strike and Slam". Match all named pieces without
    # making word order part of correctness.
    parts = re.split(
        r"\s*(?:,|\band\b|\bor\b)\s*",
        _normalize_name(
            target_hint
        ),
        flags=re.I,
    )

    return [
        part.strip(" .:")
        for part in parts
        if len(
            part.strip(" .:")
        ) >= 2
    ]


def _line_contains_target(
    line: str,
    target_hint: str | None,
) -> bool:
    terms = _target_terms(
        target_hint
    )

    if not terms:
        return True

    line_cf = _normalize_name(
        line
    )

    return all(
        term in line_cf
        for term in terms
    )


def _target_region(
    text: str,
    target_hint: str | None,
) -> tuple[int, int] | None:
    if not target_hint:
        return (0, len(text))

    offset = 0
    matches = []

    for line in str(
        text
        or ""
    ).splitlines(True):
        line_end = (
            offset
            + len(line)
        )

        if _line_contains_target(
            line,
            target_hint,
        ):
            matches.append(
                (offset, line_end)
            )

        offset = line_end

    if len(matches) == 1:
        return matches[0]

    return None


def _target_tail_offset(
    segment: str,
    target_hint: str | None,
) -> int | None:
    terms = _target_terms(
        target_hint
    )

    if not terms:
        return None

    segment_cf = _normalize_name(
        segment
    )
    ends = []

    for term in terms:
        position = segment_cf.find(
            term
        )
        if position < 0:
            return None
        ends.append(
            position
            + len(term)
        )

    # _normalize_name only changes punctuation/case/whitespace. For the
    # short one-line target regions used here, a normalized offset is a safe
    # lower bound for choosing values that occur after every named target.
    return max(ends)


def _select_value_match(
    segment: str,
    *,
    hotfix: OfficialPvpHotfix,
    prefer_previous: bool,
):
    matches = _value_matches(
        segment,
        unit=hotfix.unit,
    )

    if not matches:
        return None

    if (
        prefer_previous
        and hotfix.previous_percent
        is not None
    ):
        exact = [
            match
            for match in matches
            if abs(
                _match_value(match)
                - hotfix.previous_percent
            ) <= 1e-9
        ]

        if len(exact) == 1:
            return exact[0]

    tail = _target_tail_offset(
        segment,
        hotfix.target_hint,
    )

    if tail is not None:
        after_target = [
            match
            for match in matches
            if match.start() >= tail
        ]

        if len(after_target) == 1:
            return after_target[0]

    if len(matches) == 1:
        return matches[0]

    return None


def _region_has_current_value(
    segment: str,
    hotfix: OfficialPvpHotfix,
) -> bool:
    matches = _value_matches(
        segment,
        unit=hotfix.unit,
    )

    candidates = matches
    tail = _target_tail_offset(
        segment,
        hotfix.target_hint,
    )

    if tail is not None:
        after_target = [
            match
            for match in matches
            if match.start() >= tail
        ]
        if after_target:
            candidates = after_target

    return any(
        abs(
            _match_value(match)
            - hotfix.current_percent
        ) <= 1e-9
        for match in candidates
    )


def _replace_one_percent(
    *,
    pve_tooltip: str,
    pvp_tooltip: str,
    hotfix: OfficialPvpHotfix,
) -> tuple[str, dict[str, Any] | None, str]:
    region = _target_region(
        pvp_tooltip,
        hotfix.target_hint,
    )

    if region is None:
        return (
            pvp_tooltip,
            None,
            "AMBIGUOUS_TARGET_REGION",
        )

    start, end = region
    segment = pvp_tooltip[
        start:end
    ]

    match = _select_value_match(
        segment,
        hotfix=hotfix,
        prefer_previous=True,
    )

    # A source-rounded coefficient may render 200.1% for Blizzard's 200%.
    # Canonicalize only one nearby current token when the corresponding
    # PvE region still proves the unique, explicitly announced old value.
    if match is None and hotfix.unit == 'percent' and hotfix.previous_percent is not None:
        pve_region = _target_region(pve_tooltip, hotfix.target_hint)
        pve_segment = pve_tooltip[slice(*pve_region)] if pve_region else ''
        pve_matches = _value_matches(pve_segment, unit='percent')
        pvp_matches = _value_matches(segment, unit='percent')
        old_matches = ([m for m in pve_matches
                       if abs(_match_value(m) - hotfix.previous_percent) <= 1e-9]
                       if pve_region else [])
        nearby = [m for m in pvp_matches
                  if abs(_match_value(m) - hotfix.current_percent) <= max(0.011, abs(hotfix.current_percent) * 0.001)]
        if len(old_matches) == 1 and len(nearby) == 1 and len(pve_matches) == len(pvp_matches):
            def template(text, values):
                for value in reversed(values):
                    text = text[:value.start()] + '{value}' + text[value.end():]
                return _normalize_name(text)
            if (pve_matches.index(old_matches[0]) == pvp_matches.index(nearby[0]) and
                    template(pve_segment, pve_matches) == template(segment, pvp_matches)):
                match = nearby[0]

    if match is None:
        if _region_has_current_value(
            segment,
            hotfix,
        ):
            return (
                pvp_tooltip,
                None,
                "ALREADY_CURRENT",
            )

        return (
            pvp_tooltip,
            None,
            (
                "OLD_VALUE_NOT_UNIQUE"
                if hotfix.previous_percent
                is not None
                else
                "PREVIOUS_VALUE_NOT_UNIQUE"
            ),
        )

    actual_old = _match_value(
        match
    )
    actual_old_token = (
        match.group(0)
    )
    new_token = _replacement_token(
        hotfix.current_percent,
        unit=hotfix.unit,
        template=actual_old_token,
    )

    if abs(
        actual_old
        - hotfix.current_percent
    ) <= 1e-9:
        return (
            pvp_tooltip,
            None,
            "ALREADY_CURRENT",
        )

    absolute_start = (
        start
        + match.start()
    )
    absolute_end = (
        start
        + match.end()
    )

    updated = (
        pvp_tooltip[
            :absolute_start
        ]
        + new_token
        + pvp_tooltip[
            absolute_end:
        ]
    )

    # UI comparison highlights are indexed against the PvE tooltip. Select
    # the same semantic target there, rather than assuming Blizzard's
    # historical "(was X)" value still equals today's PvE value.
    pve_region = _target_region(
        pve_tooltip,
        hotfix.target_hint,
    )
    change = None

    if pve_region is not None:
        pve_start, pve_end = (
            pve_region
        )
        pve_segment = pve_tooltip[
            pve_start:pve_end
        ]
        pve_match = _select_value_match(
            pve_segment,
            hotfix=hotfix,
            prefer_previous=True,
        )

        if pve_match is not None:
            pve_old_token = (
                pve_match.group(0)
            )
            highlight_start = (
                pve_start
                + pve_match.start()
            )
            change = {
                "start":
                    highlight_start,
                "end":
                    highlight_start
                    + len(
                        pve_old_token
                    ),
                "old_token":
                    pve_old_token,
                "new_token":
                    _replacement_token(
                        hotfix.current_percent,
                        unit=hotfix.unit,
                        template=pve_old_token,
                    ),
                "kind":
                    (
                        "official_hotfix_seconds"
                        if hotfix.unit
                        == "seconds"
                        else
                        "official_hotfix_percent"
                    ),
                "effect_indexes":
                    [],
                "source":
                    "blizzard_hotfix",
            }

    return (
        updated,
        change,
        "APPLIED",
    )


def _with_authoritative_change(
    existing_changes,
    change: dict | None,
) -> list[dict]:
    """Store one official overlay while removing superseded overlaps.

    The normal pipeline may already have rendered an older PvP value from a
    lagging source. When an official Blizzard hotfix then replaces that same
    tooltip token, keeping both changes would expose an obsolete intermediate
    value in the UI (for example 25 -> 30 next to the authoritative 25 -> 40).
    """
    changes = list(
        existing_changes
        or []
    )

    if change is None:
        return changes

    try:
        start = int(
            change["start"]
        )
        end = int(
            change["end"]
        )
    except (
        KeyError,
        TypeError,
        ValueError,
    ):
        if change not in changes:
            changes.append(
                change
            )
        return changes

    kept = []

    for existing in changes:
        try:
            existing_start = int(
                existing["start"]
            )
            existing_end = int(
                existing["end"]
            )
        except (
            KeyError,
            TypeError,
            ValueError,
        ):
            kept.append(
                existing
            )
            continue

        overlaps = (
            max(
                start,
                existing_start,
            )
            < min(
                end,
                existing_end,
            )
        )

        if not overlaps:
            kept.append(
                existing
            )

    if change not in kept:
        kept.append(
            change
        )

    return kept


def _apply_to_rank_dict(
    rank: dict,
    hotfix: OfficialPvpHotfix,
) -> str:
    pve = str(
        rank.get("pve_tooltip")
        or ""
    )
    pvp = str(
        rank.get("pvp_tooltip")
        or pve
    )

    updated, change, status = (
        _replace_one_percent(
            pve_tooltip=pve,
            pvp_tooltip=pvp,
            hotfix=hotfix,
        )
    )

    if status == "APPLIED":
        rank["pvp_tooltip"] = updated
        rank["tooltip_changed"] = (
            updated != pve
        )
        if change is not None:
            rank["changes"] = (
                _with_authoritative_change(
                    rank.get("changes"),
                    change,
                )
            )

    return status



def _relative_hotfix_factor(
    hotfix: OfficialPvpHotfix,
) -> float | None:
    if hotfix.mode == "relative_increase":
        return 1.0 + hotfix.current_percent / 100.0
    if hotfix.mode == "relative_reduction":
        return 1.0 - hotfix.current_percent / 100.0
    return None


_RELATIVE_RENDER_NUMBER_RE = re.compile(
    r"^(?P<prefix>\s*)"
    r"(?P<value>[+-]?\d+(?:\.\d+)?)"
    r"(?P<suffix>%?)"
    r"(?P<tail>\s*)$"
)


def _relative_overlay_token(
    token: str,
    factor: float,
) -> str | None:
    match = _RELATIVE_RENDER_NUMBER_RE.fullmatch(
        str(token)
    )
    if match is None:
        return None

    raw_value = match.group("value")
    value = float(raw_value) * factor

    decimals = (
        len(raw_value.split(".", 1)[1])
        if "." in raw_value
        else 0
    )

    if decimals:
        rendered = (
            f"{value:.{decimals}f}"
            .rstrip("0")
            .rstrip(".")
        )
    else:
        rendered = _format_number(
            value
        )

    return (
        match.group("prefix")
        + rendered
        + match.group("suffix")
        + match.group("tail")
    )


def _apply_relative_hotfix_overlay(
    talent,
    hotfix: OfficialPvpHotfix,
) -> dict | None:
    """Apply a server-side official relative hotfix when sources lag.

    This is deliberately conservative. We only synthesize a numeric overlay
    when the already-rendered PvP tooltip exposes exactly one coefficient
    change tied to exactly one mechanic whose semantic type matches the
    Blizzard wording (damage or healing).
    """
    factor = _relative_hotfix_factor(
        hotfix
    )
    if factor is None:
        return None

    text_cf = hotfix.text.casefold()
    if "damage" in text_cf:
        semantic_terms = (
            "damage",
        )
    elif (
        "healing" in text_cf
        or " heal" in text_cf
    ):
        semantic_terms = (
            "heal",
            "healing",
        )
    else:
        return None

    candidates = []

    for change in (
        getattr(
            talent,
            "changes",
            None,
        )
        or []
    ):
        kind = str(
            change.get("kind")
            or ""
        ).casefold()

        if "coefficient" not in kind:
            continue

        effect_indexes = {
            int(index)
            for index in (
                change.get(
                    "effect_indexes"
                )
                or []
            )
            if index is not None
        }
        if not effect_indexes:
            continue

        current_token = str(
            change.get(
                "new_token"
            )
            or ""
        )
        overlay_token = (
            _relative_overlay_token(
                current_token,
                factor,
            )
        )
        if overlay_token is None:
            continue

        matching_mechanics = []

        for mechanic in (
            getattr(
                talent,
                "mechanics",
                None,
            )
            or []
        ):
            try:
                effect_index = int(
                    mechanic.get(
                        "effect_index"
                    )
                )
            except (
                TypeError,
                ValueError,
            ):
                continue

            effect_text = str(
                mechanic.get(
                    "effect_text"
                )
                or ""
            ).casefold()

            if (
                effect_index
                in effect_indexes
                and any(
                    term in effect_text
                    for term in semantic_terms
                )
            ):
                matching_mechanics.append(
                    mechanic
                )

        if len(
            matching_mechanics
        ) != 1:
            continue

        pvp_tooltip = str(
            getattr(
                talent,
                "pvp_tooltip",
                "",
            )
            or ""
        )

        if (
            not current_token
            or pvp_tooltip.count(
                current_token
            )
            != 1
        ):
            continue

        candidates.append(
            (
                change,
                matching_mechanics[0],
                current_token,
                overlay_token,
            )
        )

    if len(candidates) != 1:
        return None

    (
        change,
        mechanic,
        current_token,
        overlay_token,
    ) = candidates[0]

    old_final_multiplier = (
        mechanic.get(
            "final_pvp_multiplier"
        )
    )
    old_final_value = (
        mechanic.get(
            "final_pvp_value"
        )
    )

    try:
        old_final_multiplier = float(
            old_final_multiplier
        )
    except (
        TypeError,
        ValueError,
    ):
        return None

    new_final_multiplier = (
        old_final_multiplier
        * factor
    )

    pvp_tooltip = str(
        talent.pvp_tooltip
        or ""
    )
    talent.pvp_tooltip = (
        pvp_tooltip.replace(
            current_token,
            overlay_token,
            1,
        )
    )
    talent.tooltip_changed = (
        talent.pvp_tooltip
        != str(
            talent.pve_tooltip
            or ""
        )
    )
    talent.has_pvp_mechanics = True

    authoritative_change = {
        **change,
        "new_token":
            overlay_token,
        "kind":
            "official_hotfix_relative",
        "source":
            "blizzard_hotfix",
        "official_hotfix_factor":
            factor,
    }
    talent.changes = (
        _with_authoritative_change(
            talent.changes,
            authoritative_change,
        )
    )

    mechanic[
        "final_pvp_multiplier"
    ] = new_final_multiplier
    mechanic[
        "official_hotfix_factor"
    ] = factor
    mechanic[
        "official_hotfix_date"
    ] = (
        hotfix.hotfix_date.isoformat()
        if hotfix.hotfix_date
        else None
    )
    mechanic[
        "official_hotfix_source_url"
    ] = hotfix.source_url
    mechanic[
        "official_hotfix_text"
    ] = hotfix.text
    mechanic[
        "is_final_pvp_modified"
    ] = True

    if old_final_value is not None:
        try:
            mechanic[
                "final_pvp_value"
            ] = (
                float(
                    old_final_value
                )
                * factor
            )
        except (
            TypeError,
            ValueError,
        ):
            pass

    sources = list(
        mechanic.get(
            "sources"
        )
        or []
    )
    if "blizzard_hotfix" not in sources:
        sources.append(
            "blizzard_hotfix"
        )
    mechanic["sources"] = sources
    mechanic["confidence"] = "high"

    return {
        "source":
            "blizzard_official_overlay",
        "factor":
            factor,
        "effect_index":
            mechanic.get(
                "effect_index"
            ),
        "source_spell_id":
            mechanic.get(
                "source_spell_id"
            ),
        "old_rendered_token":
            current_token,
        "new_rendered_token":
            overlay_token,
        "old_final_pvp_multiplier":
            old_final_multiplier,
        "new_final_pvp_multiplier":
            new_final_multiplier,
    }


def _mechanic_proves_relative_hotfix(
    talent,
    hotfix: OfficialPvpHotfix,
) -> dict | None:
    expected = _relative_hotfix_factor(
        hotfix
    )
    if expected is None:
        return None

    for mechanic in (
        getattr(talent, "mechanics", None)
        or []
    ):
        if not _output_matches(mechanic, hotfix, talent):
            continue
        candidates = [
            (
                "spell_pvp_multiplier",
                mechanic.get(
                    "spell_pvp_multiplier"
                ),
            ),
            (
                "aura_factor",
                mechanic.get(
                    "aura_factor"
                ),
            ),
            (
                "official_hotfix_factor",
                mechanic.get(
                    "official_hotfix_factor"
                ),
            ),
        ]

        for rule in (
            mechanic.get("aura_rules")
            or []
        ):
            candidates.append(
                (
                    "aura_rule",
                    rule.get("factor"),
                )
            )

        for source, raw_value in candidates:
            try:
                value = float(raw_value)
            except (TypeError, ValueError):
                continue

            if abs(value - expected) <= 1e-4:
                return {
                    "source": source,
                    "factor": value,
                    "expected_factor": expected,
                    "effect_index":
                        mechanic.get(
                            "effect_index"
                        ),
                    "source_spell_id":
                        mechanic.get(
                            "source_spell_id"
                        ),
                }

    return None



_RELATIVE_NAME_SUFFIXES = (
    " hunter",
    " pet",
    " direct",
    " periodic",
    " instant",
)


def _relative_name_candidates(
    talent_name: str,
) -> tuple[str, ...]:
    normalized = _normalize_name(
        talent_name
    )
    values = [normalized]
    for suffix in _RELATIVE_NAME_SUFFIXES:
        if normalized.endswith(suffix):
            base = normalized[
                :-len(suffix)
            ].strip()
            if base and base not in values:
                values.append(base)
    return tuple(values)


_MECHANIC_COEFFICIENT_RE = re.compile(
    r"\b(?:AP|SP)\s+mod:\s*"
    r"(?P<value>[+-]?\d+(?:\.\d+)?)",
    re.I,
)


def _embedded_hotfix_parent_candidates(
    spec_catalog,
    hotfix: OfficialPvpHotfix,
) -> list:
    """Find tree talents whose player text embeds a named child ability.

    This intentionally requires a standalone "Ability Name:" heading.
    Mere mentions such as "Wing Clip slows..." are not enough: baseline
    abilities are outside this talent-tree calculator and must not be
    mistaken for an embedded output spell.
    """
    target = _normalize_name(
        hotfix.talent_name
    )
    if (
        not target
        or target.startswith("__")
    ):
        return []

    result = []

    for talent in spec_catalog.talents:
        tooltip = str(
            getattr(
                talent,
                "pve_tooltip",
                "",
            )
            or getattr(
                talent,
                "pvp_tooltip",
                "",
            )
            or ""
        )

        headings = {
            _normalize_name(
                line.strip()[:-1]
            )
            for line in tooltip.splitlines()
            if (
                line.strip().endswith(":")
                and line.strip()[:-1]
            )
        }

        if target in headings:
            result.append(talent)

    return result


def _effective_mechanic_value(
    row: dict,
) -> float | None:
    """Return a comparable player-facing value for one mechanic row."""
    final_value = row.get(
        "final_pvp_value"
    )
    if final_value is not None:
        try:
            return float(final_value)
        except (TypeError, ValueError):
            pass

    try:
        final_multiplier = float(
            row.get(
                "final_pvp_multiplier"
            )
        )
    except (TypeError, ValueError):
        return None

    coefficient = (
        _MECHANIC_COEFFICIENT_RE.search(
            str(
                row.get(
                    "effect_text",
                    "",
                )
                or ""
            )
        )
    )

    if coefficient is not None:
        return (
            float(
                coefficient.group(
                    "value"
                )
            )
            * final_multiplier
        )

    try:
        base_value = float(
            row.get("base_value")
        )
    except (TypeError, ValueError):
        return None

    return (
        base_value
        * final_multiplier
    )


def _ratio_matches_relative_hotfix(
    old_value: float,
    new_value: float,
    hotfix: OfficialPvpHotfix,
) -> bool:
    expected = _relative_hotfix_factor(
        hotfix
    )
    if (
        expected is None
        or abs(old_value) <= 1e-12
    ):
        return False

    actual = new_value / old_value

    return abs(
        actual - expected
    ) <= 0.015


def _historical_relative_evidence(
    talent,
    hotfix: OfficialPvpHotfix,
    historical_talents_by_date,
) -> dict | None:
    if (
        not historical_talents_by_date
        or hotfix.hotfix_date is None
    ):
        return None

    baseline = historical_talents_by_date.get(
        hotfix.hotfix_date.isoformat()
    )
    if not baseline:
        return None

    old_talent = None
    spell_id = getattr(
        talent,
        "spell_id",
        None,
    )
    if spell_id is not None:
        old_talent = (
            baseline.get("by_spell", {})
            .get(str(int(spell_id)))
        )

    if old_talent is None:
        for name in _relative_name_candidates(
            getattr(talent, "talent_name", "")
        ):
            old_talent = (
                baseline.get("by_name", {})
                .get(name)
            )
            if old_talent is not None:
                break

    if old_talent is None:
        return None

    old_rows = {
        (
            int(row.get("source_spell_id") or 0),
            int(row.get("effect_index") or 0),
        ): row
        for row in (
            old_talent.get("mechanics")
            or []
        )
    }

    for row in (
        getattr(talent, "mechanics", None)
        or []
    ):
        if not _output_matches(row, hotfix, talent):
            continue
        key = (
            int(row.get("source_spell_id") or 0),
            int(row.get("effect_index") or 0),
        )
        old_row = old_rows.get(key)
        if old_row is None:
            continue

        old_effective = (
            _effective_mechanic_value(
                old_row
            )
        )
        new_effective = (
            _effective_mechanic_value(
                row
            )
        )

        if (
            old_effective is not None
            and new_effective is not None
            and _ratio_matches_relative_hotfix(
                old_effective,
                new_effective,
                hotfix,
            )
        ):
            return {
                "source":
                    "historical_verified_snapshot",
                "field":
                    "effective_player_value",
                "source_spell_id":
                    key[0],
                "effect_index":
                    key[1],
                "old_value":
                    old_effective,
                "new_value":
                    new_effective,
                "ratio":
                    new_effective
                    / old_effective,
                "baseline_commit":
                    baseline.get("commit"),
            }

        for field in (
            "spell_pvp_multiplier",
            "aura_factor",
            "final_pvp_multiplier",
        ):
            try:
                old_value = float(
                    old_row.get(field)
                )
                new_value = float(
                    row.get(field)
                )
            except (TypeError, ValueError):
                continue

            if not _ratio_matches_relative_hotfix(
                old_value,
                new_value,
                hotfix,
            ):
                continue

            return {
                "source":
                    "historical_verified_snapshot",
                "field":
                    field,
                "source_spell_id":
                    key[0],
                "effect_index":
                    key[1],
                "old_value":
                    old_value,
                "new_value":
                    new_value,
                "ratio":
                    new_value / old_value,
                "baseline_commit":
                    baseline.get("commit"),
            }

    return None


def _mechanic_contains_factor(
    talent,
    factor: float,
) -> dict | None:
    for mechanic in (
        getattr(talent, "mechanics", None)
        or []
    ):
        values = [
            (
                "spell_pvp_multiplier",
                mechanic.get(
                    "spell_pvp_multiplier"
                ),
            ),
            (
                "aura_factor",
                mechanic.get(
                    "aura_factor"
                ),
            ),
        ]
        values.extend(
            (
                "aura_rule",
                rule.get("factor"),
            )
            for rule in (
                mechanic.get("aura_rules")
                or []
            )
        )
        for source, raw in values:
            try:
                value = float(raw)
            except (TypeError, ValueError):
                continue
            if abs(value - factor) <= 1e-4:
                return {
                    "source": source,
                    "factor": value,
                    "source_spell_id":
                        mechanic.get(
                            "source_spell_id"
                        ),
                    "effect_index":
                        mechanic.get(
                            "effect_index"
                        ),
                }
    return None


def _spec_historical_relative_evidence(
    spec_catalog,
    hotfix: OfficialPvpHotfix,
    historical_talents_by_date,
    *,
    pve_context=(),
) -> dict | None:
    if (
        not historical_talents_by_date
        or hotfix.hotfix_date is None
    ):
        return None

    baseline = historical_talents_by_date.get(
        hotfix.hotfix_date.isoformat()
    )
    if not baseline:
        return None

    expected_delta = (
        hotfix.current_percent / 100.0
        * (
            1.0
            if hotfix.mode
            == "spec_relative_increase"
            else -1.0
        )
    )
    pve_factor = 1.0
    for item in pve_context:
        pve_factor *= 1 + (1 if item.mode.endswith("increase") else -1) * item.current_percent / 100
    if pve_factor <= 0:
        return None
    old_by_spell = baseline.get(
        "by_spell",
        {},
    )
    changed = []
    seen_effects = set()

    for talent in spec_catalog.talents:
        spell_id = getattr(
            talent,
            "spell_id",
            None,
        )
        if spell_id is None:
            continue
        old_talent = old_by_spell.get(
            str(int(spell_id))
        )
        if old_talent is None:
            continue

        old_rows = {
            (
                int(row.get("source_spell_id") or 0),
                int(row.get("effect_index") or 0),
            ): row
            for row in (
                old_talent.get("mechanics")
                or []
            )
        }

        for row in (
            getattr(talent, "mechanics", None)
            or []
        ):
            effect_text = str(row.get("effect_text") or "").casefold()
            if hotfix.talent_name == "__SPEC_HEALING__" and "heal" not in effect_text:
                continue
            if hotfix.talent_name == "__SPEC_DAMAGE__" and effect_text and "damage" not in effect_text:
                continue
            key = (
                int(row.get("source_spell_id") or 0),
                int(row.get("effect_index") or 0),
            )
            old_row = old_rows.get(key)
            if old_row is None:
                continue
            try:
                old_value = float(
                    old_row.get("aura_factor")
                )
                new_value = float(
                    row.get("aura_factor")
                )
            except (TypeError, ValueError):
                continue

            delta = new_value - old_value
            relative_delta = new_value / old_value - 1 if old_value > 0 else None
            # Blizzard rounds published relative changes to whole percent.
            # A 1.30 -> 1.40 aura is a 7.69% increase, announced as 8%.
            # Retain additive aura tuning supported by older notes as well.
            if pve_context:
                # The aura measures PvP / PvE, not absolute PvP output.
                # Normalize the observed ratio by the announced PvE-only change.
                additive_matches = False
                relative_matches = (old_value > 0 and
                                    abs(new_value / old_value * pve_factor - 1 - expected_delta) <= 0.005)
            else:
                additive_matches = abs(delta - expected_delta) <= 0.011
                relative_matches = (relative_delta is not None and
                                    abs(relative_delta - expected_delta) <= 0.005)
            if not (additive_matches or relative_matches):
                continue

            if key in seen_effects:
                continue
            seen_effects.add(key)
            changed.append(
                {
                    "talent_name":
                        getattr(
                            talent,
                            "talent_name",
                            "",
                        ),
                    "source_spell_id":
                        key[0],
                    "effect_index":
                        key[1],
                    "old_aura_factor":
                        old_value,
                    "new_aura_factor":
                        new_value,
                    "delta":
                        delta,
                    "relative_delta": relative_delta,
                    "comparison": "relative_with_pve_context" if pve_context else "relative" if relative_matches else "additive",
                    "pve_context_factor": pve_factor,
                    "expected_delta":
                        expected_delta,
                }
            )
            if len(changed) >= 3:
                return {
                    "source":
                        "historical_verified_snapshot",
                    "baseline_commit":
                        baseline.get("commit"),
                    "changed_effects":
                        changed,
                    "pve_context": [_hotfix_dict(item) for item in pve_context],
                }

    post = baseline.get('verified_post_by_spell')
    if post:
        from types import SimpleNamespace
        endpoint = SimpleNamespace(talents=[SimpleNamespace(
            spell_id=t.spell_id, talent_name=t.talent_name,
            mechanics=post.get(str(t.spell_id), {}).get('mechanics', []))
            for t in spec_catalog.talents])
        historical = dict(baseline)
        historical.pop('verified_post_by_spell')
        evidence = _spec_historical_relative_evidence(endpoint, hotfix,
            {hotfix.hotfix_date.isoformat(): historical}, pve_context=pve_context)
        current = {(int(r.get('source_spell_id') or 0), int(r.get('effect_index') or 0)): r
                   for t in spec_catalog.talents for r in (getattr(t, 'mechanics', None) or [])}
        if evidence and all((e['source_spell_id'], e['effect_index']) in current
                            for e in evidence['changed_effects']):
            return dict(evidence, source='historically_verified_tuning',
                verified_post_commit=baseline.get('verified_post_commit'),
                verified_post_content_hash=baseline.get('verified_post_content_hash'),
                current_effects=[dict(source_spell_id=e['source_spell_id'], effect_index=e['effect_index'],
                    aura_factor=current[(e['source_spell_id'], e['effect_index'])].get('aura_factor'))
                    for e in evidence['changed_effects']])
    return None


def _apply_class_absolute_hotfix(
    talent,
    hotfix: OfficialPvpHotfix,
) -> tuple[str, dict | None]:
    """Apply one simple class hotfix to the shared PvE/PvP baseline.

    Class-section hotfixes can land server-side without a client build bump.
    They are not PvP modifiers: when they also apply in PvP, the authoritative
    current value belongs in both tooltips. We only auto-repair a stale value
    when the talent has no separate rendered PvP variant. With a separate
    variant, both copies must retain the exact announced old value in the
    same unambiguous target, outside every existing PvP replacement.
    """
    pve = str(
        talent.pve_tooltip
        or ""
    )
    pvp = str(
        talent.pvp_tooltip
        or pve
    )

    updated, change, status = (
        _replace_one_percent(
            pve_tooltip=pve,
            pvp_tooltip=pve,
            hotfix=hotfix,
        )
    )

    if status == "ALREADY_CURRENT":
        return (
            status,
            {
                "source":
                    "official_class_hotfix_current",
            },
        )

    if status != "APPLIED":
        return status, None

    staged = []
    for version in [talent, *(talent.rank_tooltips or [])]:
        get = version.get if isinstance(version, dict) else lambda key, default=None: getattr(version, key, default)
        old_pve = str(get('pve_tooltip') or '')
        old_pvp = str(get('pvp_tooltip') or old_pve)
        if get('render_status') in {'REVIEW_REQUIRED', 'MISSING_TOOLTIP'}:
            return 'CLASS_HOTFIX_SOURCE_REVIEW_REQUIRED', None
        new_pve, pve_change, pve_status = _replace_one_percent(
            pve_tooltip=old_pve, pvp_tooltip=old_pve, hotfix=hotfix)
        if pve_status == 'ALREADY_CURRENT':
            continue
        if pve_status != 'APPLIED' or pve_change is None:
            return pve_status, None
        changes = list(get('changes') or [])
        if old_pvp != old_pve:
            pvp_region = _target_region(old_pvp, hotfix.target_hint)
            pvp_match = (_select_value_match(old_pvp[slice(*pvp_region)], hotfix=hotfix,
                         prefer_previous=True) if pvp_region else None)
            pve_old = float(pve_change['old_token'].rstrip('%'))
            if (hotfix.previous_percent is None or pvp_match is None
                    or abs(pve_old - hotfix.previous_percent) > 1e-9
                    or abs(_match_value(pvp_match) - pve_old) > 1e-9
                    or any(max(c.get('start', 0), pve_change['start']) <
                           min(c.get('end', 0), pve_change['end']) for c in changes)):
                return 'CLASS_HOTFIX_OVERLAPS_PVP_VARIANT', None
            new_pvp, _, pvp_status = _replace_one_percent(
                pve_tooltip=old_pve, pvp_tooltip=old_pvp, hotfix=hotfix)
            if pvp_status != 'APPLIED':
                return 'CLASS_HOTFIX_OVERLAPS_PVP_VARIANT', None
        else:
            new_pvp = new_pve
        # Existing differences are indexed against PvE text. A shared
        # baseline replacement can change the length of preceding text.
        shift = len(pve_change['new_token']) - len(pve_change['old_token'])
        changes = [dict(c, start=c['start'] + shift, end=c['end'] + shift)
                   if c.get('start', -1) >= pve_change['end'] and 'end' in c else c
                   for c in changes]
        staged.append((version, new_pve, new_pvp, changes))
    for version, new_pve, new_pvp, changes in staged:
        values = dict(pve_tooltip=new_pve, pvp_tooltip=new_pvp, changes=changes,
                      tooltip_changed=new_pvp != new_pve,
                      render_status='CHANGED' if new_pvp != new_pve else 'UNCHANGED')
        if isinstance(version, dict):
            version.update(values)
        else:
            for key, value in values.items():
                setattr(version, key, value)

    diagnostic = {
        "status":
            "OFFICIAL_CLASS_HOTFIX_APPLIED",
        "source":
            "blizzard_hotfix",
        "source_url":
            hotfix.source_url,
        "hotfix_date": (
            hotfix.hotfix_date.isoformat()
            if hotfix.hotfix_date
            else None
        ),
        "hotfix_text":
            hotfix.text,
        "reason":
            "CLASS_ABSOLUTE_OVERLAY",
    }
    talent.diagnostics.append(
        diagnostic
    )

    return (
        "APPLIED",
        {
            "source":
                "blizzard_class_hotfix_overlay",
            "old_rendered_token": (
                change.get("old_token")
                if change
                else None
            ),
            "new_rendered_token": (
                change.get("new_token")
                if change
                else None
            ),
        },
    )


def _apply_removed_relative_tooltip(
    talent,
    hotfix: OfficialPvpHotfix,
) -> dict | None:
    """Remove a stale player-facing line for a removed PvP modifier."""
    if hotfix.unit != "percent":
        return None

    pve = str(
        talent.pve_tooltip
        or ""
    )
    pvp = str(
        talent.pvp_tooltip
        or pve
    )
    token = _replacement_token(
        hotfix.current_percent,
        unit="percent",
    )
    keyword = (
        "increase"
        if hotfix.mode
        == "remove_relative_increase"
        else "reduc"
    )

    matching = [
        line
        for line in pvp.splitlines()
        if (
            token in line
            and keyword
            in line.casefold()
        )
    ]

    if len(matching) != 1:
        return None

    line = matching[0]
    if pve.count(line) != 1:
        return None

    lines = pvp.splitlines()
    removed = False
    kept = []
    for current in lines:
        if (
            not removed
            and current == line
        ):
            removed = True
            continue
        kept.append(current)

    if not removed:
        return None

    updated = "\n".join(
        kept
    ).strip()
    token_start = (
        pve.index(line)
        + line.index(token)
    )
    authoritative_change = {
        "start":
            token_start,
        "end":
            token_start
            + len(token),
        "old_token":
            token,
        "new_token":
            "0%",
        "kind":
            "official_hotfix_removed",
        "effect_indexes":
            [],
        "source":
            "blizzard_hotfix",
    }

    talent.pvp_tooltip = updated
    talent.tooltip_changed = (
        updated != pve
    )
    talent.render_status = (
        "CHANGED"
        if talent.tooltip_changed
        else talent.render_status
    )
    talent.has_pvp_mechanics = True
    talent.changes = (
        _with_authoritative_change(
            talent.changes,
            authoritative_change,
        )
    )

    return {
        "source":
            "blizzard_removed_modifier_overlay",
        "removed_line":
            line,
        "old_rendered_token":
            token,
        "new_rendered_token":
            "0%",
    }


def _property_matches(tooltip, hotfix):
    """Locate only the explicitly named property in rendered player text."""
    n = r"(?P<value>\d+(?:\.\d+)?)"
    sec = r"\s*(?:seconds?|sec)\b"
    yards = r"\s*(?:yards?|yds?)\b"
    patterns = {
        'cooldown': [n + sec + r"\s+(?:cooldown|recharge)", r"\bcooldown\s*:?\s*" + n + sec],
        'duration': [r"\b(?:lasts?(?:\s+for)?|for|duration\s*:?)\s+" + n + sec],
        'interval': [r"\bevery\s+" + n + sec],
        'stun_duration': [r"\bstun[^.\n]*?\bfor\s+" + n + sec],
        'range': [n + yards + r"\s+range", r"\brange\s*:?\s*" + n + yards],
        'radius': [r"\bwithin\s+" + n + yards, n + yards + r"\s+radius"],
        'spread_range': [r"\bspread[^.\n]*?\bwithin\s+" + n + yards],
        'stacks': [r"\bstack[^.\n]*?\b(?:to|up to)\s+" + n, r"\bup to\s+" + n + r"\s+(?:times|stacks)"],
        'targets': [r"\b(?:up to\s+)?" + n + r"\s+(?:additional\s+)?targets\b"],
        'max_active': [r"\bmaximum of\s+" + n, r"\bup to\s+" + n + r"[^.\n]*?active at a time"],
    }
    matches = {}
    for pattern in patterns.get(hotfix.target_hint, []):
        for match in re.finditer(pattern, tooltip, re.I):
            matches[match.span('value')] = match
    return list(matches.values())


def _apply_property_hotfix(talent, hotfix):
    # A relative property change cannot be inferred from generic damage
    # mechanics or an already-modified tooltip. Require explicit evidence.
    if hotfix.mode != 'property_absolute':
        return 'PROPERTY_RELATIVE_NOT_VERIFIED'
    versions = [talent, *(talent.rank_tooltips or [])]
    if any((version.get('render_status') if isinstance(version, dict) else version.render_status)
           in {'REVIEW_REQUIRED', 'MISSING_TOOLTIP'} for version in versions):
        return 'PROPERTY_SOURCE_REVIEW_REQUIRED'
    updates = []
    for version in versions:
        tooltip = str(version.get('pvp_tooltip') if isinstance(version, dict) else version.pvp_tooltip)
        pve = str(version.get('pve_tooltip') if isinstance(version, dict) else version.pve_tooltip)
        candidates = _property_matches(tooltip, hotfix)
        # More than one candidate is ambiguous, even if one happens to match.
        if len(candidates) != 1:
            return 'PROPERTY_VALUE_NOT_UNIQUE'
        match = candidates[0]
        value = float(match['value'])
        if abs(value - hotfix.current_percent) <= 1e-9:
            updates.append((version, tooltip, False, pve))
        elif hotfix.previous_percent is not None and abs(value - hotfix.previous_percent) <= 1e-9:
            start, end = match.span('value')
            updated = tooltip[:start] + _format_number(hotfix.current_percent) + tooltip[end:]
            updates.append((version, updated, True, pve))
        else:
            return 'PROPERTY_OLD_VALUE_MISMATCH'
    annotations = []
    for version, tooltip, changed, pve in updates:
        pve_matches = _property_matches(pve, hotfix)
        if tooltip != pve and len(pve_matches) != 1:
            return 'PROPERTY_PVE_VALUE_NOT_UNIQUE'
        match = pve_matches[0] if pve_matches else None
        change = (dict(start=match.start('value'), end=match.end('value'),
            old_token=match['value'], new_token=_format_number(hotfix.current_percent),
            kind='official_hotfix_property', property=hotfix.target_hint, unit=hotfix.unit,
            effect_indexes=[], source='blizzard_hotfix') if match and tooltip != pve else None)
        annotations.append((version, tooltip, changed, change))
    for version, tooltip, changed, change in annotations:
        if isinstance(version, dict):
            version['pvp_tooltip'] = tooltip
            version['tooltip_changed'] = tooltip != version.get('pve_tooltip', '')
            version['render_status'] = 'CHANGED' if version['tooltip_changed'] else 'UNCHANGED'
            version['changes'] = _with_authoritative_change(version.get('changes'), change)
        else:
            version.pvp_tooltip = tooltip
            version.tooltip_changed = tooltip != version.pve_tooltip
            version.render_status = 'CHANGED' if version.tooltip_changed else 'UNCHANGED'
            version.changes = _with_authoritative_change(version.changes, change)
            version.has_pvp_mechanics = True
    return 'APPLIED' if any(changed for _, _, changed, _ in updates) else 'ALREADY_CURRENT'



def _canonicalize_percent_mechanics(talent, hotfix, change):
    """Align a uniquely mapped scalar card with official rounding.

    Keep source coefficients intact and record the small official correction
    as a separate factor, as for existing relative hotfix overlays.
    """
    if hotfix.unit != 'percent' or talent.render_status in {'REVIEW_REQUIRED', 'MISSING_TOOLTIP'}:
        return
    candidates = []
    for existing in talent.changes or []:
        try:
            old = float(str(existing['old_token']).rstrip('%'))
            current = float(str(existing['new_token']).rstrip('%'))
        except (KeyError, TypeError, ValueError):
            continue
        overlaps = (change is not None and max(existing.get('start', 0), change['start']) <
                    min(existing.get('end', 0), change['end']))
        if overlaps or (change is None and abs(current - hotfix.current_percent) <= 1e-9):
            candidates.append((existing, old))
    if len(candidates) != 1:
        return
    existing, old = candidates[0]
    indexes = set(existing.get('effect_indexes') or [])
    rows = []
    for row in talent.mechanics or []:
        if row.get('effect_index') not in indexes or row.get('simc_sp_coefficient') or row.get('simc_ap_coefficient'):
            continue
        try:
            base, final = float(row['base_value']), float(row['final_pvp_value'])
            multiplier = float(row['final_pvp_multiplier'])
        except (KeyError, TypeError, ValueError):
            continue
        if (abs(abs(base) - abs(old)) <= 1e-9 and abs(final) > 1e-12 and
                abs(abs(final) - hotfix.current_percent) <= max(0.011, abs(hotfix.current_percent) * 0.001)):
            rows.append((row, final, multiplier))
    if not rows or len({(r.get('source_spell_id'), r.get('effect_index')) for r, _, _ in rows}) != 1:
        return
    if change is not None:
        change['effect_indexes'] = sorted(indexes)
    for row, final, multiplier in rows:
        canonical = hotfix.current_percent * (1 if final > 0 else -1)
        if abs(final - canonical) <= 1e-9:
            continue
        factor = canonical / final
        previous_factor = row.get('official_hotfix_factor')
        row.update(final_pvp_value=canonical, final_pvp_multiplier=multiplier * factor,
                   official_hotfix_factor=float(1 if previous_factor is None else previous_factor) * factor,
                   official_hotfix_date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                   official_hotfix_source_url=hotfix.source_url, official_hotfix_text=hotfix.text)
        row['sources'] = list(dict.fromkeys([*(row.get('sources') or []), 'blizzard_hotfix']))


def _relative_output(text: str) -> str | None:
    match = re.search(r"\b(damage|healing|absorb(?:ption)?)\s+"
                      r"(?:is\s+)?(?:no longer\s+)?(?:increased|i0ncreased|reduced)\s+by\b",
                      text, re.I)
    return match[1].casefold().removesuffix("ption") if match else None


def _output_matches(row: dict, hotfix: OfficialPvpHotfix, talent=None) -> bool:
    """A damage event cannot be proved by a heal/absorb with the same factor."""
    output = _relative_output(hotfix.text)
    effect = str(row.get("effect_text") or "").casefold()
    if not output or not effect:
        return True
    if "absorb" in effect or row.get("amount_kind") == "absorb":
        return output == "absorb"
    if "damage" in effect:
        return output == "damage"
    if "heal" in effect:
        return output == "healing"
    if talent is None or row.get("coefficient_based") is not False:
        return False
    # Scalar modifier effects may be Dummy auras; map their rendered value
    # to the semantically named clause, not to any equal numeric token.
    tooltip = getattr(talent, "pve_tooltip", "") or ""
    index = row.get("effect_index")
    if not index:
        return False
    siblings = [m for m in getattr(talent, "mechanics", []) or []
                if m.get("effect_index") == index]
    if len(siblings) != 1:
        return False
    terms = {"damage": r"\bdamage\b", "healing": r"\bheal(?:s|ing|ed)?\b",
             "absorb": r"\babsorb(?:s|ed|ption)?\b"}
    for change in getattr(talent, "changes", []) or []:
        if index not in (change.get("effect_indexes") or []):
            continue
        start, end = change.get("start"), change.get("end")
        if not isinstance(start, int) or not isinstance(end, int):
            continue
        clause = tooltip[tooltip.rfind("\n", 0, start)+1:]
        clause = clause.split("\n", 1)[0]
        kinds = {kind for kind, term in terms.items() if re.search(term, clause, re.I)}
        if kinds == {output}:
            return True
    return False


def _historically_superseded(talent, hotfix, all_hotfixes, baselines):
    """Do not reapply a proved old event to a newer exact-build value.

    Require the verified snapshot immediately preceding the successor, an
    exact old report entry, the same scoped spell and output, and the same
    concrete effect identity at both endpoints. The successor must already
    be supported by current source values; it is still validated normally.
    """
    if not baselines or hotfix.hotfix_date is None:
        return None
    for newer in all_hotfixes:
        if (newer.hotfix_date is None or newer.hotfix_date <= hotfix.hotfix_date
                or _normalize_name(newer.talent_name) != _normalize_name(hotfix.talent_name)
                or tuple(map(_normalize_name, newer.context_path)) != tuple(map(_normalize_name, hotfix.context_path))
                or newer.unit != hotfix.unit):
            continue
        baseline = baselines.get(newer.hotfix_date.isoformat(), {})
        if not baseline.get("verified"):
            continue
        old = baseline.get("by_spell", {}).get(str(talent.spell_id))
        if not old:
            continue
        old_report = baseline.get("official_report", {})
        proof = next((r for status in ("applied", "already_current")
                      for r in old_report.get(status, [])
                      if r.get("spell_id") == talent.spell_id
                      and r.get("date") == hotfix.hotfix_date.isoformat()
                      and r.get("text") == hotfix.text), None)
        if proof is None:
            continue
        if hotfix.mode.startswith("relative_") and newer.mode.startswith("relative_"):
            if _relative_output(hotfix.text) != _relative_output(newer.text):
                continue
            from types import SimpleNamespace
            prior_evidence = _historical_relative_evidence(SimpleNamespace(**old), hotfix, baselines)
            new_evidence = _historical_relative_evidence(talent, newer, baselines)
            if not prior_evidence or not new_evidence:
                continue
            key = tuple(prior_evidence.get(k) for k in ("source_spell_id", "effect_index"))
            if key != tuple(new_evidence.get(k) for k in ("source_spell_id", "effect_index")):
                continue
            return dict(source="historically_superseded", verified_post_commit=baseline.get("commit"),
                        previous_event=prior_evidence, successor_event=new_evidence,
                        successor_date=newer.hotfix_date.isoformat(), successor_text=newer.text,
                        successor_source_url=newer.source_url)
        if (hotfix.mode not in {"absolute", "class_absolute"} or newer.mode != hotfix.mode
                or hotfix.previous_percent is None or newer.previous_percent != hotfix.current_percent
                or (hotfix.target_hint and newer.target_hint and
                    _normalize_name(hotfix.target_hint) != _normalize_name(newer.target_hint))):
            continue
        field = "base_value" if hotfix.mode == "class_absolute" else "final_pvp_value"
        def exact_rows(rows, expected):
            result = set()
            for row in rows:
                try:
                    value = float(row.get(field))
                except (TypeError, ValueError):
                    continue
                if abs(abs(value) - expected) <= 1e-9:
                    result.add((row.get("source_spell_id"), row.get("effect_index")))
            return result
        before = exact_rows(old.get("mechanics", []), hotfix.current_percent)
        after = exact_rows(talent.mechanics, newer.current_percent)
        # All effects representing the old value must have the new value,
        # including same-valued parallel effects, with no extra candidates.
        if not before or before != after:
            continue
        tooltip_field = "pve_tooltip" if hotfix.mode == "class_absolute" else "pvp_tooltip"
        if _replace_one_percent(pve_tooltip=old.get("pve_tooltip", ""),
                                pvp_tooltip=old.get(tooltip_field, ""), hotfix=hotfix)[2] != "ALREADY_CURRENT":
            continue
        if _replace_one_percent(pve_tooltip=talent.pve_tooltip,
                                pvp_tooltip=getattr(talent, tooltip_field), hotfix=newer)[2] != "ALREADY_CURRENT":
            continue
        return dict(source="historically_superseded", verified_post_commit=baseline.get("commit"),
                    effect_keys=[list(k) for k in sorted(before)], previous_value=hotfix.current_percent,
                    current_value=newer.current_percent, successor_date=newer.hotfix_date.isoformat(),
                    successor_text=newer.text, successor_source_url=newer.source_url)
    return None


def _compound_relative_evidence(hotfix, by_name, baselines, source_spell_names):
    """Resolve named child outputs and conjunctive subjects without guesses.

    Only used when the complete official name is not itself a catalogue
    name. No text overlay is allowed: each named target must be proved by
    current exact effects, and a child must have a direct structural edge.
    """
    from types import SimpleNamespace
    name = _normalize_name(hotfix.talent_name)
    possessive = re.fullmatch(r"(.+)'s (.+)", name)
    if possessive and possessive[1] in by_name:
        group = []
        for talent in by_name[possessive[1]]:
            rows = [row for row in talent.mechanics
                    if _normalize_name(source_spell_names.get(row.get("source_spell_id"), "")) == possessive[2]
                    and row.get("dependency_path") == [talent.spell_id, row.get("source_spell_id")]
                    and _output_matches(row, hotfix, talent)]
            if not rows:
                continue
            if len({row.get("source_spell_id") for row in rows}) != 1:
                return [], "AMBIGUOUS_NAMED_CHILD"
            group.append((talent, rows, possessive[2]))
        if not group:
            return [], "UNPROVED_NAMED_CHILD"
        subjects = [group]
    else:
        names = re.split(r"\s+and\s+", name)
        if len(names) < 2 or not any(n in by_name for n in names):
            return None, None
        subjects = []
        for subject in names:
            if subject not in by_name:
                return [], "UNREPRESENTED_CONJUNCTIVE_SUBJECT"
            group = []
            for talent in by_name[subject]:
                rows = [row for row in talent.mechanics if _output_matches(row, hotfix, talent)]
                if rows:
                    group.append((talent, rows, subject))
            if not group:
                return [], "UNPROVED_CONJUNCTIVE_SUBJECT"
            subjects.append(group)

    records = []
    for group in subjects:
        for talent, rows, subject in group:
            scoped = SimpleNamespace(spell_id=talent.spell_id, talent_name=talent.talent_name,
                mechanics=rows, pve_tooltip=talent.pve_tooltip, changes=talent.changes)
            evidence = (_historical_relative_evidence(scoped, hotfix, baselines)
                        or _mechanic_proves_relative_hotfix(scoped, hotfix))
            if not evidence:
                return [], "UNPROVED_COMPOUND_RELATIVE_EFFECT"
            records.append((talent, dict(evidence, resolved_subject=subject,
                                         source_spell_name=source_spell_names.get(evidence.get("source_spell_id")))))
    return records, None


def _owned_class_absolute_evidence(hotfix, records, source_dump):
    """Prove an already-current shared scalar in a referenced child spell.

    Only a literal client value reference in an exact player-description
    line may establish ownership of an internal named effect. No lookup by
    similar names, no text overlay and no unverified source multiplier.
    """
    if source_dump is None or hotfix.unit != "percent":
        return None, None
    from . import simc
    candidates = {sid for sid, spell in source_dump.spells.items()
                  if _normalize_name(spell.name) == _normalize_name(hotfix.talent_name)}
    if not candidates:
        return None, None
    owners = []
    for talent in records:
        for edge in source_dump.edges.get(talent.spell_id, ()):
            if edge.target_spell_id not in candidates or edge.relation != "tooltip_value_ref":
                continue
            sid = edge.target_spell_id
            pattern = re.compile(r"\$" + str(sid) + r"[sSmMwW](\d+)%")
            line = re.sub(r"^Description\s*:\s*", "", edge.evidence).strip()
            matches = list(pattern.finditer(line))
            if len(matches) != 1:
                continue
            effect = simc.effect_for_spell(source_dump, sid, int(matches[0][1]))
            if effect is None or effect.base_value is None:
                continue
            owners.append((talent, sid, effect, line, matches[0]))
    if not owners:
        return None, None
    proof = []
    for talent, sid, effect, line, match in owners:
        if (effect.sp_coefficient or effect.ap_coefficient
                or effect.pvp_coefficient not in (None, 1)
                or abs(abs(effect.base_value) - hotfix.current_percent) > 1e-9):
            continue
        expected = line[:match.start()] + f"{abs(effect.base_value):g}%" + line[match.end():]
        if "$" in expected:
            continue
        normalized = _normalize_name(expected)
        if not all(any(_normalize_name(row) == normalized for row in str(tooltip or "").splitlines())
                   for tooltip in (talent.pve_tooltip, talent.pvp_tooltip)):
            continue
        proof.append((talent, dict(source="exact_owned_class_scalar", source_spell_id=sid,
            effect_index=effect.effect_index, game_effect_id=effect.game_effect_id,
            base_value=effect.base_value, source_line=line, rendered_line=expected,
            source_build=source_dump.build, source_ref=source_dump.source_ref)))
    if not proof or len({(e["source_spell_id"], e["effect_index"]) for _, e in proof}) != 1:
        return [], "UNPROVED_OWNED_CLASS_SCALAR"
    return proof, None


def _numeric_proof_for_conflicting_target(talent, hotfix, catalog, baselines):
    """Resolve a note's numeric tuning without trusting its conflicting noun.

    This is evidence-only: it never applies a guessed overlay, renames a
    spell, or rounds the underlying mechanics. Require exact specialization
    scope, unchanged PvE text, a single owned scalar at both verified
    endpoints, and a newly discovered exact-build PvP aura for that effect.
    Keep the wording conflict in the public diagnostic.
    """
    import math
    if (hotfix.mode != "absolute" or hotfix.unit != "percent"
            or hotfix.previous_percent is None or hotfix.hotfix_date is None
            or not hotfix.target_hint or getattr(talent, "rank_tooltips", None)):
        return None
    scope = tuple(map(_normalize_name, hotfix.context_path))
    if scope[:2] != (_normalize_name(catalog.class_name), _normalize_name(catalog.spec_name)):
        return None
    if len(scope) > 2 and _normalize_name(getattr(talent, "hero_tree", "") or "") not in scope[2:]:
        return None
    terms = _target_terms(hotfix.target_hint)
    if not terms or any(term in _normalize_name(talent.pvp_tooltip) for term in terms):
        return None
    baseline = (baselines or {}).get(hotfix.hotfix_date.isoformat(), {})
    if not baseline.get("verified"):
        return None
    prior = baseline.get("by_spell", {}).get(str(talent.spell_id), {})
    if not prior or _normalize_name(prior.get("pve_tooltip", "")) != _normalize_name(talent.pve_tooltip):
        return None
    before = {(r.get("source_spell_id"),r.get("effect_index")):r for r in prior.get("mechanics", [])}
    candidates = []
    for row in talent.mechanics:
        key = (row.get("source_spell_id"),row.get("effect_index"))
        old = before.get(key)
        if not old or row.get("coefficient_based") is not False or old.get("coefficient_based") is not False:
            continue
        try:
            x,y = abs(float(old["final_pvp_value"])),abs(float(row["final_pvp_value"]))
            base = float(row["base_value"])
            if (base != float(old["base_value"])
                    or float(row["spell_pvp_multiplier"]) != float(old["spell_pvp_multiplier"])):
                continue
        except (KeyError,TypeError,ValueError):
            continue
        # An announced integer is not a replacement for the actual client
        # value. Accept the old truncated integer only as corroboration;
        # the current value must agree within half a displayed unit.
        if not (float(hotfix.previous_percent).is_integer()
                and float(hotfix.current_percent).is_integer()
                and math.floor(x) == hotfix.previous_percent
                and abs(y-hotfix.current_percent) < .5
                and (y-x)*(hotfix.current_percent-hotfix.previous_percent)>0):
            continue
        old_ids = {r.get("game_effect_id") for r in old.get("aura_rules", [])}
        exact = [r for r in row.get("aura_rules", [])
                 if r.get("source") == "simc_exact_pvp_aura"
                 and r.get("amount_kind") == f"effect:{key[1]}"
                 and r.get("game_effect_id") not in old_ids
                 and r.get("label_id") is not None and r.get("build")]
        if len(exact) != 1:
            continue
        # Unique renderer ownership: both endpoint changes must reference
        # this exact effect index, at the same original tooltip span.
        if sum(r.get("effect_index")==key[1] for r in talent.mechanics)!=1:
            continue
        if sum(r.get("effect_index")==key[1] for r in before.values())!=1:
            continue
        def owned(changes):
            return [c for c in changes if c.get("effect_indexes")==[key[1]]
                    and c.get("kind")=="percent_value"]
        old_changes,new_changes=owned(prior.get("changes", [])),owned(talent.changes or [])
        if len(old_changes)!=1 or len(new_changes)!=1:
            continue
        a,b=old_changes[0],new_changes[0]
        if any(a.get(k)!=b.get(k) for k in ("start","end","old_token")):
            continue
        try:
            start,end=int(b["start"]),int(b["end"])
            token=float(str(b["new_token"]).rstrip("%"))
            old_token=float(str(a["new_token"]).rstrip("%"))
        except (ValueError,TypeError,KeyError):
            continue
        if token!=hotfix.current_percent or abs(old_token-x)>1e-9:
            continue
        if talent.pve_tooltip[start:end]!=str(b["old_token"]):
            continue
        if talent.pve_tooltip[:start]+str(b["new_token"])+talent.pve_tooltip[end:]!=talent.pvp_tooltip:
            continue
        if prior["pve_tooltip"][:start]+str(a["new_token"])+prior["pve_tooltip"][end:]!=prior["pvp_tooltip"]:
            continue
        candidates.append(dict(source="exact_effect_history_with_conflicting_official_target",
            source_spell_id=key[0],effect_index=key[1],prior_value=x,current_value=y,
            displayed_value=token,announced_target=hotfix.target_hint,
            verified_pre_commit=baseline.get("commit"),aura_rule=exact[0],
            wording_conflict=True))
    return candidates[0] if len(candidates)==1 else None


def apply_official_pvp_hotfixes(
    spec_catalog,
    hotfixes: list[OfficialPvpHotfix],
    *,
    historical_talents_by_date=None,
    source_spell_names=None,
    source_dump=None,
) -> dict:
    source_spell_names = source_spell_names or {}
    by_name: dict[str, list] = {}

    # Official PvP notes can target both selectable talents and ordinary
    # class/spec abilities. The latter live in spec_catalog.abilities so the
    # Talent Tree stays faithful to Raidbots topology while comparison and
    # mechanics views remain complete.
    records = [
        *spec_catalog.talents,
        *getattr(
            spec_catalog,
            "abilities",
            [],
        ),
    ]

    for talent in records:
        by_name.setdefault(
            _normalize_name(
                talent.talent_name
            ),
            [],
        ).append(talent)

    applied = []
    already_current = []
    unresolved = []
    ignored = []

    for hotfix in hotfixes:
        if not _hotfix_applies_to_catalog(
            hotfix,
            spec_catalog,
        ):
            ignored.append(
                {
                    "talent_name": hotfix.talent_name,
                    "text": hotfix.text,
                    "date": (
                        hotfix.hotfix_date.isoformat()
                        if hotfix.hotfix_date
                        else None
                    ),
                    "reason": "SPEC_SCOPE_MISMATCH",
                    "context_path": list(
                        hotfix.context_path
                    ),
                }
            )
            continue

        if hotfix.mode.startswith("spec_pve_relative_"):
            ignored.append(dict(talent_name=hotfix.talent_name, text=hotfix.text,
                date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                reason="PVE_ONLY_RATIO_CONTEXT", mode=hotfix.mode, source_url=hotfix.source_url))
            continue

        if hotfix.mode.startswith(
            "spec_relative_"
        ):
            pve_context = tuple(item for item in hotfixes
                if item.mode.startswith("spec_pve_relative_")
                and item.hotfix_date == hotfix.hotfix_date
                and item.talent_name == hotfix.talent_name
                and item.context_path == hotfix.context_path)
            evidence = (
                _spec_historical_relative_evidence(
                    spec_catalog,
                    hotfix,
                    historical_talents_by_date,
                    pve_context=pve_context,
                )
            )
            if evidence is None:
                unresolved.append(
                    {
                        "talent_name":
                            hotfix.talent_name,
                        "spell_id":
                            None,
                        "text":
                            hotfix.text,
                        "date": (
                            hotfix.hotfix_date
                            .isoformat()
                            if hotfix.hotfix_date
                            else None
                        ),
                        "reason":
                            "SPEC_WIDE_HOTFIX_NOT_IN_MECHANICS",
                        "rank_statuses":
                            [],
                    }
                )
            else:
                already_current.append(
                    {
                        "talent_name":
                            hotfix.talent_name,
                        "spell_id":
                            None,
                        "text":
                            hotfix.text,
                        "date": (
                            hotfix.hotfix_date
                            .isoformat()
                            if hotfix.hotfix_date
                            else None
                        ),
                        "evidence":
                            evidence,
                    }
                )
            continue

        lookup_names = (
            _relative_name_candidates(
                hotfix.talent_name
            )
            if hotfix.mode.startswith(
                "relative_"
            )
            else (
                _normalize_name(
                    hotfix.talent_name
                ),
            )
        )
        matches = []
        for lookup_name in lookup_names:
            matches = by_name.get(
                lookup_name,
                [],
            )
            if matches:
                break

        if not matches and hotfix.mode.startswith("relative_"):
            resolved, reason = _compound_relative_evidence(
                hotfix, by_name, historical_talents_by_date, source_spell_names)
            if reason:
                unresolved.append(dict(talent_name=hotfix.talent_name, spell_id=None,
                    text=hotfix.text, date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                    reason=reason))
                continue
            if resolved:
                for talent, evidence in resolved:
                    talent.has_pvp_mechanics = True
                    talent.diagnostics.append(dict(status="OFFICIAL_HOTFIX_CURRENT", source="blizzard_hotfix",
                        source_url=hotfix.source_url, hotfix_text=hotfix.text, evidence=evidence))
                    already_current.append(dict(talent_name=talent.talent_name, spell_id=talent.spell_id,
                        text=hotfix.text, date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                        evidence=evidence))
                continue

        if (
            not matches
            and hotfix.mode.startswith(
                "relative_"
            )
        ):
            matches = (
                _embedded_hotfix_parent_candidates(
                    spec_catalog,
                    hotfix,
                )
            )

        if not matches and hotfix.mode == "class_absolute":
            resolved, reason = _owned_class_absolute_evidence(hotfix, records, source_dump)
            if reason:
                unresolved.append(dict(talent_name=hotfix.talent_name, spell_id=None,
                    text=hotfix.text, date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                    reason=reason))
                continue
            if resolved:
                for talent, evidence in resolved:
                    talent.diagnostics.append(dict(status="OFFICIAL_CLASS_HOTFIX_CURRENT",
                        source="blizzard_hotfix", source_url=hotfix.source_url,
                        hotfix_text=hotfix.text, evidence=evidence))
                    already_current.append(dict(talent_name=talent.talent_name, spell_id=talent.spell_id,
                        text=hotfix.text, date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                        evidence=evidence))
                continue

        if not matches:
            ignored.append(
                {
                    "talent_name":
                        hotfix.talent_name,
                    "text":
                        hotfix.text,
                    "reason": "OUTSIDE_CLASS_SPEC_CATALOG",
                    "mode": hotfix.mode,
                    "unit": hotfix.unit,
                    "property": hotfix.target_hint,
                    "date": (
                        hotfix.hotfix_date
                        .isoformat()
                        if hotfix.hotfix_date
                        else None
                    ),
                }
            )
            continue

        for talent in matches:
            superseded = _historically_superseded(talent, hotfix, hotfixes, historical_talents_by_date)
            if superseded:
                already_current.append(dict(talent_name=talent.talent_name, spell_id=talent.spell_id,
                    text=hotfix.text, date=hotfix.hotfix_date.isoformat(), evidence=superseded))
                talent.diagnostics.append(dict(status="OFFICIAL_HOTFIX_HISTORICALLY_SUPERSEDED",
                    source="blizzard_hotfix", source_url=hotfix.source_url,
                    hotfix_date=hotfix.hotfix_date.isoformat(), hotfix_text=hotfix.text,
                    evidence=superseded))
                continue
            if hotfix.mode.startswith('property_'):
                status = _apply_property_hotfix(talent, hotfix)
                record = dict(talent_name=talent.talent_name, spell_id=talent.spell_id,
                    text=hotfix.text, date=hotfix.hotfix_date.isoformat() if hotfix.hotfix_date else None,
                    property=hotfix.target_hint, unit=hotfix.unit,
                    current_value=hotfix.current_percent, previous_value=hotfix.previous_percent)
                if status in {'APPLIED', 'ALREADY_CURRENT'}:
                    (applied if status == 'APPLIED' else already_current).append(record)
                    talent.diagnostics.append(dict(record, source='blizzard_hotfix', reason=status,
                        status='OFFICIAL_HOTFIX_APPLIED' if status == 'APPLIED' else 'OFFICIAL_HOTFIX_CURRENT',
                        hotfix_date=record['date'], hotfix_text=hotfix.text, source_url=hotfix.source_url))
                else:
                    unresolved.append(dict(record, reason=status))
                continue
            pve = str(
                talent.pve_tooltip
                or ""
            )
            pvp = str(
                talent.pvp_tooltip
                or pve
            )

            if hotfix.mode == "class_absolute":
                status, evidence = (
                    _apply_class_absolute_hotfix(
                        talent,
                        hotfix,
                    )
                )
                diagnostic = {
                    "status": (
                        "OFFICIAL_CLASS_HOTFIX_APPLIED"
                        if status == "APPLIED"
                        else
                        "OFFICIAL_CLASS_HOTFIX_CURRENT"
                        if status
                        == "ALREADY_CURRENT"
                        else
                        "OFFICIAL_CLASS_HOTFIX_UNRESOLVED"
                    ),
                    "source":
                        "blizzard_hotfix",
                    "source_url":
                        hotfix.source_url,
                    "hotfix_date": (
                        hotfix.hotfix_date
                        .isoformat()
                        if hotfix.hotfix_date
                        else None
                    ),
                    "hotfix_text":
                        hotfix.text,
                    "reason":
                        status,
                }

                if status == "APPLIED":
                    applied.append(
                        {
                            "talent_name":
                                talent.talent_name,
                            "spell_id":
                                talent.spell_id,
                            "text":
                                hotfix.text,
                            "date":
                                diagnostic[
                                    "hotfix_date"
                                ],
                            "evidence":
                                evidence,
                        }
                    )
                elif status == "ALREADY_CURRENT":
                    already_current.append(
                        {
                            "talent_name":
                                talent.talent_name,
                            "spell_id":
                                talent.spell_id,
                            "text":
                                hotfix.text,
                            "date":
                                diagnostic[
                                    "hotfix_date"
                                ],
                            "evidence":
                                evidence,
                        }
                    )
                else:
                    unresolved.append(
                        {
                            "talent_name":
                                talent.talent_name,
                            "spell_id":
                                talent.spell_id,
                            "text":
                                hotfix.text,
                            "date":
                                diagnostic[
                                    "hotfix_date"
                                ],
                            "reason":
                                status,
                            "rank_statuses":
                                [],
                        }
                    )
                continue

            if hotfix.mode.startswith(
                "remove_relative_"
            ):
                removed_factor = (
                    1.0
                    + hotfix.current_percent / 100.0
                    if hotfix.mode
                    == "remove_relative_increase"
                    else
                    1.0
                    - hotfix.current_percent / 100.0
                )
                stale = (
                    _mechanic_contains_factor(
                        talent,
                        removed_factor,
                    )
                )
                if stale is not None:
                    unresolved.append(
                        {
                            "talent_name":
                                talent.talent_name,
                            "spell_id":
                                talent.spell_id,
                            "text":
                                hotfix.text,
                            "date": (
                                hotfix.hotfix_date
                                .isoformat()
                                if hotfix.hotfix_date
                                else None
                            ),
                            "reason":
                                "REMOVED_HOTFIX_FACTOR_STILL_PRESENT",
                            "evidence":
                                stale,
                            "rank_statuses":
                                [],
                        }
                    )
                else:
                    rendered = (
                        _apply_removed_relative_tooltip(
                            talent,
                            hotfix,
                        )
                    )
                    evidence = (
                        rendered
                        or {
                            "source":
                                "removed_factor_absent",
                            "removed_factor":
                                removed_factor,
                        }
                    )

                    if rendered is not None:
                        diagnostic = {
                            "status":
                                "OFFICIAL_HOTFIX_APPLIED",
                            "source":
                                "blizzard_hotfix",
                            "source_url":
                                hotfix.source_url,
                            "hotfix_date": (
                                hotfix.hotfix_date
                                .isoformat()
                                if hotfix.hotfix_date
                                else None
                            ),
                            "hotfix_text":
                                hotfix.text,
                            "reason":
                                "REMOVED_RELATIVE_TOOLTIP",
                            "evidence":
                                evidence,
                        }
                        talent.diagnostics.append(
                            diagnostic
                        )
                        applied.append(
                            {
                                "talent_name":
                                    talent.talent_name,
                                "spell_id":
                                    talent.spell_id,
                                "text":
                                    hotfix.text,
                                "date":
                                    diagnostic[
                                        "hotfix_date"
                                    ],
                                "evidence":
                                    evidence,
                            }
                        )
                    else:
                        already_current.append(
                            {
                                "talent_name":
                                    talent.talent_name,
                                "spell_id":
                                    talent.spell_id,
                                "text":
                                    hotfix.text,
                                "date": (
                                    hotfix.hotfix_date
                                    .isoformat()
                                    if hotfix.hotfix_date
                                    else None
                                ),
                                "evidence":
                                    evidence,
                            }
                        )
                continue

            if hotfix.mode.startswith(
                "relative_"
            ):
                evidence = (
                    _mechanic_proves_relative_hotfix(
                        talent,
                        hotfix,
                    )
                )
                if evidence is None:
                    evidence = (
                        _historical_relative_evidence(
                            talent,
                            hotfix,
                            historical_talents_by_date,
                        )
                    )

                if evidence is not None:
                    talent.has_pvp_mechanics = True
                    diagnostic = {
                        "status":
                            "OFFICIAL_HOTFIX_CURRENT",
                        "source":
                            "blizzard_hotfix",
                        "source_url":
                            hotfix.source_url,
                        "hotfix_date": (
                            hotfix.hotfix_date
                            .isoformat()
                            if hotfix.hotfix_date
                            else None
                        ),
                        "hotfix_text":
                            hotfix.text,
                        "reason":
                            "RELATIVE_HOTFIX_EVIDENCE",
                        "evidence":
                            evidence,
                    }
                    talent.diagnostics.append(
                        diagnostic
                    )
                    already_current.append(
                        {
                            "talent_name":
                                talent.talent_name,
                            "spell_id":
                                talent.spell_id,
                            "text":
                                hotfix.text,
                            "date":
                                diagnostic[
                                    "hotfix_date"
                                ],
                            "evidence":
                                evidence,
                        }
                    )
                else:
                    overlay = (
                        _apply_relative_hotfix_overlay(
                            talent,
                            hotfix,
                        )
                    )

                    if overlay is not None:
                        diagnostic = {
                            "status":
                                "OFFICIAL_HOTFIX_APPLIED",
                            "source":
                                "blizzard_hotfix",
                            "source_url":
                                hotfix.source_url,
                            "hotfix_date": (
                                hotfix.hotfix_date
                                .isoformat()
                                if hotfix.hotfix_date
                                else None
                            ),
                            "hotfix_text":
                                hotfix.text,
                            "reason":
                                "RELATIVE_HOTFIX_OVERLAY",
                            "evidence":
                                overlay,
                        }
                        talent.diagnostics.append(
                            diagnostic
                        )
                        applied.append(
                            {
                                "talent_name":
                                    talent.talent_name,
                                "spell_id":
                                    talent.spell_id,
                                "text":
                                    hotfix.text,
                                "date":
                                    diagnostic[
                                        "hotfix_date"
                                    ],
                                "evidence":
                                    overlay,
                            }
                        )
                    else:
                        unresolved.append(
                            {
                                "talent_name":
                                    talent.talent_name,
                                "spell_id":
                                    talent.spell_id,
                                "text":
                                    hotfix.text,
                                "date": (
                                    hotfix.hotfix_date
                                    .isoformat()
                                    if hotfix.hotfix_date
                                    else None
                                ),
                                "reason":
                                    "RELATIVE_HOTFIX_NOT_IN_MECHANICS",
                                "rank_statuses":
                                    [],
                            }
                        )
                continue

            updated, change, status = (
                _replace_one_percent(
                    pve_tooltip=pve,
                    pvp_tooltip=pvp,
                    hotfix=hotfix,
                )
            )

            if status == "AMBIGUOUS_TARGET_REGION":
                evidence = _numeric_proof_for_conflicting_target(
                    talent, hotfix, spec_catalog, historical_talents_by_date)
                if evidence is not None:
                    talent.has_pvp_mechanics = True
                    talent.diagnostics.append(dict(
                        status="OFFICIAL_HOTFIX_NUMERICALLY_PROVED_TARGET_CONFLICT",
                        source="blizzard_hotfix", source_url=hotfix.source_url,
                        hotfix_text=hotfix.text, hotfix_date=hotfix.hotfix_date.isoformat(),
                        evidence=evidence))
                    already_current.append(dict(talent_name=talent.talent_name,
                        spell_id=talent.spell_id, text=hotfix.text,
                        date=hotfix.hotfix_date.isoformat(), evidence=evidence))
                    continue

            rank_statuses = []
            for rank in (
                talent.rank_tooltips
                or []
            ):
                rank_statuses.append(
                    _apply_to_rank_dict(
                        rank,
                        hotfix,
                    )
                )

            if status in {'APPLIED', 'ALREADY_CURRENT'}:
                _canonicalize_percent_mechanics(talent, hotfix, change)

            diagnostic = {
                "status": (
                    "OFFICIAL_HOTFIX_APPLIED"
                    if status == "APPLIED"
                    else
                    "OFFICIAL_HOTFIX_CURRENT"
                    if status == "ALREADY_CURRENT"
                    else
                    "OFFICIAL_HOTFIX_UNRESOLVED"
                ),
                "source":
                    "blizzard_hotfix",
                "source_url":
                    hotfix.source_url,
                "hotfix_date": (
                    hotfix.hotfix_date
                    .isoformat()
                    if hotfix.hotfix_date
                    else None
                ),
                "hotfix_text":
                    hotfix.text,
                "reason":
                    status,
            }

            if status == "APPLIED":
                talent.pvp_tooltip = updated
                talent.tooltip_changed = (
                    updated != pve
                )
                talent.render_status = (
                    "CHANGED"
                    if talent.tooltip_changed
                    else talent.render_status
                )
                talent.has_pvp_mechanics = True

                if change is not None:
                    talent.changes = (
                        _with_authoritative_change(
                            talent.changes,
                            change,
                        )
                    )

                talent.diagnostics.append(
                    diagnostic
                )
                applied.append(
                    {
                        "talent_name":
                            talent.talent_name,
                        "spell_id":
                            talent.spell_id,
                        "text":
                            hotfix.text,
                        "date":
                            diagnostic[
                                "hotfix_date"
                            ],
                    }
                )
                continue

            if status == "ALREADY_CURRENT":
                talent.has_pvp_mechanics = True
                talent.diagnostics.append(
                    diagnostic
                )
                already_current.append(
                    {
                        "talent_name":
                            talent.talent_name,
                        "spell_id":
                            talent.spell_id,
                        "text":
                            hotfix.text,
                        "date":
                            diagnostic[
                                "hotfix_date"
                            ],
                    }
                )
                continue

            # A current official note names a talent in this catalog but
            # cannot be reconciled with the player-facing text. Failing
            # closed is preferable to publishing a green VERIFIED badge
            # over stale data.
            unresolved.append(
                {
                    "talent_name":
                        talent.talent_name,
                    "spell_id":
                        talent.spell_id,
                    "text":
                        hotfix.text,
                    "date":
                        diagnostic[
                            "hotfix_date"
                        ],
                    "reason":
                        status,
                    "rank_statuses":
                        rank_statuses,
                }
            )

    snapshot = snapshot_for_hotfixes(
        hotfixes
    )

    return {
        "source":
            snapshot["source"],
        "source_url":
            snapshot["source_url"],
        "source_urls": snapshot["source_urls"],
        "latest_date":
            snapshot["latest_date"],
        "snapshot_hash":
            snapshot["snapshot_hash"],
        "applied":
            applied,
        "already_current":
            already_current,
        "unresolved":
            unresolved,
        "ignored_non_talent":
            ignored,
    }
