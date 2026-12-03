from __future__ import annotations

import asyncio
import re
from dataclasses import (
    dataclass,
    asdict,
    field,
)
from typing import Any

from .http import CachedClient
from .sources import wowhead, simc, blizzard_hotfixes
from . import tooltip_renderer
from . import ranks


# ============================================================
# Application-level models
# ============================================================

@dataclass
class TalentRecord:
    """
    One selectable talent entry exposed to the application.

    This is deliberately UI-oriented.

    Raw source/effect complexity stays underneath it.
    """

    talent_name: str

    spell_id: int
    node_id: int | None
    entry_id: int | None
    definition_id: int | None

    tree_type: str | None
    hero_tree: str | None

    # Keep the entire normalized Raidbots row so future UI
    # work cannot lose coordinates/topology metadata.
    tree_data: dict[str, Any]

    # --------------------------------------------------------
    # Player-facing tooltip
    # --------------------------------------------------------

    pve_tooltip: str
    pvp_tooltip: str

    tooltip_changed: bool

    render_status: str

    # Text substitutions actually made.
    changes: list[dict]

    # Conservative renderer diagnostics.
    diagnostics: list[dict]

    # --------------------------------------------------------
    # PvP mechanics
    #
    # A talent may have PvP mechanics even when its own
    # player-facing tooltip does not change.
    #
    # Example:
    #   Master the Darkness -> Void Shield output
    # --------------------------------------------------------

    has_pvp_mechanics: bool

    mechanics: list[dict]

    # Count of rows which were permitted to influence the
    # main parent tooltip.
    render_effect_count: int
    rank_tooltips: list[dict]
    player_description_status: str = 'AVAILABLE'


@dataclass
class SpecCatalog:
    class_name: str
    spec_name: str

    tree_build: str | None
    simc_build: str | None
    drustvar_builds: list[str]

    talents: list[TalentRecord]

    # Player-facing class/spec abilities that are not selectable talent
    # nodes, but still carry verified PvP differences (official hotfixes,
    # spell coefficients, etc.). Kept separate so the Talent Tree remains
    # a literal tree while comparison/mechanics views can be complete.
    abilities: list[TalentRecord]

    fetch_errors: list[dict]
    # Current Raidbots sibling specialization names, used to scope official
    # notes without keeping a separate class/spec registry in the parser.
    class_spec_names: list[str] = field(default_factory=list)

    def to_dict(self):
        return {
            "class_name":
                self.class_name,

            "spec_name":
                self.spec_name,

            "tree_build":
                self.tree_build,

            "simc_build":
                self.simc_build,

            "drustvar_builds":
                self.drustvar_builds,

            "talents": [
                asdict(talent)
                for talent in self.talents
            ],

            "abilities": [
                asdict(ability)
                for ability in self.abilities
            ],

            "fetch_errors":
                self.fetch_errors,
        }


# ============================================================
# Helpers
# ============================================================

BLOCKING_RENDER_STATUSES = {
    "NO_RENDERABLE_VALUE",
    "AMBIGUOUS_TEXT_MATCH",
    "CONFLICTING_TRANSFORMS",
}



def _icon_metadata(talent, page):
    """Prefer the spell page's asset name, retaining every source alternative."""
    canonical = page.icon if page and page.icon else ""
    candidates = list(dict.fromkeys(icon for icon in (
        canonical, *(talent.get("icon_candidates") or ()), talent.get("icon")
    ) if isinstance(icon, str) and icon))
    return dict(icon=canonical or talent.get("icon") or "", icon_candidates=candidates) if candidates else {}

def _mechanic_row(
    row: dict,
) -> dict:
    """
    Compact public/audit representation.

    Enough for:
      - PvE vs PvP table
      - Compendium
      - provenance drawer

    without leaking the entire internal pipeline row.
    """

    return {
        "display_formulas": row.get("display_formulas", []),
        "conditional_display_formulas": row.get("conditional_display_formulas", []),
        "scaled_base_value": row.get("scaled_base_value"),
        "scaled_final_pvp_value": row.get("scaled_final_pvp_value"),
        "baseline_effective_factor": row.get("baseline_effective_factor"),
        "baseline_modifiers": row.get("baseline_modifiers", []),
        "unmodified_base_value": row.get("unmodified_base_value"),
        "coefficient_based": row.get("coefficient_based"),
        "simc_sp_coefficient": row.get("simc_sp_coefficient"),
        "simc_ap_coefficient": row.get("simc_ap_coefficient"),
        "effect_origin":
            row.get(
                "effect_origin"
            ),

        "dependency_kind":
            row.get(
                "dependency_kind"
            ),

        "talent_spell_id":
            row.get(
                "talent_spell_id"
            ),

        "source_spell_id":
            row.get(
                "source_spell_id"
            ),

        "effect_index":
            row.get(
                "effect_index"
            ),

        "effect_text":
            row.get(
                "effect_text"
            ),

        "base_value":
            row.get(
                "base_value"
            ),

        "spell_pvp_multiplier":
            row.get(
                "spell_pvp_multiplier"
            ),

        "amount_kind":
            row.get(
                "amount_kind"
            ),

        "aura_factor":
            row.get(
                "aura_factor"
            ),

        "final_pvp_multiplier":
            row.get(
                "final_pvp_multiplier"
            ),

        "final_pvp_value":
            row.get(
                "final_pvp_value"
            ),

        "is_final_pvp_modified":
            row.get(
                "is_final_pvp_modified",
                False,
            ),

        "dependency_path":
            list(
                row.get(
                    "dependency_path"
                )
                or []
            ),

        "dependency_relations":
            list(
                row.get(
                    "dependency_relations"
                )
                or []
            ),

        "aura_rules":
            row.get(
                "aura_rules",
                [],
            ),

        "sources":
            list(
                row.get(
                    "sources"
                )
                or []
            ),

        "source_notes": list(row.get("source_notes") or []),

        "confidence":
            row.get(
                "confidence"
            ),
    }


def _render_status(
    *,
    tooltip: str,
    render_result: dict,
) -> str:

    if not tooltip.strip():

        return (
            "MISSING_TOOLTIP"
        )


    statuses = {
        item.get(
            "status"
        )
        for item
        in render_result[
            "diagnostics"
        ]
    }


    if (
        statuses
        & BLOCKING_RENDER_STATUSES
    ):

        return (
            "REVIEW_REQUIRED"
        )


    if render_result[
        "changed"
    ]:

        return "CHANGED"


    return "UNCHANGED"


# ============================================================
# Non-tree abilities referenced by official PvP hotfixes
# ============================================================

async def attach_official_hotfix_abilities(
    audit,
    spec_catalog: SpecCatalog,
    hotfixes,
    *,
    concurrency: int = 6,
) -> dict:
    """Resolve player-facing PvP hotfix targets outside the talent tree.

    Blizzard often tunes baseline class/spec abilities directly. Those spells
    are absent from Raidbots' talent-node catalog, so treating a missing
    talent-name match as "irrelevant" silently drops real PvP changes.

    Resolution is deliberately data-driven:
      1. keep only in-scope *absolute* PvP hotfixes not already represented
         by a selectable talent;
      2. resolve the exact hotfix name against the same exact-build,
         specialization-scoped SimC spell dump used by the mechanics pipeline;
      3. require exactly one player-facing spell candidate with a usable
         Wowhead/SimC tooltip;
      4. expose it as a non-tree record, then let the normal official-hotfix
         overlay code apply the PvE -> PvP change.

    If the exact-build class/spec dump has *no* spell with that name, the
    directive is classified as external rather than fatal. This covers things
    such as dedicated PvP talents, which Blizzard includes in the same hotfix
    section but SimC intentionally does not expose in the ordinary class/spec
    spell dump. By contrast, once an exact-build candidate exists we still fail
    closed on ambiguity or missing player-facing text.

    There are no spell-name or spell-id exceptions here.
    """

    existing_names = {
        blizzard_hotfixes._normalize_name(
            talent.talent_name
        )
        for talent in [*spec_catalog.talents, *spec_catalog.abilities]
    }
    existing_spell_ids = {
        int(talent.spell_id)
        for talent in [*spec_catalog.talents, *spec_catalog.abilities]
    }

    pending = [
        hotfix
        for hotfix in hotfixes
        if (
            hotfix.mode == "absolute"
            and not str(
                hotfix.talent_name
            ).startswith("__")
            and blizzard_hotfixes
                ._hotfix_applies_to_catalog(
                    hotfix,
                    spec_catalog,
                )
            and blizzard_hotfixes
                ._normalize_name(
                    hotfix.talent_name
                )
                not in existing_names
        )
    ]

    if not pending:
        return {
            "resolved": [],
            "unresolved": [],
            "external": [],
        }

    dump = getattr(
        audit,
        "simc_dump",
        None,
    )
    if dump is None:
        return {
            "resolved": [],
            "unresolved": [
                {
                    "talent_name":
                        hotfix.talent_name,
                    "text":
                        hotfix.text,
                    "reason":
                        "EXACT_BUILD_SPELL_DUMP_UNAVAILABLE",
                }
                for hotfix in pending
            ],
            "external": [],
        }

    by_name = {}
    for spell in dump.spells.values():
        normalized = (
            blizzard_hotfixes
            ._normalize_name(
                spell.name
            )
        )
        by_name.setdefault(
            normalized,
            [],
        ).append(spell)

    candidate_ids = sorted({
        int(spell.spell_id)
        for hotfix in pending
        for spell in by_name.get(
            blizzard_hotfixes
            ._normalize_name(
                hotfix.talent_name
            ),
            [],
        )
        if int(spell.spell_id)
        not in existing_spell_ids
    })

    client = CachedClient(
        concurrency=concurrency
    )

    async def fetch_page(
        spell_id: int,
    ):
        try:
            page = await wowhead.fetch_spell_page(
                client,
                spell_id,
            )
            return spell_id, page, None
        except Exception as exc:
            return (
                spell_id,
                None,
                f"{type(exc).__name__}: {exc}",
            )

    try:
        fetched = await asyncio.gather(*[
            fetch_page(spell_id)
            for spell_id in candidate_ids
        ])
    finally:
        await client.aclose()

    pages = {
        spell_id: page
        for spell_id, page, error in fetched
        if page is not None
    }
    fetch_errors = {
        spell_id: error
        for spell_id, page, error in fetched
        if error is not None
    }

    resolved = []
    unresolved = []
    external = []

    for hotfix in pending:
        normalized = (
            blizzard_hotfixes
            ._normalize_name(
                hotfix.talent_name
            )
        )
        spells = [
            spell
            for spell in by_name.get(
                normalized,
                [],
            )
            if int(spell.spell_id)
            not in existing_spell_ids
        ]

        usable = []

        for spell in spells:
            spell_id = int(
                spell.spell_id
            )
            page = pages.get(
                spell_id
            )

            tooltip = ""
            icon = ""

            if page is not None:
                if (
                    blizzard_hotfixes
                    ._normalize_name(
                        page.spell_name
                    )
                    == normalized
                ):
                    tooltip = (
                        wowhead
                        .tooltip_for_specialization(
                            page,
                            audit.metadata.get(
                                "specAuraSpellIds",
                                [],
                            ),
                            simc_dump=audit.simc_dump,
                        )
                    )
                    tooltip = (
                        tooltip_renderer
                        .tooltip_for_spec(
                            tooltip,
                            audit.spec_name,
                            audit.metadata.get(
                                "classSpecNames",
                            ),
                        )
                    )
                    icon = page.icon or ""

            if not str(
                tooltip
            ).strip():
                fallback = (
                    simc.simple_player_description(
                        dump,
                        spell_id,
                        class_name=
                            audit.class_name,
                        spec_name=
                            audit.spec_name,
                        spec_names=
                            audit.metadata.get(
                                "classSpecNames",
                                [audit.spec_name],
                            ),
                    )
                )
                if fallback:
                    tooltip = (
                        fallback.get(
                            "text",
                            "",
                        )
                    )

            if str(
                tooltip
            ).strip():
                usable.append(
                    (
                        spell,
                        str(tooltip).strip(),
                        icon,
                    )
                )

        if not spells:
            # Not every bullet under Blizzard's PvP section is a normal
            # class/spec spell. Dedicated PvP talents are a common example.
            # They are outside the exact-build spell dump used by this
            # calculator, so absence here is not evidence that a base ability
            # was missed. Keep the directive for diagnostics, but do not block
            # unrelated verified abilities (such as Wing Clip) from publishing.
            external.append(
                {
                    "talent_name":
                        hotfix.talent_name,
                    "text":
                        hotfix.text,
                    "reason":
                        "NOT_IN_EXACT_BUILD_CLASS_SPEC_DUMP",
                }
            )
            continue

        if len(usable) != 1:
            unresolved.append(
                {
                    "talent_name":
                        hotfix.talent_name,
                    "text":
                        hotfix.text,
                    "reason": (
                        "BASE_ABILITY_AMBIGUOUS"
                        if len(usable) > 1
                        else
                        "BASE_ABILITY_TOOLTIP_UNAVAILABLE"
                    ),
                    "candidate_spell_ids": [
                        int(spell.spell_id)
                        for spell in spells
                    ],
                    "fetch_errors": {
                        str(spell.spell_id):
                            fetch_errors.get(
                                int(spell.spell_id)
                            )
                        for spell in spells
                        if int(spell.spell_id)
                        in fetch_errors
                    },
                }
            )
            continue

        spell, tooltip, icon = usable[0]
        spell_id = int(
            spell.spell_id
        )

        record = TalentRecord(
            talent_name=
                hotfix.talent_name,
            spell_id=
                spell_id,
            node_id=None,
            entry_id=None,
            definition_id=None,
            tree_type=
                "ability",
            hero_tree=None,
            tree_data={
                "source":
                    "simc_exact_build",
                "wow_build":
                    audit.tree_build,
                "entry_type":
                    "ability",
                "talent_name":
                    hotfix.talent_name,
                "spell_id":
                    spell_id,
                "icon":
                    icon,
                "icon_candidates": (
                    [icon]
                    if icon
                    else []
                ),
            },
            pve_tooltip=
                tooltip,
            pvp_tooltip=
                tooltip,
            tooltip_changed=False,
            render_status=
                "UNCHANGED",
            changes=[],
            diagnostics=[
                {
                    "status":
                        "NON_TREE_ABILITY_RESOLVED",
                    "source":
                        "simc_exact_build",
                    "source_spell_id":
                        spell_id,
                    "source_build":
                        dump.build,
                    "hotfix_text":
                        hotfix.text,
                }
            ],
            has_pvp_mechanics=False,
            mechanics=[],
            render_effect_count=0,
            rank_tooltips=[],
        )

        spec_catalog.abilities.append(
            record
        )
        existing_names.add(
            normalized
        )
        existing_spell_ids.add(
            spell_id
        )
        resolved.append(
            {
                "talent_name":
                    hotfix.talent_name,
                "spell_id":
                    spell_id,
                "source":
                    "simc_exact_build",
            }
        )

    return {
        "resolved": resolved,
        "unresolved": unresolved,
        "external": external,
    }



def unrepresented_nonabsolute_base_hotfixes(audit, spec_catalog, hotfixes) -> list[dict]:
    """Detect scoped official changes omitted solely because no PvP effect was discovered.

    Class/spec spellbook membership (not a name in an unscoped class dump)
    establishes that an ability is available. Relative and property notes
    cannot safely be overlaid onto an arbitrary *current* tooltip: its
    old-to-new baseline may already contain the hotfix. Fail closed instead
    of publishing an apparently verified but incomplete comparison.
    """
    dump = getattr(audit, "simc_dump", None)
    inventory = getattr(audit, "spellbook_inventory", None) or {}
    if dump is None or not inventory:
        raise ValueError("Exact-build baseline spellbook inventory is required")

    baseline_ids = {int(sid) for sid in inventory.get("baseline_spell_ids", ())}
    by_name = {}
    for spell_id in baseline_ids:
        spell = dump.spells.get(spell_id)
        if spell is not None:
            key = blizzard_hotfixes._normalize_name(spell.name)
            by_name.setdefault(key, set()).add(spell_id)

    represented_names = {
        blizzard_hotfixes._normalize_name(row.talent_name)
        for row in [*spec_catalog.talents, *spec_catalog.abilities]
    }
    missing = []
    for hotfix in hotfixes:
        mode = str(hotfix.mode)
        if not (mode.startswith(("relative_", "remove_relative_", "property_"))
                and not str(hotfix.talent_name).startswith("__")
                and blizzard_hotfixes._hotfix_applies_to_catalog(hotfix, spec_catalog)):
            continue
        names = (blizzard_hotfixes._relative_name_candidates(hotfix.talent_name)
                 if mode.startswith(("relative_", "remove_relative_"))
                 else (blizzard_hotfixes._normalize_name(hotfix.talent_name),))
        normalized = {blizzard_hotfixes._normalize_name(name) for name in names}
        matched_ids = sorted(set().union(*(by_name.get(name, set()) for name in normalized)))
        if matched_ids and not normalized.intersection(represented_names):
            missing.append(dict(
                talent_name=hotfix.talent_name,
                mode=mode,
                text=hotfix.text,
                spell_ids=matched_ids,
                reason="UNREPRESENTED_SCOPED_BASE_HOTFIX",
            ))
    return missing


# ============================================================
# Builder
# ============================================================

def _restore_embedded_spec_description(tooltip, *, dump, embedded_ids, pages, spec_name, spec_names):
    """Repair an owned child description when the provider chose another spec."""
    if not spec_names or spec_name not in spec_names:
        return None
    labels = "|".join(re.escape(name) for name in spec_names)
    for child_id in sorted(embedded_ids):
        child = dump.spells[child_id]
        heading = re.compile(r"^[ \t]*" + re.escape(child.name) + r":[ \t]*\n(\[)\s*(" + labels + r")\s*:", re.M)
        matches = list(heading.finditer(tooltip))
        if len(matches) != 1:
            continue
        match = matches[0]
        foreign = match[2]
        if foreign == spec_name:
            continue
        end = simc._matching_bracket_end(tooltip, match.start(1))
        if end is None:
            continue
        # Both the provider's wrong branch and its proposed replacement must
        # come from the owned child page. Check the latter against the first
        # paragraph of the exact client description scoped to this spec.
        page = pages.get(child_id)
        foreign_text = tooltip[match.end():end].strip().rstrip('.')
        if page is None or page.spell_id != child_id:
            raise ValueError(f"Missing scoped tooltip for embedded spell {child_id}")
        segments = tooltip_renderer.parse_tooltip_segments(page.player_tooltip, spec_names)
        if not any(seg.specs and foreign in seg.specs and seg.text.rstrip('.') == foreign_text for seg in segments):
            continue  # The brackets could be a conditional alternative in the parent.
        exact = simc.player_description_lines(child)
        template = re.sub(r"\|c[0-9A-Fa-f]{8}|\|r", "", exact[0]) if exact else ""
        tokens = re.compile(r"\$\{[^{}]+\}|\$\d*[A-Za-z]+\d*")
        parts = tokens.split(" ".join(template.split()).rstrip('.'))
        pattern = r"[^\n]+?".join(re.escape(part) for part in parts)
        owned = {seg.text for seg in segments if seg.specs and spec_name in seg.specs
                 and len(parts) > 1 and re.fullmatch(pattern, seg.text.rstrip('.'))}
        if len(owned) != 1:
            raise ValueError(f"Cannot verify the {spec_name} description for embedded spell {child_id}")
        text = tooltip[:match.start(1)] + owned.pop() + tooltip[end + 1:]
        return dict(text=text, status="EXACT_CLIENT_EMBEDDED_SPECIALIZATION", source="simc_and_wowhead",
                    build=dump.build, source_spell_id=child_id, source_url=page.url)
    return None


async def build_spec_catalog(
    audit,
    *,
    concurrency: int = 6,
) -> SpecCatalog:
    all_records = [*audit.talents, *getattr(audit, 'abilities', [])]

    # --------------------------------------------------------
    # Fetch ONE player-facing page per unique talent spell.
    # --------------------------------------------------------

    spell_ids = sorted(
        {
            int(
                row["spell_id"]
            )
            for row in all_records
            if row.get(
                "spell_id"
            ) is not None
        }
    )


    spell_ids = sorted(set(spell_ids) | {
        int(row["visible_spell_id"]) for row in audit.talents if row.get("visible_spell_id")
    })
    dump = getattr(audit, "simc_dump", None)
    embedded_by_spell = {sid: simc.named_embedded_descriptions(dump, sid) for sid in spell_ids} if dump else {}
    spell_ids = sorted(set(spell_ids).union(*embedded_by_spell.values()))
    client = CachedClient(
        concurrency=concurrency
    )


    async def fetch_one(
        spell_id: int,
    ):

        try:

            page = (
                await wowhead
                .fetch_spell_page(
                    client,
                    spell_id,
                )
            )

            return (
                spell_id,
                page,
                None,
            )

        except Exception as exc:

            return (
                spell_id,
                None,
                (
                    f"{type(exc).__name__}: "
                    f"{exc}"
                ),
            )


    try:

        fetched = await asyncio.gather(
            *[
                fetch_one(
                    spell_id
                )
                for spell_id
                in spell_ids
            ]
        )

    finally:

        await client.aclose()


    pages = {}

    fetch_errors = []


    for (
        spell_id,
        page,
        error,
    ) in fetched:

        if page is not None:

            pages[
                spell_id
            ] = page


        if error is not None:

            fetch_errors.append(
                {
                    "source":
                        "wowhead_page",

                    "spell_id":
                        spell_id,

                    "error":
                        error,
                }
            )


    # --------------------------------------------------------
    # Index complete mechanics by PARENT talent.
    # --------------------------------------------------------

    mechanics_by_talent = {}


    for row in (
        audit
        .final_modified_effect_rows
    ):

        parent_id = int(
            row.get(
                "talent_spell_id",
                row["spell_id"],
            )
        )

        mechanics_by_talent.setdefault(
            parent_id,
            [],
        ).append(row)


    # --------------------------------------------------------
    # Context rows include unchanged sibling effects. They never
    # create transformations themselves, but can disambiguate which
    # repeated visible number belongs to a modified effect.
    # --------------------------------------------------------

    context_by_talent = {}

    for row in audit.all_effect_rows:

        origin = row.get(
            "effect_origin",
            "DIRECT",
        )

        dependency_kind = row.get(
            "dependency_kind"
        )

        if (
            origin != "DIRECT"
            and dependency_kind
            != "REFERENCED"
        ):
            continue

        parent_id = int(
            row.get(
                "talent_spell_id",
                row["spell_id"],
            )
        )

        context_by_talent.setdefault(
            parent_id,
            [],
        ).append(row)


    # --------------------------------------------------------
    # Index only rows permitted to alter the MAIN tooltip.
    # --------------------------------------------------------

    render_by_talent = {}


    for row in (
        audit
        .render_effect_rows
    ):

        parent_id = int(
            row.get(
                "talent_spell_id",
                row["spell_id"],
            )
        )

        render_by_talent.setdefault(
            parent_id,
            [],
        ).append(row)


    # --------------------------------------------------------
    # One application record per selectable entry.
    # --------------------------------------------------------

    records = []


    for talent in all_records:

        raw_spell_id = (
            talent.get(
                "spell_id"
            )
        )

        if raw_spell_id is None:
            continue


        spell_id = int(
            raw_spell_id
        )


        page = pages.get(
            spell_id
        )


        pve_tooltip = (
            wowhead.tooltip_for_specialization(page, audit.metadata.get("specAuraSpellIds", []), simc_dump=audit.simc_dump)
            if page is not None
            else ""
        )

        fallback_note = None
        display_override = False
        visible_id = talent.get("visible_spell_id")
        if visible_id and not tooltip_renderer.tooltip_for_spec(pve_tooltip, audit.spec_name, audit.metadata.get("classSpecNames")).strip():
            visible_page = pages.get(int(visible_id))
            if visible_page is not None:
                page = visible_page
                pve_tooltip = wowhead.tooltip_for_specialization(page, audit.metadata.get("specAuraSpellIds", []), simc_dump=audit.simc_dump)
                display_override = True
                fallback_note = {"status": "EXPLICIT_DISPLAY_OVERRIDE", "source_spell_id": visible_id, "source": "raidbots_visible_spell_id"}
        fallback = audit.simc_tooltip_fallbacks.get(spell_id)
        prefer_coefficients = (talent.get('tree_type') == 'ability' and fallback
                               and fallback.get('coefficient_values')
                               and not re.search(r'%\s*(?:of\s+)?(?:Spell Power|Attack Power|SP\b|AP\b)', pve_tooltip, re.I))
        if (prefer_coefficients or not tooltip_renderer.tooltip_for_spec(pve_tooltip, audit.spec_name, audit.metadata.get("classSpecNames")).strip()):
            if fallback:
                pve_tooltip = fallback["text"]
                fallback_note = {"status": "EXACT_BUILD_DESCRIPTION", **fallback}


        if audit.simc_dump is not None:
            embedded = _restore_embedded_spec_description(
                pve_tooltip, dump=dump, embedded_ids=embedded_by_spell.get(page.spell_id if page else spell_id, ()),
                pages=pages, spec_name=audit.spec_name, spec_names=audit.metadata.get("classSpecNames"))
            if embedded:
                pve_tooltip = embedded["text"]
                fallback_note = {key: value for key, value in embedded.items() if key != "text"}
            from .baseline_tooltips import restore_statless_zero
            selected_text = tooltip_renderer.tooltip_for_spec(
                pve_tooltip, audit.spec_name, audit.metadata.get("classSpecNames"))
            restored = restore_statless_zero(selected_text, audit.simc_dump, spell_id)
            if restored is not None:
                pve_tooltip = restored["text"]
                fallback_note = {"status": "EXACT_CLIENT_STATELESS_AMOUNT", **restored}

        from .passive_modifiers import normalize_text
        projections = audit.baseline_projections.get(spell_id, [])
        pve_tooltip, baseline_normalizations = normalize_text(pve_tooltip, projections)

        render_rows = (
            render_by_talent.get(
                spell_id,
                [],
            )
        )


        context_rows = context_by_talent.get(spell_id, [])
        if display_override:
            override_rows = [row for row in audit.all_effect_rows
                             if row.get("talent_spell_id") == spell_id
                             and row.get("dependency_kind") == "DISPLAY_OVERRIDE"
                             and row.get("dependency_effect_referenced")]
            render_rows = [*render_rows, *override_rows]
            context_rows = [*context_rows, *override_rows]

        rendered = (
            tooltip_renderer
            .render_pvp_tooltip(
                tooltip=
                    pve_tooltip,

                spec_name=
                    audit.spec_name,

                effect_rows=
                    render_rows,

                spec_names=
                    audit.metadata.get(
                        "classSpecNames"
                    ),

                context_rows=context_rows,
            )
        )

        rendered['pvp_tooltip'], baseline_changes = normalize_text(rendered['pvp_tooltip'], projections, pvp=True)
        if baseline_normalizations:
            rendered['diagnostics'].append(dict(status='EXACT_BASELINE_PASSIVE_NORMALIZATION', changes=baseline_normalizations))
        if baseline_changes:
            for change in baseline_changes:
                original = rendered['pve_tooltip']
                if original.count(change['old_token']) != 1:
                    raise ValueError('Passive change has no unique original tooltip span')
                change['start'] = original.index(change['old_token'])
                change['end'] = change['start'] + len(change['old_token'])
            rendered['replacements'].extend(baseline_changes)
            rendered['changed'] = rendered['pve_tooltip'] != rendered['pvp_tooltip']

        if fallback_note:
            rendered["diagnostics"].append(fallback_note)

        if talent.get('tree_type') == 'ability':
            from .baseline_tooltips import render_conditional_percent
            conditional = [formula for row in render_rows for formula in row.get('conditional_display_formulas', [])]
            rendered['pvp_tooltip'], changes = render_conditional_percent(rendered['pvp_tooltip'], conditional,
                                                                         original=rendered['pve_tooltip'])
            if changes:
                rendered['replacements'].extend(changes)
                rendered['changed'] = True
                rendered['diagnostics'].append(dict(status='EXACT_CLIENT_CONDITIONAL_VALUES',source='simc_exact_build'))

        rank_tooltips = []
        rank_source = getattr(audit, "rank_sources", {}).get(int(talent.get("entry_id") or 0))
        if rank_source:
            for rank in range(1, rank_source["rank_count"] + 1):
                rank_text, rank_diagnostics = ranks.render_rank(
                    pve_tooltip, rank_source, rank, spec_name=audit.spec_name,
                    spec_names=audit.metadata.get("classSpecNames"),
                )
                rank_rendered = tooltip_renderer.render_pvp_tooltip(
                    tooltip=rank_text, spec_name=audit.spec_name,
                    spec_names=audit.metadata.get("classSpecNames"),
                    effect_rows=ranks.rows_at_rank(render_rows, rank_source["rules"], rank, spell_id),
                    context_rows=ranks.rows_at_rank(context_rows, rank_source["rules"], rank, spell_id),
                )
                if rank_diagnostics:
                    raise ValueError(f"Unresolved rank description: {spell_id}, rank {rank}: {rank_diagnostics}")
                status = _render_status(tooltip=rank_text, render_result=rank_rendered)
                if status in {"REVIEW_REQUIRED", "MISSING_TOOLTIP"}:
                    raise ValueError(f"Unresolved rank PvP values: {spell_id}, rank {rank}: {rank_rendered['diagnostics']}")
                rank_tooltips.append({"rank": rank, "pve_tooltip": rank_rendered["pve_tooltip"],
                                      "pvp_tooltip": rank_rendered["pvp_tooltip"],
                                      "tooltip_changed": rank_rendered["changed"],
                                      "changes": rank_rendered["replacements"],
                                      "source": "simc_exact_build_trait_rank", "build": rank_source["build"]})
                rendered = rank_rendered


        mechanic_rows = (
            mechanics_by_talent.get(
                spell_id,
                [],
            )
        )


        exact_spell = getattr(audit, 'simc_dump', None)
        exact_spell = exact_spell.spells.get(spell_id) if exact_spell else None
        mechanics_only = (talent.get('tree_type') == 'ability'
            and not rendered['pve_tooltip'].strip()
            and exact_spell is not None and not simc._player_text_sections(exact_spell.raw)
            and bool(mechanic_rows)
            and all('simc' in row.get('sources', []) or 'simc_generated' in row.get('sources', [])
                    for row in mechanic_rows))
        if mechanics_only:
            rendered['diagnostics'].append(dict(status='SOURCE_HAS_NO_PLAYER_DESCRIPTION',
                source='simc_exact_build', build=audit.tree_build, spell_id=spell_id))

        records.append(
            TalentRecord(
                talent_name=str(
                    talent.get(
                        "talent_name",
                        (
                            page.spell_name
                            if page
                            else
                            f"Spell {spell_id}"
                        ),
                    )
                ),

                spell_id=
                    spell_id,

                rank_tooltips=rank_tooltips,
                player_description_status='UNAVAILABLE_IN_EXACT_SOURCE' if mechanics_only else 'AVAILABLE',

                node_id=
                    talent.get(
                        "node_id"
                    ),

                entry_id=
                    talent.get(
                        "entry_id"
                    ),

                definition_id=
                    talent.get(
                        "definition_id"
                    ),

                tree_type=
                    talent.get(
                        "tree_type"
                    ),

                hero_tree=
                    talent.get(
                        "hero_tree"
                    ),

                tree_data=
                    {
                        **talent,
                        **_icon_metadata(talent, page),
                    },

                pve_tooltip=
                    rendered[
                        "pve_tooltip"
                    ],

                pvp_tooltip=
                    rendered[
                        "pvp_tooltip"
                    ],

                tooltip_changed=
                    rendered[
                        "changed"
                    ],

                render_status=
                    "MECHANICS_ONLY" if mechanics_only else _render_status(
                        tooltip=
                            rendered["pve_tooltip"],

                        render_result=
                            rendered,
                    ),

                changes=[
                    dict(item)
                    for item
                    in rendered[
                        "replacements"
                    ]
                ],

                diagnostics=[
                    dict(item)
                    for item
                    in rendered[
                        "diagnostics"
                    ]
                ],

                has_pvp_mechanics=
                    bool(
                        mechanic_rows
                    ),

                mechanics=[
                    _mechanic_row(row)
                    for row
                    in mechanic_rows
                ],

                render_effect_count=
                    len(
                        render_rows
                    ),
            )
        )


    return SpecCatalog(
        class_name=
            audit.class_name,

        spec_name=
            audit.spec_name,

        tree_build=
            audit.tree_build,

        simc_build=
            audit.simc_build,

        drustvar_builds=
            list(
                audit.drustvar_builds
            ),

        talents=
            [record for record in records if record.tree_type != 'ability'],

        abilities=
            [record for record in records if record.tree_type == 'ability'],

        fetch_errors=
            fetch_errors,

        class_spec_names=
            list(audit.metadata.get("classSpecNames") or []),
    )
