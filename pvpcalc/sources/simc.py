from __future__ import annotations

import ast
import asyncio
import subprocess
import tempfile

import httpx
import os
import re
from collections import defaultdict, deque
from dataclasses import dataclass, replace
from functools import lru_cache

from ..snapshot import SnapshotError, active_snapshot


SIMC_REPO = "simulationcraft/simc"
SIMC_BRANCH = "midnight"

SIMC_BASE_URL = (
    "https://raw.githubusercontent.com/"
    f"{SIMC_REPO}/"
    f"{SIMC_BRANCH}/SpellDataDump"
)

SIMC_COMMITS_URL = (
    "https://api.github.com/repos/"
    f"{SIMC_REPO}/commits"
)


# ============================================================
# Models
# ============================================================

@dataclass(frozen=True)
class SimcSpell:
    spell_id: int
    name: str
    raw: str


@dataclass(frozen=True)
class SimcEdge:
    source_spell_id: int
    target_spell_id: int
    relation: str
    evidence: str


@dataclass(frozen=True)
class SimcDependency:
    root_spell_id: int
    target_spell_id: int
    path_spell_ids: tuple[int, ...]
    relations: tuple[str, ...]
    evidence: tuple[str, ...]

    @property
    def depth(self) -> int:
        return len(self.relations)


@dataclass(frozen=True)
class SimcDump:
    class_slug: str
    build: str | None
    header: str
    spells: dict[int, SimcSpell]
    edges: dict[int, tuple[SimcEdge, ...]]
    # Git ref that produced this dump ("midnight" or an exact build commit).
    # Optional so synthetic/unit-test dumps remain simple.
    source_ref: str | None = None


# ============================================================
# Parsing
# ============================================================

_BUILD_RE = re.compile(
    r"World of Warcraft "
    r"(\d+\.\d+\.\d+\.\d+) "
    r"Live"
)

_SPELL_HEADER_RE = re.compile(
    r"(?m)^Name\s+:\s+"
    r"(.+?)\s+"
    r"\(id=(\d+)\)"
    r".*$"
)


def _parse_build(text: str) -> str | None:
    first_line = (
        text.splitlines()[0]
        if text
        else ""
    )

    match = _BUILD_RE.search(
        first_line
    )

    return (
        match.group(1)
        if match
        else None
    )


def _parse_spells(
    text: str,
) -> dict[int, SimcSpell]:

    headers = list(
        _SPELL_HEADER_RE.finditer(
            text
        )
    )

    result = {}

    for i, match in enumerate(
        headers
    ):

        start = match.start()

        end = (
            headers[i + 1].start()
            if i + 1 < len(headers)
            else len(text)
        )

        spell_id = int(
            match.group(2)
        )

        result[spell_id] = SimcSpell(
            spell_id=spell_id,
            name=match.group(1).strip(),
            raw=text[start:end],
        )

    return result


def _matching_bracket_end(
    text: str,
    start: int,
) -> int | None:
    """Return the closing bracket for text[start] == '['."""
    if (
        start < 0
        or start >= len(text)
        or text[start] != "["
    ):
        return None

    depth = 0

    for index in range(
        start,
        len(text),
    ):
        depth += (
            1
            if text[index] == "["
            else -1
            if text[index] == "]"
            else 0
        )

        if depth == 0:
            return index

    return None


def _specialization_aura_names(
    spells: dict[int, SimcSpell],
    *,
    class_name: str,
    spec_names,
) -> dict[int, str]:
    """Map exact specialization aura spell IDs to specialization names."""
    result = {}

    for spell in spells.values():

        for name in spec_names or ():

            expected = (
                f"{name} {class_name}"
            )

            if spell.name != expected:
                continue

            if not re.search(
                r"^Class\s*:\s*"
                + re.escape(expected)
                + r"\s*$",
                spell.raw,
                re.M,
            ):
                continue

            result[
                int(spell.spell_id)
            ] = str(name)

    return result


def _without_inactive_specialization_branches(
    text: str,
    spells: dict[int, SimcSpell],
    *,
    class_name: str,
    spec_name: str,
    spec_names,
) -> str:
    """Resolve proven $?a<spec-aura>[true][false] branches for one spec.

    Only conditions whose aura is independently identified as an exact
    specialization aura are touched. Compound/unknown conditions are left
    unchanged, so dependency discovery fails open rather than guessing.

    This matters for shared hero talents such as Priest Manifested Power:
    the Shadow branch embeds Mind Flay: Insanity while the Holy branch
    embeds Surge of Light. Both references exist in the class dump, but
    only one is active for a given specialization.
    """

    aura_names = (
        _specialization_aura_names(
            spells,
            class_name=class_name,
            spec_names=spec_names,
        )
    )

    if (
        not aura_names
        or spec_name
        not in set(
            aura_names.values()
        )
    ):
        return text

    pattern = re.compile(
        r"\$\?a(\d+)\["
    )

    while True:

        changed = False

        for match in reversed(
            list(
                pattern.finditer(
                    text
                )
            )
        ):

            aura_id = int(
                match.group(1)
            )

            if aura_id not in aura_names:
                continue

            true_start = (
                match.end() - 1
            )
            true_end = (
                _matching_bracket_end(
                    text,
                    true_start,
                )
            )

            if true_end is None:
                continue

            false_start = (
                true_end + 1
                if (
                    true_end + 1
                    < len(text)
                    and text[
                        true_end + 1
                    ] == "["
                )
                else None
            )

            false_end = (
                _matching_bracket_end(
                    text,
                    false_start,
                )
                if false_start
                is not None
                else None
            )

            if (
                false_start is not None
                and false_end is None
            ):
                continue

            true_branch = text[
                true_start + 1:
                true_end
            ]

            false_branch = (
                text[
                    false_start + 1:
                    false_end
                ]
                if (
                    false_start
                    is not None
                    and false_end
                    is not None
                )
                else ""
            )

            replacement = (
                true_branch
                if (
                    aura_names[
                        aura_id
                    ]
                    == spec_name
                )
                else false_branch
            )

            end = (
                false_end + 1
                if false_end
                is not None
                else true_end + 1
            )

            text = (
                text[:match.start()]
                + replacement
                + text[end:]
            )

            changed = True

        if not changed:
            break

    return text



def _without_inactive_specialization_index_branches(
    text: str, *, spec_name: str, spec_names,
) -> str:
    """Resolve balanced client $?cN chains with proven class ordinals.

    A chain can be written $?c1[... ]?c2[... ]?c3[... ][fallback].
    Treat the whole chain as one expression. Never retain an inactive
    continuation or choose a branch from a malformed/unknown condition.
    """
    ordered = list(map(str, spec_names or ()))
    if len(set(ordered)) != len(ordered) or str(spec_name) not in ordered:
        return text
    active = ordered.index(str(spec_name)) + 1
    first = re.compile(r"\$\?c(\d+)\[")
    continuation = re.compile(r"\?c(\d+)\[")

    while True:
        changed = False
        # Resolve one innermost/rightmost expression, then re-scan offsets.
        for match in reversed(list(first.finditer(text))):
            branches = []
            current = match
            while True:
                index = int(current[1])
                start = current.end() - 1
                end = _matching_bracket_end(text, start)
                if end is None or not 1 <= index <= len(ordered):
                    break
                if any(n == index for n, _ in branches):
                    break
                branches.append((index, text[start+1:end]))
                pos = end + 1
                following = continuation.match(text, pos)
                if following is not None:
                    current = following
                    continue
                # An unknown chained condition must not become unconditional.
                if text[pos:pos+1] == "?":
                    break
                fallback = ""
                if text[pos:pos+1] == "[":
                    last = _matching_bracket_end(text, pos)
                    if last is None:
                        break
                    fallback = text[pos+1:last]
                    pos = last + 1
                replacement = next((branch for n, branch in branches if n == active), fallback)
                text = text[:match.start()] + replacement + text[pos:]
                changed = True
                break
            if changed:
                break
        if not changed:
            return text



def scope_dump_to_specialization(
    dump: SimcDump,
    *,
    class_name: str,
    spec_name: str,
    spec_names,
) -> SimcDump:
    """Return an exact-build dump with proven inactive spec text removed.

    Numeric SpellEffect data is untouched.  Only player-text conditionals
    proven from exact specialization identity are resolved, then dependency
    edges are rebuilt from that scoped text.
    """

    if (
        not class_name
        or not spec_name
        or not spec_names
    ):
        return dump

    filtered_spells = {}

    for spell_id, spell in (
        dump.spells.items()
    ):

        raw = (
            _without_inactive_specialization_branches(
                spell.raw,
                dump.spells,
                class_name=
                    class_name,
                spec_name=
                    spec_name,
                spec_names=
                    spec_names,
            )
        )

        raw = (
            _without_inactive_specialization_index_branches(
                raw,
                spec_name=
                    spec_name,
                spec_names=
                    spec_names,
            )
        )

        filtered_spells[
            spell_id
        ] = replace(
            spell,
            raw=raw,
        )

    return replace(
        dump,
        spells=filtered_spells,
        edges=_build_edges(
            filtered_spells
        ),
    )


def _without_inactive_equipment_branches(text, spells):
    """A talent calculator has no equipped set bonuses. Keep the false branch.

    Parse balanced brackets so references inside conditional formulas cannot leak
    into the unconditional dependency graph. Leave non-equipment conditions intact.
    """
    pattern = re.compile(r"\$\?a(\d+)\[")
    for match in reversed(list(pattern.finditer(text))):
        aura = spells.get(int(match[1]))
        if aura is None or not re.search(r"Class Set|Item Set", aura.name, re.I):
            continue
        start = match.end() - 1
        def end_bracket(start):
            depth = 0
            for i in range(start, len(text)):
                depth += (text[i] == "[") - (text[i] == "]")
                if depth == 0:
                    return i
            return None
        first = end_bracket(start)
        if first is None or text[first + 1:first + 2] != "[":
            continue
        last = end_bracket(first + 1)
        if last is not None:
            text = text[:match.start()] + text[first + 2:last] + text[last + 1:]
    return text


def _build_edges(
    spells: dict[int, SimcSpell],
) -> dict[int, tuple[SimcEdge, ...]]:

    edges = defaultdict(list)


    def add(
        source: int,
        target: int,
        relation: str,
        evidence: str,
    ):

        if source == target:
            return

        if target not in spells:
            return

        edge = SimcEdge(
            source_spell_id=source,
            target_spell_id=target,
            relation=relation,
            evidence=evidence.strip(),
        )

        if edge not in edges[source]:
            edges[source].append(edge)


    for spell_id, spell in (
        spells.items()
    ):

        block = _without_inactive_equipment_branches(spell.raw, spells)
        for override in re.finditer(r'^Talent Entry[^\n]*override="[^"\n]+" \(id=(\d+)\)', block, re.M):
            add(spell_id, int(override[1]), "tooltip_override", override[0])


        # ----------------------------------------------------
        # Explicit Trigger Spell
        # ----------------------------------------------------

        for match in re.finditer(
            r"Trigger Spell:\s*(\d+)",
            block,
        ):

            add(
                spell_id,
                int(match.group(1)),
                "trigger_spell",
                match.group(0),
            )


        # ----------------------------------------------------
        # Blizzard tooltip / formula references
        #
        # Examples:
        #
        # $81782s2
        # $421544s1
        # $421434d
        # $@spelldesc1253593
        # ----------------------------------------------------

        patterns = [
            (
                r"\$@spelldesc(\d+)",
                "spelldesc_ref",
            ),
            (
                r"\$(\d+)"
                r"(?:s\d+|d|t\d+|w\d+)",
                "tooltip_value_ref",
            ),
        ]


        for pattern, relation in patterns:

            for match in re.finditer(
                pattern,
                block,
            ):

                line_start = (
                    block.rfind(
                        "\n",
                        0,
                        match.start(),
                    )
                    + 1
                )

                line_end = block.find(
                    "\n",
                    match.end(),
                )

                if line_end == -1:
                    line_end = len(block)

                line = block[
                    line_start:line_end
                ].strip()


                # Modifier metadata describes reverse
                # applicability, not implementation
                # dependency.
                if (
                    "Affected Spells"
                    in line
                    or "Affecting Spells"
                    in line
                    or "Modified By"
                    in line
                ):
                    continue


                add(
                    spell_id,
                    int(match.group(1)),
                    relation,
                    line,
                )


        # ----------------------------------------------------
        # Triggered By is written on the child.
        #
        # Reverse it:
        #
        # parent -> child
        # ----------------------------------------------------

        for match in re.finditer(
            r"(?m)^Triggered By\s+:\s+"
            r".*?\((\d+)\)",
            block,
        ):

            parent_id = int(
                match.group(1)
            )

            add(
                parent_id,
                spell_id,
                "triggered_by_reverse",
                match.group(0),
            )


    return {
        source:
            tuple(items)

        for source, items
        in edges.items()
    }


def parse_dump(
    text: str,
    *,
    class_slug: str,
    source_ref: str | None = None,
) -> SimcDump:

    spells = _parse_spells(
        text
    )

    return SimcDump(
        class_slug=class_slug,
        build=_parse_build(text),
        header=(
            text.splitlines()[0]
            if text
            else ""
        ),
        spells=spells,
        edges=_build_edges(
            spells
        ),
        source_ref=source_ref,
    )


# ============================================================
# Fetch
# ============================================================

async def resolve_branch_revision(client) -> dict:
    """Pin the public upstream branch, even if the REST API is rate-limited.

    Git's public read-only transport is an independent way to obtain the
    same immutable branch identity. Never substitute a cached SHA or the
    mutable branch name. Ordinary authentication/schema failures remain
    visible, and all subsequent files still require exact build checks.
    """
    url = f"{SIMC_COMMITS_URL}/{SIMC_BRANCH}"
    try:
        revision = await client.get_json(url)
    except httpx.HTTPStatusError as exc:
        if exc.response.status_code not in (403, 429):
            raise
        branch_ref = f"refs/heads/{SIMC_BRANCH}"
        result = await asyncio.to_thread(
            subprocess.run,
            ["git", "-c", "credential.helper=", "-c", "http.extraHeader=",
             "ls-remote", "--exit-code", "--refs",
             f"https://github.com/{SIMC_REPO}.git", branch_ref],
            check=True, capture_output=True, text=True, timeout=45,
            env={**os.environ, "GIT_TERMINAL_PROMPT": "0"},
        )
        match = re.fullmatch(r"([0-9a-f]{40})\t" + re.escape(branch_ref),
                             result.stdout.strip())
        if not match:
            raise ValueError("Unrecognized or ambiguous SimC Git branch identity") from exc
        return dict(sha=match[1], method="git_ls_remote", ref=branch_ref,
                    api_status=exc.response.status_code, git_output=result.stdout.strip())
    sha = revision.get("sha") if isinstance(revision, dict) else None
    if not isinstance(sha, str) or not re.fullmatch(r"[0-9a-f]{40}", sha):
        raise ValueError("Unrecognized SimC REST branch identity")
    return dict(sha=sha, method="github_rest", ref=f"refs/heads/{SIMC_BRANCH}")


async def _find_build_commit(
    client,
    *,
    path: str,
    target_build: str,
) -> str | None:
    """
    Find the SimC generated-data commit for one exact WoW build.

    Raidbots and SimC do not always update at the same minute. Rather
    than mixing two live builds or blocking the whole site while one
    source is ahead, walk the public SimC history and pin the dump to
    the exact Raidbots build.

    Generated-data commits conventionally include the final WoW build
    number in their subject, e.g. "Game data update (Build 69814)".
    Every candidate is still verified by parsing the raw dump header.
    """

    build_tail = (
        str(target_build)
        .strip()
        .split(".")[-1]
    )

    ref = os.environ.get('WOW_PVP_SIMC_REF', SIMC_BRANCH)
    for page in range(1, 6):

        try:
            commits = await client.get_json(
                SIMC_COMMITS_URL,
                params={"sha": ref, "path": path, "per_page": 100, "page": page},
            )
        except httpx.HTTPStatusError as exc:
            if exc.response.status_code not in (403, 429):
                raise
            if ref == SIMC_BRANCH:
                ref = (await resolve_branch_revision(client))["sha"]
            candidates = await asyncio.to_thread(_git_build_candidates, ref, build_tail)
            return await _exact_dump_ref(client, path, target_build, candidates)

        if not commits:
            break

        candidates = []

        for item in commits:

            message = str(
                (
                    item.get("commit")
                    or {}
                ).get(
                    "message",
                    "",
                )
            )

            if (
                f"Build {build_tail}"
                in message
            ):
                sha = item.get("sha")

                if sha:
                    candidates.append(
                        str(sha)
                    )

        exact = await _exact_dump_ref(client, path, target_build, candidates)
        if exact is not None:
            return exact

        if len(commits) < 100:
            break

    return None


async def _exact_dump_ref(client, path, target_build, candidates):
    for sha in candidates:
        text = await client.get_text(f"https://raw.githubusercontent.com/{SIMC_REPO}/{sha}/{path}")
        match = _BUILD_RE.search(text)
        if match and match[1] == target_build:
            return sha
    return None


@lru_cache(maxsize=8)
def _git_build_candidates(ref: str, build_tail: str) -> tuple[str, ...]:
    """Use the pinned upstream commit graph when the REST history is unavailable."""
    if not re.fullmatch(r"[0-9a-f]{40}", ref) or not re.fullmatch(r"\d+", build_tail):
        raise ValueError("Invalid immutable SimC revision or build")
    git = ["git", "-c", "credential.helper=", "-c", "http.extraHeader="]
    with tempfile.TemporaryDirectory(prefix="simc-history-") as directory:
        options = dict(cwd=directory, check=True, capture_output=True, text=True, timeout=60,
                       env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})
        subprocess.run([*git, "init", "--bare", "--quiet"], **options)
        subprocess.run([*git, "fetch", "--quiet", "--no-tags", "--depth=500", "--filter=tree:0",
                        f"https://github.com/{SIMC_REPO}.git", ref], **options)
        result = subprocess.run([*git, "log", "--format=%H", "--extended-regexp",
                                 f"--grep=Build {build_tail}([^0-9]|$)", ref], **options)
    candidates = tuple(result.stdout.split())
    if any(not re.fullmatch(r"[0-9a-f]{40}", candidate) for candidate in candidates):
        raise ValueError("Unrecognized immutable SimC history response")
    return candidates


async def fetch_dump(
    client,
    class_slug: str,
    *,
    target_build: str | None = None,
) -> SimcDump:

    slug = (
        class_slug
        .strip()
        .casefold()
        .replace(" ", "")
    )

    path = (
        f"SpellDataDump/{slug}.txt"
    )

    ref = os.environ.get('WOW_PVP_SIMC_REF', SIMC_BRANCH)
    snapshot = active_snapshot()
    if snapshot is not None:
        context = snapshot.manifest["context"]
        pinned = next((info.get("simc_ref") for name, info in context["classes"].items()
                       if name.replace(" ", "").casefold() == slug), None)
        if (not pinned or not re.fullmatch(r"[0-9a-f]{40}", pinned)
                or target_build not in (None, context["tree_build"])):
            raise SnapshotError(f"Snapshot has no exact SimC revision for {class_slug} {target_build}")
        ref = pinned
    url = f"https://raw.githubusercontent.com/{SIMC_REPO}/{ref}/{path}"

    text = await client.get_text(
        url
    )

    dump = parse_dump(
        text,
        class_slug=slug,
        source_ref=ref,
    )

    if snapshot is not None and dump.build != context["tree_build"]:
        raise SnapshotError(f"Pinned SimC dump build differs from the snapshot for {class_slug}")

    if (
        target_build is None
        or dump.build == target_build
    ):
        return dump

    commit_sha = await _find_build_commit(
        client,
        path=path,
        target_build=target_build,
    )

    if commit_sha is None:
        return dump

    exact_url = (
        "https://raw.githubusercontent.com/"
        f"{SIMC_REPO}/{commit_sha}/{path}"
    )

    exact_text = await client.get_text(
        exact_url
    )

    exact_dump = parse_dump(
        exact_text,
        class_slug=slug,
        source_ref=commit_sha,
    )

    if exact_dump.build != target_build:
        raise RuntimeError(
            "Resolved SimC commit did not match requested build: "
            f"requested={target_build}, got={exact_dump.build}, "
            f"commit={commit_sha}"
        )

    return exact_dump


# ============================================================
# Exact generated DBC fallback
# ============================================================

_GENERATED_BUILD_RE = re.compile(
    r"wow build(?:\s+level)?\s+"
    r"(\d+\.\d+\.\d+\.\d+)",
    re.I,
)

# SpellEffect type names used for semantic reconciliation. Unknown types stay
# explicit instead of being guessed.
_GENERATED_EFFECT_TYPE_NAMES = {
    2: "School Damage",
    3: "Dummy",
    6: "Apply Aura",
    9: "Health Leech",
    10: "Heal",
    64: "Trigger Spell",
}


def _split_cpp_initializer(
    line: str,
) -> list[str]:
    """Split one generated C++ initializer, including quoted text fields."""

    start = line.find("{")
    end = line.rfind("}")

    if start < 0 or end <= start:
        return []

    body = line[start + 1:end]
    fields = []
    current = []
    depth = 0
    in_string = False
    escaped = False

    for char in body:
        if in_string:
            current.append(char)

            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == '"':
                in_string = False

            continue

        if char == '"':
            in_string = True
            current.append(char)
            continue

        if char == "{":
            depth += 1
            current.append(char)
            continue

        if char == "}":
            depth -= 1
            current.append(char)
            continue

        if char == "," and depth == 0:
            fields.append(
                "".join(current).strip()
            )
            current = []
            continue

        current.append(char)

    fields.append(
        "".join(current).strip()
    )

    return fields


def _decode_cpp_string_literal(
    value: str,
) -> str:

    value = str(value or "").strip()

    if (
        not value
        or value == "0"
    ):
        return ""

    if not (
        value.startswith('"')
        and value.endswith('"')
    ):
        return ""

    try:
        decoded = ast.literal_eval(value)
    except (ValueError, SyntaxError) as exc:
        raise RuntimeError(
            "Could not decode generated SimC spell text"
        ) from exc

    return str(decoded)


def parse_generated_spelltexts(
    text: str,
    spell_ids,
    *,
    expected_build: str | None = None,
) -> dict[int, tuple[str, ...]]:
    """Read Description/Tooltip strings from exact generated client data."""

    requested = {
        int(value)
        for value in spell_ids
    }

    if not requested:
        return {}

    build_match = _GENERATED_BUILD_RE.search(text)
    build = (
        build_match.group(1)
        if build_match
        else None
    )

    if (
        expected_build is not None
        and build != expected_build
    ):
        raise RuntimeError(
            "Generated SimC spell-text build mismatch: "
            f"requested={expected_build}, got={build}"
        )

    marker = "__spelltext_data"
    start = text.find(marker)

    if start < 0:
        raise RuntimeError(
            "Generated SimC client data has no SpellText table"
        )

    prefix = re.compile(
        r"^\s*\{\s*(\d+)\s*,"
    )

    result = {}

    for line in text[start:].splitlines()[1:]:

        stripped = line.lstrip()

        if (
            stripped.startswith("} };")
            or stripped.startswith("};")
        ):
            break

        match = prefix.match(line)

        if not match:
            continue

        spell_id = int(match.group(1))

        if spell_id not in requested:
            continue

        fields = _split_cpp_initializer(line)

        if len(fields) < 3:
            raise RuntimeError(
                "Unexpected generated SpellText initializer shape "
                f"for spell {spell_id}: {len(fields)} fields"
            )

        texts = tuple(
            dict.fromkeys(
                text_value
                for text_value in (
                    _decode_cpp_string_literal(fields[1]),
                    _decode_cpp_string_literal(fields[2]),
                )
                if text_value
            )
        )

        if texts:
            result[spell_id] = texts

    return result


def _generated_effect_reference_contexts(
    texts,
    spell_id: int,
    effect_index: int,
) -> tuple[str, ...]:
    """Extract compact exact player-text snippets around one $sN reference."""

    patterns = (
        re.compile(
            rf"\$s{int(effect_index)}(?!\d)",
            re.I,
        ),
        re.compile(
            r"\$"
            + str(int(spell_id))
            + rf"s{int(effect_index)}(?!\d)",
            re.I,
        ),
    )

    contexts = []

    for raw in texts or ():
        source = str(raw or "")

        for pattern in patterns:
            for match in pattern.finditer(source):

                left_candidates = [
                    source.rfind("\n", 0, match.start()),
                    source.rfind("[", 0, match.start()),
                    source.rfind("]", 0, match.start()),
                    source.rfind(".", 0, match.start()),
                ]

                left = max(left_candidates)

                right_candidates = [
                    position
                    for position in (
                        source.find("\n", match.end()),
                        source.find("[", match.end()),
                        source.find("]", match.end()),
                        source.find(".", match.end()),
                    )
                    if position >= 0
                ]

                right = (
                    min(right_candidates) + 1
                    if right_candidates
                    else len(source)
                )

                context = " ".join(
                    source[left + 1:right]
                    .strip()
                    .split()
                )

                if (
                    context
                    and context not in contexts
                ):
                    contexts.append(context)

    return tuple(contexts)


def _generated_effect_unit_hint(
    contexts,
    spell_id: int,
    effect_index: int,
) -> str | None:

    tokens = (
        rf"\$s{int(effect_index)}(?!\d)",
        r"\$"
        + str(int(spell_id))
        + rf"s{int(effect_index)}(?!\d)",
    )

    for context in contexts or ():

        for token in tokens:
            if re.search(
                token + r"\s*%",
                context,
                re.I,
            ):
                return "percent"

            if re.search(
                token
                + r"\s*(?:sec(?:onds?)?|s)\b",
                context,
                re.I,
            ):
                return "seconds"

            if re.search(
                token
                + r"\s*(?:yds?|yards?)\b",
                context,
                re.I,
            ):
                return "yards"

    return None


def parse_generated_effects(
    text: str,
    spell_ids,
    *,
    expected_build: str | None = None,
) -> dict[int, dict[int, SimcEffect]]:
    """
    Read exact SpellEffect rows from SimC's generated client-data table.

    Class SpellDataDump files intentionally omit some hidden implementation
    spells (for example Moonlight Chakram's damage spell and Hammer of Light
    child spells). The generated DBC table still contains those exact current
    client rows, including PvP coefficients.

    Returned effect indexes are converted from the generated zero-based DB2
    index to the one-based #1/#2 convention used everywhere else here.
    """

    requested = {
        int(value)
        for value in spell_ids
    }

    if not requested:
        return {}

    build_match = (
        _GENERATED_BUILD_RE.search(
            text
        )
    )

    build = (
        build_match.group(1)
        if build_match
        else None
    )

    if (
        expected_build is not None
        and build != expected_build
    ):
        raise RuntimeError(
            "Generated SimC client data build mismatch: "
            f"requested={expected_build}, got={build}"
        )

    marker = (
        "static spelleffect_data_t "
        "__spelleffect_data"
    )

    start = text.find(marker)

    if start < 0:
        raise RuntimeError(
            "Generated SimC client data has no SpellEffect table"
        )

    result: dict[
        int,
        dict[int, SimcEffect],
    ] = {}

    # Fast prefix check avoids parsing the ~53k unrelated rows.
    prefix = re.compile(
        r"^\s*\{\s*(\d+)\s*,\s*"
        r"(\d+)\s*,"
    )

    for line in text[
        start:
    ].splitlines()[1:]:

        if line.lstrip().startswith(
            "};"
        ):
            break

        match = prefix.match(
            line
        )

        if not match:
            continue

        spell_id = int(
            match.group(2)
        )

        if spell_id not in requested:
            continue

        fields = _split_cpp_initializer(
            line
        )

        # spelleffect_data_t currently has 29 persisted fields followed by
        # two runtime-link placeholders. Fail closed if SimC changes shape.
        if len(fields) < 29:
            raise RuntimeError(
                "Unexpected generated SpellEffect initializer shape "
                f"for spell {spell_id}: {len(fields)} fields"
            )

        try:
            game_effect_id = int(
                fields[0],
                0,
            )
            raw_index = int(
                fields[2],
                0,
            )
            effect_type = int(
                fields[3],
                0,
            )
            aura_type = int(
                fields[4],
                0,
            )

            base_value = float(
                fields[15]
            )
            sp_coefficient = float(
                fields[10]
            )
            ap_coefficient = float(
                fields[11]
            )
            pvp_coefficient = float(
                fields[28]
            )
        except ValueError as exc:
            raise RuntimeError(
                "Could not parse generated SpellEffect row "
                f"for spell {spell_id}"
            ) from exc

        # SimC's generated table stores absent coefficients as zero, while
        # the human-readable SpellDataDump represents them by omission.
        sp_value = (
            sp_coefficient
            if abs(sp_coefficient) > 1e-12
            else None
        )
        ap_value = (
            ap_coefficient
            if abs(ap_coefficient) > 1e-12
            else None
        )

        effect_index = (
            raw_index + 1
        )

        effect_name = (
            _GENERATED_EFFECT_TYPE_NAMES.get(
                effect_type,
                f"Effect Type {effect_type}",
            )
        )

        result.setdefault(
            spell_id,
            {},
        )[effect_index] = SimcEffect(
            effect_index=effect_index,
            effect_text=(
                (
                    f"{effect_name} ({effect_type})"
                    f" | Aura Type ({aura_type})"
                )
                if (
                    effect_type == 6
                    and aura_type
                )
                else f"{effect_name} ({effect_type})"
            ),
            base_value=base_value,
            sp_coefficient=sp_value,
            pvp_coefficient=pvp_coefficient,
            ap_coefficient=ap_value,
            game_effect_id=game_effect_id,
        )

    return result


async def fetch_generated_effects(
    client,
    spell_ids,
    *,
    target_build: str,
    source_ref: str | None,
) -> dict[int, dict[int, SimcEffect]]:
    """
    Fetch the generated SpellEffect table from the SAME SimC revision as
    the class dump. This is deliberately on-demand because the source file
    is large and hidden output spells are uncommon.
    """

    requested = {
        int(value)
        for value in spell_ids
    }

    if not requested:
        return {}

    ref = (
        source_ref
        or SIMC_BRANCH
    )

    url = (
        "https://raw.githubusercontent.com/"
        f"{SIMC_REPO}/{ref}/"
        "engine/dbc/generated/"
        "sc_spell_data.inc"
    )

    text = await client.get_text(
        url
    )

    effects = parse_generated_effects(
        text,
        requested,
        expected_build=target_build,
    )

    spelltext_url = (
        "https://raw.githubusercontent.com/"
        f"{SIMC_REPO}/{ref}/"
        "engine/dbc/generated/"
        "spelltext_data.inc"
    )

    spelltext = await client.get_text(
        spelltext_url
    )

    player_texts = parse_generated_spelltexts(
        spelltext,
        requested,
        expected_build=target_build,
    )

    for spell_id, spell_effects in effects.items():

        texts = player_texts.get(
            spell_id,
            tuple(),
        )

        for effect_index, effect in list(
            spell_effects.items()
        ):

            contexts = (
                _generated_effect_reference_contexts(
                    texts,
                    spell_id,
                    effect_index,
                )
            )

            spell_effects[effect_index] = replace(
                effect,
                reference_contexts=contexts,
                unit_hint=
                    _generated_effect_unit_hint(
                        contexts,
                        spell_id,
                        effect_index,
                    ),
            )

    return effects


# ============================================================
# Spell labels
# ============================================================

def _label_ids_from_raw(
    raw: str,
) -> tuple[int, ...]:
    """
    Parse the SimC SpellDataDump Labels block.

    Examples:

        Labels           : 16: Class Spells
                         : 25: Warrior Spells
                         : 4007

    PvP Aura rows that target a SpellLabel expose only label_id,
    so exact-build SimC label membership is the authoritative bridge
    back to concrete spell IDs.
    """

    result = []
    in_labels = False

    for line in str(raw or "").splitlines():

        if line.startswith("Labels"):
            in_labels = True
            tail = line.split(":", 1)[1].strip()

        elif (
            in_labels
            and re.match(r"^\s+:", line)
        ):
            tail = line.split(":", 1)[1].strip()

        elif in_labels:
            break

        else:
            continue

        match = re.match(
            r"^(\d+)(?::|\s|$)",
            tail,
        )

        if match:
            label_id = int(match.group(1))

            if label_id not in result:
                result.append(label_id)

    return tuple(result)


def spell_label_ids(
    dump: SimcDump,
    spell_id: int,
) -> tuple[int, ...]:

    spell = dump.spells.get(
        int(spell_id)
    )

    if spell is None:
        return tuple()

    return _label_ids_from_raw(
        spell.raw
    )


def spell_ids_for_label(
    dump: SimcDump,
    label_id: int,
) -> set[int]:

    label_id = int(label_id)

    return {
        spell_id
        for spell_id, spell
        in dump.spells.items()
        if label_id
        in _label_ids_from_raw(
            spell.raw
        )
    }


# ============================================================
# Dependency closure
# ============================================================

def dependency_closure(
    dump: SimcDump,
    root_spell_id: int,
    *,
    target_spell_ids: set[int] | None = None,
    max_depth: int | None = None,
) -> list[SimcDependency]:
    """
    Traverse structural spell dependencies.

    If target_spell_ids is supplied, return only dependencies
    ending on one of those spell IDs.

    The shortest discovered path to each target is retained.
    """

    root_spell_id = int(
        root_spell_id
    )

    queue = deque(
        [
            (
                root_spell_id,
                tuple(),
            )
        ]
    )

    best_depth = {
        root_spell_id: 0
    }

    found = {}


    while queue:

        current, path = (
            queue.popleft()
        )

        if max_depth is not None and len(path) >= max_depth:
            continue


        # A direct player-text reference wins over a parallel trigger edge.
        for edge in sorted(dump.edges.get(current, ()),
                           key=lambda e: {"tooltip_value_ref": 0, "spelldesc_ref": 1}.get(e.relation, 2)):

            target = (
                edge.target_spell_id
            )
            if target == root_spell_id:
                continue

            new_path = (
                path
                + (edge,)
            )

            new_depth = len(
                new_path
            )


            target_allowed = (
                target_spell_ids is None
                or target
                in target_spell_ids
            )


            if target_allowed:

                previous = found.get(
                    target
                )

                if (
                    previous is None
                    or new_depth
                    < len(previous)
                ):

                    found[target] = (
                        new_path
                    )


            if (
                target
                not in best_depth
                or new_depth
                < best_depth[target]
            ):

                best_depth[target] = (
                    new_depth
                )

                queue.append(
                    (
                        target,
                        new_path,
                    )
                )


    result = []


    for target, path in (
        found.items()
    ):

        result.append(
            SimcDependency(
                root_spell_id=
                    root_spell_id,

                target_spell_id=
                    target,

                path_spell_ids=(
                    (root_spell_id,)
                    + tuple(
                        edge.target_spell_id
                        for edge in path
                    )
                ),

                relations=tuple(
                    edge.relation
                    for edge in path
                ),

                # A parent can reference the same child spell several
                # times (duration, one or more concrete $sN values,
                # embedded description). BFS keeps one canonical edge
                # for path identity, but tooltip rendering needs ALL
                # parallel evidence for each hop so it does not lose
                # the specific effect reference merely because an
                # earlier $childd token was encountered first.
                evidence=tuple(
                    dict.fromkeys(
                        parallel.evidence
                        for edge in path
                        for parallel in dump.edges.get(
                            edge.source_spell_id,
                            tuple(),
                        )
                        if (
                            parallel.target_spell_id
                            == edge.target_spell_id
                        )
                    )
                ),
            )
        )


    return sorted(
        result,
        key=lambda item: (
            item.depth,
            item.target_spell_id,
        ),
    )


def pvp_dependencies(
    dump: SimcDump,
    talent_spell_ids,
    pvp_spell_ids,
    *,
    max_depth: int | None = None,
    class_name: str | None = None,
    spec_name: str | None = None,
    spec_names=None,
) -> list[SimcDependency]:
    """
    Discover structural dependencies from current talent
    spells to the current PvP-modified spell universe.
    """

    pvp_ids = {
        int(x)
        for x in pvp_spell_ids
    }

    dependency_dump = dump

    if (
        class_name
        and spec_name
        and spec_names
    ):
        dependency_dump = (
            scope_dump_to_specialization(
                dump,
                class_name=
                    class_name,
                spec_name=
                    spec_name,
                spec_names=
                    spec_names,
            )
        )

    rows = []


    for talent_spell_id in sorted(
        {
            int(x)
            for x in talent_spell_ids
        }
    ):

        rows.extend(
            dependency_closure(
                dependency_dump,
                talent_spell_id,
                target_spell_ids=pvp_ids,
                max_depth=max_depth,
            )
        )


    return rows


# === SIMC_EFFECT_NUMERIC_V1 ===


@dataclass(frozen=True)
class SimcEffect:
    effect_index: int
    effect_text: str

    base_value: float | None
    sp_coefficient: float | None
    pvp_coefficient: float | None
    ap_coefficient: float | None = None
    game_effect_id: int | None = None
    # Previous multiplier explicitly recorded by an exact-build
    # "Hotfixed: PvP Coefficient (old -> current)" line.
    # This is provenance, not merely another current-value source.
    pvp_hotfix_previous: float | None = None
    # Exact generated player-text evidence for hidden/omitted spells.
    reference_contexts: tuple[str, ...] = ()
    unit_hint: str | None = None
    scaled_value: float | None = None


_SIMC_EFFECT_HEADER_RE = re.compile(
    r"(?m)^#(\d+)\s+"
    r"\(id=(?P<game_effect_id>\d+)\)\s*:\s*"
    r"(?P<effect_text>.+)$"
)

_SIMC_BASE_RE = re.compile(
    r"Base Value:\s*"
    r"([+-]?\d+(?:\.\d+)?)"
)

_SIMC_SP_RE = re.compile(
    r"SP Coefficient:\s*"
    r"([+-]?\d+(?:\.\d+)?)"
)

_SIMC_AP_RE = re.compile(
    r"AP Coefficient:\s*"
    r"([+-]?\d+(?:\.\d+)?)"
)

_SIMC_PVP_RE = re.compile(
    r"PvP Coefficient:\s*"
    r"([+-]?\d+(?:\.\d+)?)"
)

# SimulationCraft omits the ordinary "PvP Coefficient:" field when a
# hotfix resets an effect to the neutral multiplier 1. The exact-build
# dump still records the transition, e.g.
#
#   Hotfixed : PvP Coefficient (1.25 -> 1)
#
# Treat the right-hand side as current state, but only as a fallback
# when the normal coefficient field is absent.
_SIMC_PVP_HOTFIX_RE = re.compile(
    r"Hotfixed\s*:[^\r\n]*?\bPvP Coefficient\s*"
    r"\(([+-]?\d+(?:\.\d+)?)\s*->\s*"
    r"([+-]?\d+(?:\.\d+)?)\)",
    re.I,
)


def _float_match(
    pattern,
    text,
):
    match = pattern.search(
        text
    )

    if not match:
        return None

    return float(
        match.group(1)
    )


def effect_uses_coefficient(effect) -> bool:
    """Distinguish output formulas from literal percentage aura parameters.

    Client rows can retain AP/SP metadata on a scalar aura (e.g. a snare).
    The presence of that metadata alone does not make its amount damage.
    Unknown effect semantics keep the conservative coefficient treatment.
    """
    if not (effect.sp_coefficient or effect.ap_coefficient):
        return False
    text = effect.effect_text.casefold()
    scalar_aura = ("apply aura" in text and
                   ("%" in text or "percent" in text or
                    re.search(r"aura type \(33\)", text)))
    return not scalar_aura


def parse_spell_effects(
    spell: SimcSpell,
) -> dict[int, SimcEffect]:
    """
    Parse exact-build numeric SpellEffect state.

    Used primarily as a fallback when Wowhead omits an explicit
    Value field, e.g. Power Infusion Effect #2:

        Base Value: 0
        PvP Coefficient: 0.5
    """

    matches = list(
        _SIMC_EFFECT_HEADER_RE.finditer(
            spell.raw
        )
    )

    result = {}


    for i, match in enumerate(
        matches
    ):

        effect_index = int(
            match.group(1)
        )

        start = match.start()

        end = (
            matches[i + 1].start()
            if i + 1 < len(matches)
            else len(spell.raw)
        )


        block = spell.raw[
            start:end
        ]


        # Do not let Description/Tooltip data from the spell
        # masquerade as effect metadata.
        metadata_end = len(
            block
        )

        for marker in (
            "\nDescription",
            "\nTooltip",
            "\nVariables",
        ):

            position = block.find(
                marker
            )

            if position != -1:
                metadata_end = min(
                    metadata_end,
                    position,
                )


        effect_block = block[
            :metadata_end
        ]


        pvp_coefficient = (
            _float_match(
                _SIMC_PVP_RE,
                effect_block,
            )
        )

        hotfix_match = (
            _SIMC_PVP_HOTFIX_RE.search(
                effect_block
            )
        )

        pvp_hotfix_previous = (
            float(hotfix_match.group(1))
            if hotfix_match
            else None
        )

        hotfix_current = (
            float(hotfix_match.group(2))
            if hotfix_match
            else None
        )

        # Prefer the ordinary current field when SimC supplies it.
        # A hotfix line is a fallback for current state, while its
        # left-hand side is retained separately as provenance.
        if pvp_coefficient is None:
            pvp_coefficient = (
                hotfix_current
            )


        result[
            effect_index
        ] = SimcEffect(
            effect_index=
                effect_index,

            effect_text=
                match.group("effect_text").strip(),

            game_effect_id=int(match.group("game_effect_id")),

            base_value=
                _float_match(
                    _SIMC_BASE_RE,
                    effect_block,
                ),

            sp_coefficient=
                _float_match(
                    _SIMC_SP_RE,
                    effect_block,
                ),

            pvp_coefficient=
                pvp_coefficient,

            ap_coefficient=
                _float_match(
                    _SIMC_AP_RE,
                    effect_block,
                ),

            pvp_hotfix_previous=
                pvp_hotfix_previous,
            scaled_value=_float_match(re.compile(r'Scaled Value:\s*([+-]?\d+(?:\.\d+)?)'), effect_block),
        )


    return result


def effect_for_spell(
    dump: SimcDump,
    spell_id: int,
    effect_index: int,
) -> SimcEffect | None:

    spell = dump.spells.get(
        int(spell_id)
    )

    if spell is None:
        return None

    return parse_spell_effects(
        spell
    ).get(
        int(effect_index)
    )


def _player_text_sections(
    raw: str,
) -> list[str]:
    """
    Extract only SimC Description/Tooltip text, excluding Variables and
    effect metadata.
    """

    result = []
    current = None

    for line in str(
        raw or ""
    ).splitlines():

        match = re.match(
            r"^(Description|Tooltip)\s*:\s*(.*)$",
            line,
        )

        if match:
            current = (
                match.group(1)
                .casefold()
            )
            result.append(
                match.group(2)
            )
            continue

        # Descriptions contain literal newlines (including CR/CR/LF),
        # not only SimC's indented ':' continuation lines. A paragraph
        # break does not end the field: Soul Rending's second paragraph
        # references a different effect from its first one.
        if re.match(r"^[A-Za-z][A-Za-z /()#-]*\s{2,}:|^#\d+\s", line):
            current = None
        elif current is not None and line.strip():
            result.append(re.sub(r"^\s+:\s*", "", line))

    return result


def player_description_lines(spell: SimcSpell) -> list[str]:
    description = re.search(r"^Description\s*:", spell.raw, re.M)
    if description is None:
        return []
    block = re.split(r"\n(?:Tooltip|Variables)\s*:", spell.raw[description.start():], maxsplit=1)[0]
    return _player_text_sections(block)


def named_embedded_descriptions(dump: SimcDump, spell_id: int) -> set[int]:
    spell = dump.spells.get(spell_id)
    if spell is None:
        return set()
    text = "\n".join(player_description_lines(spell))
    return {int(match[1]) for match in re.finditer(
        r"\$@spellname(\d+)\s*:\s*\$@spelldesc\1\b", text)
        if int(match[1]) in dump.spells and int(match[1]) != spell_id}


def simple_player_description(dump, spell_id, *, class_name, spec_name, spec_names):
    """Resolve only literal base values and proven class-specialization branches.

    Used when the tooltip service omits a specialization. Unknown conditions,
    formulas, scaling, or applicable specialization modifiers fail closed.
    """
    spell = dump.spells.get(spell_id)
    if spell is None:
        return None
    description = re.search(r"^Description\s*:\s*(.*)", spell.raw, re.M)
    if description is None:
        return None
    text = "\n".join(_player_text_sections(spell.raw[description.start():]))
    spec_auras = {
        s.spell_id: name for s in dump.spells.values() for name in spec_names
        if s.name == f"{name} {class_name}"
        and re.search(r"^Class\s*:\s*" + re.escape(s.name) + r"\s*$", s.raw, re.M)
    }
    condition = re.compile(r"\$\?a(\d+)\[([^\[\]]*)\]\[([^\[\]]*)\]")
    def branch(match):
        aura = int(match[1])
        if aura not in spec_auras:
            raise ValueError("Unknown talent condition")
        return match[2] if spec_auras[aura] == spec_name else match[3]
    effects = parse_spell_effects(spell)
    def value(index):
        effect = effects.get(int(index))
        if effect is None or effect.base_value is None or effect.sp_coefficient or effect.ap_coefficient:
            raise ValueError("Not a literal effect")
        for aura, name in spec_auras.items():
            if name == spec_name and re.search(r"Modified By:.*\(" + str(aura) + r" effect#", spell.raw):
                raise ValueError("Specialization modifies the base value")
        return effect.base_value
    try:
        text = condition.sub(branch, text)
        text = re.sub(r"\$\{\$s(\d+)/(-?\d+(?:\.\d+)?)\}",
                      lambda m: f"{value(m[1]) / float(m[2]):g}", text)
        text = re.sub(r"\$s(\d+)\b", lambda m: f"{value(m[1]):g}", text)
    except (ValueError, ZeroDivisionError):
        return None
    if "$" in text or not text.strip():
        return None
    return {"text": text.strip(), "source": "simc_exact_build", "build": dump.build,
            "spell_id": spell_id, "raw": spell.raw}


def _variable_definitions(
    raw: str,
) -> dict[str, str]:
    """
    Parse SimC's Variables section into name -> formula text.

    Blizzard descriptions often render a named variable while the
    SpellEffect value itself appears only inside that variable formula.
    """

    result = {}
    in_variables = False

    for line in str(
        raw or ""
    ).splitlines():

        match = re.match(
            r"^Variables\s*:\s*(.*)$",
            line,
        )

        if match:
            in_variables = True
            tail = match.group(1).strip()

        elif (
            in_variables
            and re.match(
                r"^\s+:\s*",
                line,
            )
        ):
            tail = re.sub(
                r"^\s+:\s*",
                "",
                line,
            ).strip()

        elif in_variables:
            break

        else:
            continue

        if not tail:
            continue

        assignment = re.match(
            r"^\$<?"
            r"([A-Za-z_][A-Za-z0-9_]*)"
            r">?\s*=\s*(.+)$",
            tail,
        )

        if assignment:
            result[
                assignment.group(1)
            ] = assignment.group(2)

    return result


def _variable_reference_pattern(
    name: str,
) -> re.Pattern:

    return re.compile(
        rf"\$(?:<{re.escape(name)}>|{re.escape(name)})(?![A-Za-z0-9_])",
        re.I,
    )


def effect_reference_contexts(
    dump: SimcDump,
    spell_id: int,
    effect_index: int,
) -> tuple[str, ...]:
    """
    Return player-text snippets tied to one SpellEffect.

    Supports both direct $sN references and named Blizzard variables
    whose formula transitively depends on that SpellEffect.
    """

    spell = dump.spells.get(
        int(spell_id)
    )

    if spell is None:
        return tuple()

    index = int(
        effect_index
    )

    direct_tokens = [
        re.compile(
            rf"\$s{index}(?!\d)",
            re.I,
        ),
        re.compile(
            r"\$"
            + str(
                int(spell_id)
            )
            + rf"s{index}(?!\d)",
            re.I,
        ),
    ]

    player_lines = _player_text_sections(
        spell.raw
    )

    contexts = []

    def add_context(
        line: str,
    ) -> None:

        context = " ".join(
            str(line or "").split()
        )

        if (
            context
            and context not in contexts
        ):
            contexts.append(context)

    for line in player_lines:

        if any(
            token.search(line)
            for token in direct_tokens
        ):
            add_context(line)

    definitions = _variable_definitions(
        spell.raw
    )

    dependent_names = set()

    changed = True

    while changed:

        changed = False

        for name, formula in (
            definitions.items()
        ):

            if name in dependent_names:
                continue

            direct = any(
                token.search(formula)
                for token in direct_tokens
            )

            indirect = any(
                _variable_reference_pattern(
                    dependency
                ).search(
                    formula
                )
                for dependency
                in dependent_names
            )

            if direct or indirect:
                dependent_names.add(
                    name
                )
                changed = True

    if dependent_names:

        for line in player_lines:

            if any(
                _variable_reference_pattern(
                    name
                ).search(
                    line
                )
                for name
                in dependent_names
            ):
                add_context(line)

    return tuple(
        contexts
    )


def effect_unit_hint(
    dump: SimcDump,
    spell_id: int,
    effect_index: int,
) -> str | None:
    """
    Infer a player-facing unit only when SimC's exact Description/Tooltip
    places an explicit unit immediately around $sN.
    """

    spell = dump.spells.get(
        int(spell_id)
    )

    if spell is None:
        return None

    index = int(
        effect_index
    )

    token = (
        rf"\$s{index}(?!\d)"
    )

    for line in _player_text_sections(
        spell.raw
    ):

        if re.search(
            token + r"\s*%",
            line,
            re.I,
        ):
            return "percent"

        if re.search(
            token
            + r"\s*(?:sec(?:onds?)?|s)\b",
            line,
            re.I,
        ):
            return "seconds"

        if re.search(
            token
            + r"\s*(?:yds?|yards?)\b",
            line,
            re.I,
        ):
            return "yards"

    return None


def dependency_effect_reference_contexts(
    dependency: SimcDependency,
    source_spell_id: int,
    effect_index: int,
    dump: SimcDump | None = None,
) -> tuple[str, ...]:
    """
    Return player-facing parent text tied to one concrete child effect.

    With an exact-build dump, resolve both direct qualified effect tokens
    and named variables whose formulas depend on that token. Internal
    Variables lines are not themselves treated as player-facing proof.
    """

    if dump is not None and dependency.relations == ("tooltip_override",):
        return effect_reference_contexts(dump, source_spell_id, effect_index)

    token = re.compile(
        r"\$"
        + str(int(source_spell_id))
        + rf"s{int(effect_index)}(?!\d)",
        re.I,
    )

    contexts = []

    def add_context(line: str) -> None:
        context = " ".join(
            str(line or "").split()
        )

        if (
            context
            and context not in contexts
        ):
            contexts.append(context)

    if dump is not None:
        path = tuple(
            dependency.path_spell_ids
        )

        parent_id = (
            int(path[-2])
            if len(path) >= 2
            else int(
                dependency.root_spell_id
            )
        )

        parent = dump.spells.get(
            parent_id
        )

        if parent is not None:
            player_lines = _player_text_sections(
                parent.raw
            )

            for line in player_lines:
                if token.search(line):
                    add_context(line)

            definitions = _variable_definitions(
                parent.raw
            )

            dependent_names = set()
            changed = True

            while changed:
                changed = False

                for name, formula in (
                    definitions.items()
                ):
                    if name in dependent_names:
                        continue

                    direct = bool(
                        token.search(
                            formula
                        )
                    )

                    indirect = any(
                        _variable_reference_pattern(
                            dependency_name
                        ).search(
                            formula
                        )
                        for dependency_name
                        in dependent_names
                    )

                    if direct or indirect:
                        dependent_names.add(
                            name
                        )
                        changed = True

            if dependent_names:
                for line in player_lines:
                    for name in sorted(
                        dependent_names
                    ):
                        pattern = (
                            _variable_reference_pattern(
                                name
                            )
                        )

                        for match in pattern.finditer(
                            line
                        ):
                            left = max(
                                0,
                                match.start() - 90,
                            )
                            right = min(
                                len(line),
                                match.end() + 90,
                            )
                            add_context(
                                line[left:right]
                            )

            return tuple(contexts)

    for evidence in dependency.evidence:
        text = " ".join(
            str(evidence or "").split()
        )

        if (
            text
            and token.search(text)
        ):
            add_context(text)

    return tuple(contexts)


def dependent_effect_reference_contexts(
    dump: SimcDump,
    spell_id: int,
    effect_index: int,
) -> tuple[str, ...]:
    """
    Find player-facing text in immediate structural children that refers
    back to one effect of the current talent. This covers embedded
    descriptions whose tuning parameters live on the parent talent.
    """

    spell_id = int(spell_id)
    effect_index = int(effect_index)

    token = re.compile(
        r"\$"
        + str(spell_id)
        + rf"s{effect_index}(?!\d)",
        re.I,
    )

    contexts = []

    target_ids = {
        int(edge.target_spell_id)
        for edge in dump.edges.get(
            spell_id,
            tuple(),
        )
    }

    for target_id in sorted(
        target_ids
    ):
        target = dump.spells.get(
            target_id
        )

        if target is None:
            continue

        for line in _player_text_sections(
            target.raw
        ):
            if not token.search(line):
                continue

            context = " ".join(
                str(line or "").split()
            )

            if (
                context
                and context not in contexts
            ):
                contexts.append(
                    context
                )

    return tuple(contexts)

def dependency_effect_unit_hint(
    dependency: SimcDependency,
    source_spell_id: int,
    effect_index: int,
    dump: SimcDump | None = None,
) -> str | None:
    """
    Infer a unit from the parent player-facing context around a child
    SpellEffect.
    """

    token = (
        r"\$"
        + str(int(source_spell_id))
        + rf"s{int(effect_index)}(?!\d)"
    )

    for evidence in dependency.evidence:
        line = str(
            evidence or ""
        )

        if re.search(
            token + r"\s*%",
            line,
            re.I,
        ):
            return "percent"

        if re.search(
            token
            + r"\s*(?:sec(?:onds?)?|s)\b",
            line,
            re.I,
        ):
            return "seconds"

        if re.search(
            token
            + r"\s*(?:yds?|yards?)\b",
            line,
            re.I,
        ):
            return "yards"

    contexts = dependency_effect_reference_contexts(
        dependency,
        source_spell_id,
        effect_index,
        dump=dump,
    )

    if contexts:
        if all(
            "%" in context
            for context in contexts
        ):
            return "percent"

        if all(
            re.search(
                r"\bsec(?:onds?)?\b",
                context,
                re.I,
            )
            for context in contexts
        ):
            return "seconds"

        if all(
            re.search(
                r"\b(?:yds?|yards?)\b",
                context,
                re.I,
            )
            for context in contexts
        ):
            return "yards"

    return None

def pvp_modified_spell_ids(
    dump: SimcDump,
) -> set[int]:
    """
    Return spells with at least one non-identity exact-build
    SpellEffect PvP coefficient.
    """

    result = set()

    for spell_id, spell in (
        dump.spells.items()
    ):

        for effect in (
            parse_spell_effects(
                spell
            ).values()
        ):

            coefficient = (
                effect.pvp_coefficient
            )

            if (
                coefficient is not None
                and abs(
                    float(coefficient)
                    - 1.0
                ) > 1e-9
            ):
                result.add(
                    int(spell_id)
                )
                break

    return result


def parse_generated_labels(text, expected_build):
    """Read the entire exact-build label relation, including off-class IDs."""
    from collections import defaultdict
    build=re.search(r"wow build level (\d+\.\d+\.\d+\.\d+)",text)
    header=re.search(r"std::array<spelllabel_data_t, (\d+)> __spelllabel_data \{ \{",text)
    if not build or build[1]!=expected_build or not header:
        raise ValueError("Missing exact-build generated spell label table")
    body=text[header.end():].split("} };",1)[0]
    pairs=[(int(sid),int(label)) for sid,label in re.findall(r"\{\s*(\d+),\s*(\d+)\s*\}",body)]
    if len(pairs)!=int(header[1]):
        raise ValueError("Incomplete exact spell label entries")
    # The upstream table itself contains repeated pairs; membership is a set.
    result=defaultdict(set)
    for sid,label in pairs:
        result[label].add(sid)
    return dict(result)
