window.WOW_PVP_DATA = {
  "class_name": "Hunter",
  "spec_name": "Marksmanship",
  "tree_build": "12.1.7.71319",
  "simc_build": "12.1.7.71319",
  "drustvar_builds": [
    "12.1.5.70783"
  ],
  "talents": [
    {
      "talent_name": "Rejuvenating Wind",
      "spell_id": 385539,
      "node_id": 102381,
      "entry_id": 126444,
      "definition_id": 131270,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102381,
        "node_name": "Rejuvenating Wind",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          102401
        ],
        "entry_id": 126444,
        "entry_max_ranks": 1,
        "definition_id": 131270,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Rejuvenating Wind",
        "spell_id": 385539,
        "visible_spell_id": null,
        "icon": "ability_druid_galewinds",
        "icon_candidates": [
          "ability_druid_galewinds"
        ]
      },
      "pve_tooltip": "Exhilaration now also heals you for an additional 12.0% of your maximum health over 8 sec.",
      "pvp_tooltip": "Exhilaration now also heals you for an additional 12.0% of your maximum health over 8 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Survival of the Fittest",
      "spell_id": 264735,
      "node_id": 102422,
      "entry_id": 126488,
      "definition_id": 131314,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102422,
        "node_name": "Survival of the Fittest",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          102406
        ],
        "entry_id": 126488,
        "entry_max_ranks": 1,
        "definition_id": 131314,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Survival of the Fittest",
        "spell_id": 264735,
        "visible_spell_id": null,
        "icon": "spell_nature_spiritarmor",
        "icon_candidates": [
          "spell_nature_spiritarmor"
        ]
      },
      "pve_tooltip": "Unlimited range\nInstant\n1.5 min cooldown\n1 Charge\nReduces all damage you and your pet take by 30% for 6 sec.",
      "pvp_tooltip": "Unlimited range\nInstant\n1.5 min cooldown\n1 Charge\nReduces all damage you and your pet take by 25% for 6 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 94,
          "end": 96,
          "old_token": "30",
          "new_token": "25",
          "kind": "percent_value",
          "effect_indexes": [
            1,
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1,
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "30",
          "new": "25"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 264735,
          "source_spell_id": 264735,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% (87)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc"
          ],
          "source_notes": [],
          "confidence": "medium"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 264735,
          "source_spell_id": 264735,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% (87) | Attributes: Don't Fail Spell On Targeting Failure (20)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc"
          ],
          "source_notes": [],
          "confidence": "medium"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Posthaste",
      "spell_id": 109215,
      "node_id": 102411,
      "entry_id": 126475,
      "definition_id": 131301,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102411,
        "node_name": "Posthaste",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          102423
        ],
        "entry_id": 126475,
        "entry_max_ranks": 1,
        "definition_id": 131301,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Posthaste",
        "spell_id": 109215,
        "visible_spell_id": null,
        "icon": "ability_hunter_posthaste",
        "icon_candidates": [
          "ability_hunter_posthaste"
        ]
      },
      "pve_tooltip": "Disengage also frees you from all movement impairing effects and increases your movement speed by 50% for 4 sec.",
      "pvp_tooltip": "Disengage also frees you from all movement impairing effects and increases your movement speed by 50% for 4 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Natural Mending",
      "spell_id": 270581,
      "node_id": 102401,
      "entry_id": 126465,
      "definition_id": 131291,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102401,
        "node_name": "Natural Mending",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 2100,
        "max_ranks": 2,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102381
        ],
        "next": [
          102383,
          110157
        ],
        "entry_id": 126465,
        "entry_max_ranks": 2,
        "definition_id": 131291,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Natural Mending",
        "spell_id": 270581,
        "visible_spell_id": null,
        "icon": "ability_hunter_onewithnature",
        "icon_candidates": [
          "ability_hunter_onewithnature"
        ]
      },
      "pve_tooltip": "Exhilaration's cooldown is reduced by 60 sec.",
      "pvp_tooltip": "Exhilaration's cooldown is reduced by 60 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Exhilaration's cooldown is reduced by 30 sec.",
          "pvp_tooltip": "Exhilaration's cooldown is reduced by 30 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Exhilaration's cooldown is reduced by 60 sec.",
          "pvp_tooltip": "Exhilaration's cooldown is reduced by 60 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Padded Armor",
      "spell_id": 459450,
      "node_id": 102406,
      "entry_id": 126470,
      "definition_id": 131296,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102406,
        "node_name": "Padded Armor",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102422
        ],
        "next": [
          110157,
          109485
        ],
        "entry_id": 126470,
        "entry_max_ranks": 1,
        "definition_id": 131296,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Padded Armor",
        "spell_id": 459450,
        "visible_spell_id": null,
        "icon": "ability_rogue_plunderarmor",
        "icon_candidates": [
          "ability_rogue_plunderarmor"
        ]
      },
      "pve_tooltip": "Survival of the Fittest gains an additional charge.",
      "pvp_tooltip": "Survival of the Fittest gains an additional charge.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Hunter's Avoidance",
      "spell_id": 384799,
      "node_id": 102423,
      "entry_id": 126489,
      "definition_id": 131315,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102423,
        "node_name": "Hunter's Avoidance",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102411
        ],
        "next": [
          109485,
          102407
        ],
        "entry_id": 126489,
        "entry_max_ranks": 1,
        "definition_id": 131315,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Hunter's Avoidance",
        "spell_id": 384799,
        "visible_spell_id": null,
        "icon": "rogue_burstofspeed",
        "icon_candidates": [
          "rogue_burstofspeed"
        ]
      },
      "pve_tooltip": "Damage taken from area of effect attacks reduced by 5%.",
      "pvp_tooltip": "Damage taken from area of effect attacks reduced by 5%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Wilderness Medicine",
      "spell_id": 343242,
      "node_id": 102383,
      "entry_id": 126446,
      "definition_id": 131272,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102383,
        "node_name": "Wilderness Medicine",
        "node_type": "single",
        "pos_x": 2400,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102401
        ],
        "next": [
          102380
        ],
        "entry_id": 126446,
        "entry_max_ranks": 1,
        "definition_id": 131272,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Wilderness Medicine",
        "spell_id": 343242,
        "visible_spell_id": null,
        "icon": "ability_hunter_mendpet",
        "icon_candidates": [
          "ability_hunter_mendpet"
        ]
      },
      "pve_tooltip": "Mend Pet heals for an additional 25% of your pet's health over its duration, and has a 25% chance to dispel a magic effect each time it heals your pet.",
      "pvp_tooltip": "Mend Pet heals for an additional 25% of your pet's health over its duration, and has a 25% chance to dispel a magic effect each time it heals your pet.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 343242,
          "source_spell_id": 136,
          "effect_index": 1,
          "effect_text": "Apply Aura: Mod Total Health Regen %",
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "amount_kind": "periodic",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            343242,
            136
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "wowhead",
            "drustvar",
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Combat Experience",
      "spell_id": 1268871,
      "node_id": 110157,
      "entry_id": 136677,
      "definition_id": 141449,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110157,
        "node_name": "Combat Experience",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102406,
          102401
        ],
        "next": [
          102380,
          102402
        ],
        "entry_id": 136677,
        "entry_max_ranks": 1,
        "definition_id": 141449,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Combat Experience",
        "spell_id": 1268871,
        "visible_spell_id": null,
        "icon": "ability_hunter_combatexperience",
        "icon_candidates": [
          "ability_hunter_combatexperience"
        ]
      },
      "pve_tooltip": "Your Agility is increased by 3%.",
      "pvp_tooltip": "Your Agility is increased by 3%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Improved Aspect of the Cheetah",
      "spell_id": 1258407,
      "node_id": 109485,
      "entry_id": 135708,
      "definition_id": 140463,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109485,
        "node_name": "Improved Aspect of the Cheetah",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102423,
          102406
        ],
        "next": [
          102402,
          102384
        ],
        "entry_id": 135708,
        "entry_max_ranks": 1,
        "definition_id": 140463,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Aspect of the Cheetah",
        "spell_id": 1258407,
        "visible_spell_id": null,
        "icon": "ability_mount_jungletiger",
        "icon_candidates": [
          "ability_mount_jungletiger"
        ]
      },
      "pve_tooltip": "The cooldown of Aspect of the Cheetah is reduced by 30 sec.",
      "pvp_tooltip": "The cooldown of Aspect of the Cheetah is reduced by 30 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Concussive Shot",
      "spell_id": 5116,
      "node_id": 102407,
      "entry_id": 126471,
      "definition_id": 131297,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102407,
        "node_name": "Concussive Shot",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102423
        ],
        "next": [
          102384
        ],
        "entry_id": 126471,
        "entry_max_ranks": 1,
        "definition_id": 131297,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Concussive Shot",
        "spell_id": 5116,
        "visible_spell_id": null,
        "icon": "spell_frost_stun",
        "icon_candidates": [
          "spell_frost_stun"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n5 sec cooldown\nDazes the target, slowing movement speed by 50% for 6 sec.\nSteady Shot will increase the duration of Concussive Shot on the target by 3.0 sec.",
      "pvp_tooltip": "40 yd range\nInstant\n5 sec cooldown\nDazes the target, slowing movement speed by 30% for 6 sec.\nSteady Shot will increase the duration of Concussive Shot on the target by 3.0 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 79,
          "end": 81,
          "old_token": "50",
          "new_token": "30",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "50",
          "new": "30"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 5116,
          "source_spell_id": 5116,
          "effect_index": 1,
          "effect_text": "Apply Aura: Decrease Run Speed %",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "wowhead",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Precision Strikes",
      "spell_id": 1267003,
      "node_id": 102380,
      "entry_id": 126443,
      "definition_id": 131269,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102380,
        "node_name": "Precision Strikes",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102383,
          110157
        ],
        "next": [
          109489,
          102404
        ],
        "entry_id": 126443,
        "entry_max_ranks": 1,
        "definition_id": 131269,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Precision Strikes",
        "spell_id": 1267003,
        "visible_spell_id": null,
        "icon": "inv12_ability_hunter_rupturingblow",
        "icon_candidates": [
          "inv12_ability_hunter_rupturingblow"
        ]
      },
      "pve_tooltip": "Your auto shot damage is increased by 25%.",
      "pvp_tooltip": "Your auto shot damage is increased by 25%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Counter Shot",
      "spell_id": 147362,
      "node_id": 102402,
      "entry_id": 126466,
      "definition_id": 131292,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102402,
        "node_name": "Counter Shot",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109485,
          110157
        ],
        "next": [
          102404,
          102395,
          109484
        ],
        "entry_id": 126466,
        "entry_max_ranks": 1,
        "definition_id": 131292,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Counter Shot",
        "spell_id": 147362,
        "visible_spell_id": null,
        "icon": "inv_ammo_arrow_03",
        "icon_candidates": [
          "inv_ammo_arrow_03"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n24 sec cooldown\nInterrupts spellcasting, preventing any spell in that school from being cast for 5 sec.",
      "pvp_tooltip": "40 yd range\nInstant\n24 sec cooldown\nInterrupts spellcasting, preventing any spell in that school from being cast for 5 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Serrated Tips",
      "spell_id": 459502,
      "node_id": 102384,
      "entry_id": 126447,
      "definition_id": 131273,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102384,
        "node_name": "Serrated Tips",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 3300,
        "max_ranks": 2,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109485,
          102407
        ],
        "next": [
          109484,
          102419
        ],
        "entry_id": 126447,
        "entry_max_ranks": 2,
        "definition_id": 131273,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Serrated Tips",
        "spell_id": 459502,
        "visible_spell_id": null,
        "icon": "inv_spear_01",
        "icon_candidates": [
          "inv_spear_01"
        ]
      },
      "pve_tooltip": "You gain 4% more critical strike from critical strike sources.",
      "pvp_tooltip": "You gain 4% more critical strike from critical strike sources.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "You gain 2% more critical strike from critical strike sources.",
          "pvp_tooltip": "You gain 2% more critical strike from critical strike sources.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "You gain 4% more critical strike from critical strike sources.",
          "pvp_tooltip": "You gain 4% more critical strike from critical strike sources.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tranquilizing Shot",
      "spell_id": 19801,
      "node_id": 109489,
      "entry_id": 135712,
      "definition_id": 140467,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109489,
        "node_name": "Tranquilizing Shot",
        "node_type": "single",
        "pos_x": 2400,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102380
        ],
        "next": [
          102415,
          102425
        ],
        "entry_id": 135712,
        "entry_max_ranks": 1,
        "definition_id": 140467,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Tranquilizing Shot",
        "spell_id": 19801,
        "visible_spell_id": null,
        "icon": "spell_nature_drowsy",
        "icon_candidates": [
          "spell_nature_drowsy"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n10 sec cooldown\nRemoves 1 Enrage and 1 Magic effect from an enemy target.",
      "pvp_tooltip": "40 yd range\nInstant\n10 sec cooldown\nRemoves 1 Enrage and 1 Magic effect from an enemy target.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Pathfinding",
      "spell_id": 378002,
      "node_id": 102404,
      "entry_id": 126468,
      "definition_id": 131294,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102404,
        "node_name": "Pathfinding",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102402,
          102380
        ],
        "next": [
          102425,
          102396
        ],
        "entry_id": 126468,
        "entry_max_ranks": 1,
        "definition_id": 131294,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Pathfinding",
        "spell_id": 378002,
        "visible_spell_id": null,
        "icon": "ability_hunter_displacement",
        "icon_candidates": [
          "ability_hunter_displacement"
        ]
      },
      "pve_tooltip": "Movement speed increased by 4%.",
      "pvp_tooltip": "Movement speed increased by 4%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Disruptive Rounds",
      "spell_id": 343244,
      "node_id": 102395,
      "entry_id": 126459,
      "definition_id": 131285,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102395,
        "node_name": "Disruptive Rounds",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102402
        ],
        "next": [
          102396,
          102393,
          109487
        ],
        "entry_id": 126459,
        "entry_max_ranks": 1,
        "definition_id": 131285,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Disruptive Rounds",
        "spell_id": 343244,
        "visible_spell_id": null,
        "icon": "hunter_pvp_vipersting",
        "icon_candidates": [
          "hunter_pvp_vipersting"
        ]
      },
      "pve_tooltip": "When Counter Shot interrupts a cast, gain 30 Focus.",
      "pvp_tooltip": "When Counter Shot interrupts a cast, gain 30 Focus.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Improved Feign Death",
      "spell_id": 1258486,
      "node_id": 109484,
      "entry_id": 135706,
      "definition_id": 140461,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109484,
        "node_name": "Improved Feign Death",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 3900,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102384,
          102402
        ],
        "next": [
          109487,
          110156
        ],
        "entry_id": 135706,
        "entry_max_ranks": 2,
        "definition_id": 140461,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Feign Death",
        "spell_id": 1258486,
        "visible_spell_id": null,
        "icon": "ability_rogue_feigndeath",
        "icon_candidates": [
          "ability_rogue_feigndeath"
        ]
      },
      "pve_tooltip": "The cooldown of Feign Death is reduced by 10 sec.",
      "pvp_tooltip": "The cooldown of Feign Death is reduced by 10 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "The cooldown of Feign Death is reduced by 5 sec.",
          "pvp_tooltip": "The cooldown of Feign Death is reduced by 5 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "The cooldown of Feign Death is reduced by 10 sec.",
          "pvp_tooltip": "The cooldown of Feign Death is reduced by 10 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Misdirection",
      "spell_id": 34477,
      "node_id": 102419,
      "entry_id": 126484,
      "definition_id": 131310,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102419,
        "node_name": "Misdirection",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102384
        ],
        "next": [
          110156,
          102412
        ],
        "entry_id": 126484,
        "entry_max_ranks": 1,
        "definition_id": 131310,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Misdirection",
        "spell_id": 34477,
        "visible_spell_id": null,
        "icon": "ability_hunter_misdirection",
        "icon_candidates": [
          "ability_hunter_misdirection"
        ]
      },
      "pve_tooltip": "100 yd range\nInstant\n30 sec cooldown\nMisdirects all threat you cause to the targeted party or raid member, beginning with your next attack within 30 sec and lasting for 8 sec.",
      "pvp_tooltip": "100 yd range\nInstant\n30 sec cooldown\nMisdirects all threat you cause to the targeted party or raid member, beginning with your next attack within 30 sec and lasting for 8 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Kodo Tranquilizer",
      "spell_id": 459983,
      "node_id": 102415,
      "entry_id": 126480,
      "definition_id": 131306,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102415,
        "node_name": "Kodo Tranquilizer / Devilsaur Tranquilizer",
        "node_type": "choice",
        "pos_x": 2400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109489
        ],
        "next": [
          102424
        ],
        "entry_id": 126480,
        "entry_max_ranks": 1,
        "definition_id": 131306,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Kodo Tranquilizer",
        "spell_id": 459983,
        "visible_spell_id": null,
        "icon": "ability_mount_kodo_03",
        "icon_candidates": [
          "ability_mount_kodo_03"
        ]
      },
      "pve_tooltip": "Tranquilizing Shot removes 1 additional Magic effect from up to 2 nearby targets.",
      "pvp_tooltip": "Tranquilizing Shot removes 1 additional Magic effect from up to 2 nearby targets.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Devilsaur Tranquilizer",
      "spell_id": 459991,
      "node_id": 102415,
      "entry_id": 126479,
      "definition_id": 131305,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102415,
        "node_name": "Kodo Tranquilizer / Devilsaur Tranquilizer",
        "node_type": "choice",
        "pos_x": 2400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109489
        ],
        "next": [
          102424
        ],
        "entry_id": 126479,
        "entry_max_ranks": 1,
        "definition_id": 131305,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Devilsaur Tranquilizer",
        "spell_id": 459991,
        "visible_spell_id": null,
        "icon": "ability_hunter_pet_devilsaur",
        "icon_candidates": [
          "ability_hunter_pet_devilsaur"
        ]
      },
      "pve_tooltip": "If Tranquilizing Shot removes only an Enrage effect, its cooldown is reduced by 5 sec.",
      "pvp_tooltip": "If Tranquilizing Shot removes only an Enrage effect, its cooldown is reduced by 5 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Kindling Flare",
      "spell_id": 459506,
      "node_id": 102425,
      "entry_id": 126491,
      "definition_id": 131317,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102425,
        "node_name": "Kindling Flare",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102404,
          109489
        ],
        "next": [
          102424
        ],
        "entry_id": 126491,
        "entry_max_ranks": 1,
        "definition_id": 131317,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Kindling Flare",
        "spell_id": 459506,
        "visible_spell_id": null,
        "icon": "achievment_raid_houroftwilight",
        "icon_candidates": [
          "achievment_raid_houroftwilight"
        ]
      },
      "pve_tooltip": "Flare's radius is increased by 50%.",
      "pvp_tooltip": "Flare's radius is increased by 50%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Trigger Finger",
      "spell_id": 459534,
      "node_id": 102396,
      "entry_id": 126460,
      "definition_id": 131286,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102396,
        "node_name": "Trigger Finger",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 4500,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102404,
          102395
        ],
        "next": [
          102424,
          102390
        ],
        "entry_id": 126460,
        "entry_max_ranks": 2,
        "definition_id": 131286,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Trigger Finger",
        "spell_id": 459534,
        "visible_spell_id": null,
        "icon": "inv_10_engineering2_pvpflaregun_color1",
        "icon_candidates": [
          "inv_10_engineering2_pvpflaregun_color1"
        ]
      },
      "pve_tooltip": "100 yd range\nHaste increased by 2%.",
      "pvp_tooltip": "100 yd range\nHaste increased by 2%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "100 yd range\nHaste increased by 1%.",
          "pvp_tooltip": "100 yd range\nHaste increased by 1%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "100 yd range\nHaste increased by 2%.",
          "pvp_tooltip": "100 yd range\nHaste increased by 2%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tar Trap",
      "spell_id": 187698,
      "node_id": 102393,
      "entry_id": 126457,
      "definition_id": 131283,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102393,
        "node_name": "Tar Trap / Scare Beast",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102395
        ],
        "next": [
          102390
        ],
        "entry_id": 126457,
        "entry_max_ranks": 1,
        "definition_id": 131283,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Tar Trap",
        "spell_id": 187698,
        "visible_spell_id": null,
        "icon": "spell_yorsahj_bloodboil_black",
        "icon_candidates": [
          "spell_yorsahj_bloodboil_black"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n30 sec cooldown\nHurls a tar trap to the target location that creates a 8 yd radius pool of tar around itself for 30 sec when the first enemy approaches. All enemies have 50% reduced movement speed while in the area of effect. Limit 1. Trap will exist for 1 min.",
      "pvp_tooltip": "40 yd range\nInstant\n30 sec cooldown\nHurls a tar trap to the target location that creates a 8 yd radius pool of tar around itself for 30 sec when the first enemy approaches. All enemies have 30% reduced movement speed while in the area of effect. Limit 1. Trap will exist for 1 min.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 190,
          "end": 192,
          "old_token": "50",
          "new_token": "30",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "50",
          "new": "30"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 187698,
          "source_spell_id": 135299,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            187698,
            135299
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Scare Beast",
      "spell_id": 1513,
      "node_id": 102393,
      "entry_id": 135707,
      "definition_id": 140462,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102393,
        "node_name": "Tar Trap / Scare Beast",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102395
        ],
        "next": [
          102390
        ],
        "entry_id": 135707,
        "entry_max_ranks": 1,
        "definition_id": 140462,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Scare Beast",
        "spell_id": 1513,
        "visible_spell_id": null,
        "icon": "ability_druid_cower",
        "icon_candidates": [
          "ability_druid_cower"
        ]
      },
      "pve_tooltip": "25 Focus\n30 yd range\n1.5 sec cast\nScares a beast, causing it to run in fear for up to 20 sec. Damage caused may interrupt the effect. Only one beast can be feared at a time.",
      "pvp_tooltip": "25 Focus\n30 yd range\n1.5 sec cast\nScares a beast, causing it to run in fear for up to 20 sec. Damage caused may interrupt the effect. Only one beast can be feared at a time.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Touch of Grass",
      "spell_id": 1258402,
      "node_id": 109487,
      "entry_id": 135710,
      "definition_id": 140465,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109487,
        "node_name": "Touch of Grass",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 4500,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102395,
          109484
        ],
        "next": [
          102390,
          109483
        ],
        "entry_id": 135710,
        "entry_max_ranks": 2,
        "definition_id": 140465,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Touch of Grass",
        "spell_id": 1258402,
        "visible_spell_id": null,
        "icon": "inv12_ability_druid_lifetreading",
        "icon_candidates": [
          "inv12_ability_druid_lifetreading"
        ]
      },
      "pve_tooltip": "Your maximum health is increased by 10%.",
      "pvp_tooltip": "Your maximum health is increased by 10%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Your maximum health is increased by 5%.",
          "pvp_tooltip": "Your maximum health is increased by 5%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Your maximum health is increased by 10%.",
          "pvp_tooltip": "Your maximum health is increased by 10%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Camouflage",
      "spell_id": 199483,
      "node_id": 110156,
      "entry_id": 136676,
      "definition_id": 141448,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110156,
        "node_name": "Camouflage",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102419,
          109484
        ],
        "next": [
          109483
        ],
        "entry_id": 136676,
        "entry_max_ranks": 1,
        "definition_id": 141448,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Camouflage",
        "spell_id": 199483,
        "visible_spell_id": null,
        "icon": "ability_hunter_camouflage",
        "icon_candidates": [
          "ability_hunter_camouflage"
        ]
      },
      "pve_tooltip": "Unlimited range\nInstant\n1 min cooldown\nYou and your pet blend into the surroundings and gain stealth for 1 min. While camouflaged, you will heal for 2% of maximum health every 1 sec.",
      "pvp_tooltip": "Unlimited range\nInstant\n1 min cooldown\nYou and your pet blend into the surroundings and gain stealth for 1 min. While camouflaged, you will heal for 2% of maximum health every 1 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "No Hard Feelings",
      "spell_id": 459546,
      "node_id": 102412,
      "entry_id": 126476,
      "definition_id": 131302,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102412,
        "node_name": "No Hard Feelings",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102419
        ],
        "next": [
          109483
        ],
        "entry_id": 126476,
        "entry_max_ranks": 1,
        "definition_id": 131302,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "No Hard Feelings",
        "spell_id": 459546,
        "visible_spell_id": null,
        "icon": "ability_seal",
        "icon_candidates": [
          "ability_seal"
        ]
      },
      "pve_tooltip": "When Misdirection targets your pet, it reduces the damage they take by 50% for 5 sec.\nThe cooldown of Misdirection is reduced by 5 sec.",
      "pvp_tooltip": "When Misdirection targets your pet, it reduces the damage they take by 50% for 5 sec.\nThe cooldown of Misdirection is reduced by 5 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Improved Aspect of the Turtle",
      "spell_id": 1258485,
      "node_id": 102424,
      "entry_id": 126490,
      "definition_id": 131316,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102424,
        "node_name": "Improved Aspect of the Turtle",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102396,
          102425,
          102415
        ],
        "next": [
          110154,
          103990,
          102414
        ],
        "entry_id": 126490,
        "entry_max_ranks": 1,
        "definition_id": 131316,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Aspect of the Turtle",
        "spell_id": 1258485,
        "visible_spell_id": null,
        "icon": "ability_hunter_pet_turtle",
        "icon_candidates": [
          "ability_hunter_pet_turtle"
        ]
      },
      "pve_tooltip": "The cooldown of Aspect of the Turtle is reduced by 30 sec.",
      "pvp_tooltip": "The cooldown of Aspect of the Turtle is reduced by 30 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Specialized Arsenal",
      "spell_id": 459542,
      "node_id": 102390,
      "entry_id": 126453,
      "definition_id": 131279,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102390,
        "node_name": "Specialized Arsenal",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109487,
          102396,
          102393
        ],
        "next": [
          102414,
          102391,
          109486
        ],
        "entry_id": 126453,
        "entry_max_ranks": 1,
        "definition_id": 131279,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Specialized Arsenal",
        "spell_id": 459542,
        "visible_spell_id": null,
        "icon": "inv_misc_quiver_03",
        "icon_candidates": [
          "inv_misc_quiver_03"
        ]
      },
      "pve_tooltip": "Aimed Shot deals 10% increased damage.",
      "pvp_tooltip": "Aimed Shot deals 10% increased damage.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Scout's Instincts",
      "spell_id": 459455,
      "node_id": 109483,
      "entry_id": 135705,
      "definition_id": 140460,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109483,
        "node_name": "Scout's Instincts",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109487,
          102412,
          110156
        ],
        "next": [
          109486,
          109488,
          110155
        ],
        "entry_id": 135705,
        "entry_max_ranks": 1,
        "definition_id": 140460,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Scout's Instincts",
        "spell_id": 459455,
        "visible_spell_id": null,
        "icon": "ability_rogue_sprint",
        "icon_candidates": [
          "ability_rogue_sprint"
        ]
      },
      "pve_tooltip": "You cannot be slowed below 80% of your normal movement speed while Aspect of the Cheetah is active.",
      "pvp_tooltip": "You cannot be slowed below 80% of your normal movement speed while Aspect of the Cheetah is active.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Shell Wall",
      "spell_id": 1267218,
      "node_id": 110154,
      "entry_id": 136673,
      "definition_id": 141445,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110154,
        "node_name": "Shell Wall",
        "node_type": "single",
        "pos_x": 2400,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102424
        ],
        "next": [
          110153
        ],
        "entry_id": 136673,
        "entry_max_ranks": 1,
        "definition_id": 141445,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Shell Wall",
        "spell_id": 1267218,
        "visible_spell_id": null,
        "icon": "inv_cape_special_turtleshell_c_01",
        "icon_candidates": [
          "inv_cape_special_turtleshell_c_01"
        ]
      },
      "pve_tooltip": "Damage taken during Aspect of the Turtle is reduced by an additional 20%.",
      "pvp_tooltip": "Damage taken during Aspect of the Turtle is reduced by an additional 20%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Intimidation",
      "spell_id": 474421,
      "node_id": 103990,
      "entry_id": 128413,
      "definition_id": 133219,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103990,
        "node_name": "Intimidation",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102424
        ],
        "next": [
          110153,
          102394,
          102416
        ],
        "entry_id": 128413,
        "entry_max_ranks": 1,
        "definition_id": 133219,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Intimidation",
        "spell_id": 474421,
        "visible_spell_id": null,
        "icon": "artifactability_survivalhunter_eaglesbite",
        "icon_candidates": [
          "artifactability_survivalhunter_eaglesbite"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n1 min cooldown\nYour Spotting Eagle descends from the skies, stunning your target for 5 sec. [Binding Shackles: Targets stunned by Intimidation deal 10% less damage to you for 8 sec after the effect ends]\nThis ability does not require line of sight when used against players.",
      "pvp_tooltip": "40 yd range\nInstant\n1 min cooldown\nYour Spotting Eagle descends from the skies, stunning your target for 5 sec. [Binding Shackles: Targets stunned by Intimidation deal 10% less damage to you for 8 sec after the effect ends]\nThis ability does not require line of sight when used against players.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Improved Snaring",
      "spell_id": 1268868,
      "node_id": 102414,
      "entry_id": 126478,
      "definition_id": 131304,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102414,
        "node_name": "Improved Snaring",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102390,
          102424
        ],
        "next": [
          102416
        ],
        "entry_id": 126478,
        "entry_max_ranks": 1,
        "definition_id": 131304,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Snaring",
        "spell_id": 1268868,
        "visible_spell_id": null,
        "icon": "inv_fishing_nethooks01",
        "icon_candidates": [
          "inv_fishing_nethooks01"
        ]
      },
      "pve_tooltip": "Wing Clip slows an additional 25%.\nConcussive Shot slows an additional 10%.",
      "pvp_tooltip": "Wing Clip slows an additional 10%.\nConcussive Shot slows an additional 10%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 30,
          "end": 32,
          "old_token": "25",
          "new_token": "10",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "25",
          "new": "10"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-24",
          "hotfix_text": "Improved Snaring now increases the movement speed reduction of Wing Clip by 10% in PvP combat.",
          "reason": "ALREADY_CURRENT"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 25.0,
              "new": 10.0,
              "kind": "percent_value",
              "expression": "-$s1",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            }
          ],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 1268868,
          "source_spell_id": 1268868,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Apply Flat Modifier w/ Label (219): Spell Effect 1 (3)",
          "base_value": -25.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.4,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1355325,
              "amount_kind": "effect:1",
              "value_pct": 15.0,
              "factor": 0.4,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 15.0,
              "projection_base_value": -25.0,
              "target_label_id": 7211,
              "flat_unit": "percent"
            }
          ],
          "sources": [
            "simc",
            "simc_exact_flat_pvp_aura"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Lone Survivor",
      "spell_id": 388039,
      "node_id": 102391,
      "entry_id": 126454,
      "definition_id": 131280,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102391,
        "node_name": "Lone Survivor",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102390
        ],
        "next": [
          102416,
          102409
        ],
        "entry_id": 126454,
        "entry_max_ranks": 1,
        "definition_id": 131280,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lone Survivor",
        "spell_id": 388039,
        "visible_spell_id": null,
        "icon": "ability_hunter_huntervswild",
        "icon_candidates": [
          "ability_hunter_huntervswild"
        ]
      },
      "pve_tooltip": "Unlimited range\nThe duration of Survival of the Fittest is increased by 2.0 sec.",
      "pvp_tooltip": "Unlimited range\nThe duration of Survival of the Fittest is increased by 2.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Catlike Reflexes",
      "spell_id": 1258404,
      "node_id": 109486,
      "entry_id": 135709,
      "definition_id": 140464,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109486,
        "node_name": "Catlike Reflexes",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102390,
          109483
        ],
        "next": [
          102409
        ],
        "entry_id": 135709,
        "entry_max_ranks": 1,
        "definition_id": 140464,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Catlike Reflexes",
        "spell_id": 1258404,
        "visible_spell_id": null,
        "icon": "ability_hunter_catlikereflexes",
        "icon_candidates": [
          "ability_hunter_catlikereflexes"
        ]
      },
      "pve_tooltip": "Aspect of the Cheetah's initial burst of speed is increased by 2.0 sec.",
      "pvp_tooltip": "Aspect of the Cheetah's initial burst of speed is increased by 2.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Binding Shot",
      "spell_id": 109248,
      "node_id": 109488,
      "entry_id": 135711,
      "definition_id": 140466,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109488,
        "node_name": "Binding Shot",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109483
        ],
        "next": [
          102409,
          110152,
          102418
        ],
        "entry_id": 135711,
        "entry_max_ranks": 1,
        "definition_id": 140466,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Binding Shot",
        "spell_id": 109248,
        "visible_spell_id": null,
        "icon": "spell_shaman_bindelemental",
        "icon_candidates": [
          "spell_shaman_bindelemental"
        ]
      },
      "pve_tooltip": "30 yd range\nInstant\n45 sec cooldown\nFires a magical projectile, tethering the enemy and any other enemies within 5 yds for 10 sec, stunning them for 3 sec if they move more than 5 yds from the arrow. [Binding Shackles: Targets stunned by Binding Shot deal 10% less damage to you for 8 sec after the effect ends]",
      "pvp_tooltip": "30 yd range\nInstant\n45 sec cooldown\nFires a magical projectile, tethering the enemy and any other enemies within 5 yds for 10 sec, stunning them for 3 sec if they move more than 5 yds from the arrow. [Binding Shackles: Targets stunned by Binding Shot deal 10% less damage to you for 8 sec after the effect ends]",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Trailblazer",
      "spell_id": 199921,
      "node_id": 110155,
      "entry_id": 136675,
      "definition_id": 141447,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110155,
        "node_name": "Trailblazer / Moment of Opportunity",
        "node_type": "choice",
        "pos_x": 6000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109483
        ],
        "next": [
          102418
        ],
        "entry_id": 136675,
        "entry_max_ranks": 1,
        "definition_id": 141447,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Trailblazer",
        "spell_id": 199921,
        "visible_spell_id": null,
        "icon": "ability_hunter_aspectmastery",
        "icon_candidates": [
          "ability_hunter_aspectmastery"
        ]
      },
      "pve_tooltip": "Your movement speed is increased by 30% anytime you have not attacked for 3 sec.",
      "pvp_tooltip": "Your movement speed is increased by 30% anytime you have not attacked for 3 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Moment of Opportunity",
      "spell_id": 459488,
      "node_id": 110155,
      "entry_id": 136674,
      "definition_id": 141446,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110155,
        "node_name": "Trailblazer / Moment of Opportunity",
        "node_type": "choice",
        "pos_x": 6000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109483
        ],
        "next": [
          102418
        ],
        "entry_id": 136674,
        "entry_max_ranks": 1,
        "definition_id": 141446,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Moment of Opportunity",
        "spell_id": 459488,
        "visible_spell_id": null,
        "icon": "ability_karoz_leap",
        "icon_candidates": [
          "ability_karoz_leap"
        ]
      },
      "pve_tooltip": "When a trap triggers, gain 30% increased movement speed for 3 sec.",
      "pvp_tooltip": "When a trap triggers, gain 30% increased movement speed for 3 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Cold Feet",
      "spell_id": 1268671,
      "node_id": 110153,
      "entry_id": 136672,
      "definition_id": 141444,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110153,
        "node_name": "Cold Feet",
        "node_type": "single",
        "pos_x": 2400,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110154,
          103990
        ],
        "next": [
          102389
        ],
        "entry_id": 136672,
        "entry_max_ranks": 1,
        "definition_id": 141444,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Cold Feet",
        "spell_id": 1268671,
        "visible_spell_id": null,
        "icon": "ability_mage_icyfeet",
        "icon_candidates": [
          "ability_mage_icyfeet"
        ]
      },
      "pve_tooltip": "When your Freezing Trap breaks, the victim's movement speed is reduced by 70% for 4 sec.",
      "pvp_tooltip": "When your Freezing Trap breaks, the victim's movement speed is reduced by 50% for 4 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 74,
          "end": 76,
          "old_token": "70",
          "new_token": "50",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "70",
          "new": "50"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1268671,
          "source_spell_id": 1268673,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -70.0,
          "spell_pvp_multiplier": 0.714286,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": -50.00002,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1268671,
            1268673
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Territorial Instincts",
      "spell_id": 459507,
      "node_id": 102394,
      "entry_id": 126458,
      "definition_id": 131284,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102394,
        "node_name": "Territorial Instincts / Guttural Roar",
        "node_type": "choice",
        "pos_x": 3000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103990
        ],
        "next": [],
        "entry_id": 126458,
        "entry_max_ranks": 1,
        "definition_id": 131284,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Territorial Instincts",
        "spell_id": 459507,
        "visible_spell_id": null,
        "icon": "spell_nature_shamanrage",
        "icon_candidates": [
          "spell_nature_shamanrage"
        ]
      },
      "pve_tooltip": "The cooldown of Intimidation is reduced by 20 sec.",
      "pvp_tooltip": "The cooldown of Intimidation is reduced by 20 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Guttural Roar",
      "spell_id": 1258509,
      "node_id": 102394,
      "entry_id": 135704,
      "definition_id": 140459,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102394,
        "node_name": "Territorial Instincts / Guttural Roar",
        "node_type": "choice",
        "pos_x": 3000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103990
        ],
        "next": [],
        "entry_id": 135704,
        "entry_max_ranks": 1,
        "definition_id": 140459,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Guttural Roar",
        "spell_id": 1258509,
        "visible_spell_id": null,
        "icon": "ability_druid_challangingroar",
        "icon_candidates": [
          "ability_druid_challangingroar"
        ]
      },
      "pve_tooltip": "Intimidation now also stuns nearby enemies for 1.0 sec.",
      "pvp_tooltip": "Intimidation now also stuns nearby enemies for 1.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Born To Be Wild",
      "spell_id": 266921,
      "node_id": 102416,
      "entry_id": 126481,
      "definition_id": 131307,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102416,
        "node_name": "Born To Be Wild",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103990,
          102414,
          102391
        ],
        "next": [
          102389,
          110164
        ],
        "entry_id": 126481,
        "entry_max_ranks": 2,
        "definition_id": 131307,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Born To Be Wild",
        "spell_id": 266921,
        "visible_spell_id": null,
        "icon": "ability_hunter_aspectoftheviper",
        "icon_candidates": [
          "ability_hunter_aspectoftheviper"
        ]
      },
      "pve_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 30 sec.",
      "pvp_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 30 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 15 sec.",
          "pvp_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 15 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 30 sec.",
          "pvp_tooltip": "The cooldown of Aspect of the Cheetah, and Aspect of the Turtle are reduced by 30 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Keen Eyesight",
      "spell_id": 378004,
      "node_id": 102409,
      "entry_id": 126473,
      "definition_id": 131299,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102409,
        "node_name": "Keen Eyesight",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109488,
          109486,
          102391
        ],
        "next": [
          110164,
          102387
        ],
        "entry_id": 126473,
        "entry_max_ranks": 2,
        "definition_id": 131299,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Keen Eyesight",
        "spell_id": 378004,
        "visible_spell_id": null,
        "icon": "ability_hunter_silenthunter",
        "icon_candidates": [
          "ability_hunter_silenthunter"
        ]
      },
      "pve_tooltip": "Critical strike chance increased by 4%.",
      "pvp_tooltip": "Critical strike chance increased by 4%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Critical strike chance increased by 2%.",
          "pvp_tooltip": "Critical strike chance increased by 2%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Critical strike chance increased by 4%.",
          "pvp_tooltip": "Critical strike chance increased by 4%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tar-Coated Bindings",
      "spell_id": 459460,
      "node_id": 110152,
      "entry_id": 136671,
      "definition_id": 141443,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110152,
        "node_name": "Tar-Coated Bindings / Horsehair Tether",
        "node_type": "choice",
        "pos_x": 5400,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109488
        ],
        "next": [],
        "entry_id": 136671,
        "entry_max_ranks": 1,
        "definition_id": 141443,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Tar-Coated Bindings",
        "spell_id": 459460,
        "visible_spell_id": null,
        "icon": "inv_misc_food_legion_goooil_pool",
        "icon_candidates": [
          "inv_misc_food_legion_goooil_pool"
        ]
      },
      "pve_tooltip": "Binding Shot's stun duration is increased by 1 sec.",
      "pvp_tooltip": "Binding Shot's stun duration is increased by 1 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Horsehair Tether",
      "spell_id": 472729,
      "node_id": 110152,
      "entry_id": 136670,
      "definition_id": 141442,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110152,
        "node_name": "Tar-Coated Bindings / Horsehair Tether",
        "node_type": "choice",
        "pos_x": 5400,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109488
        ],
        "next": [],
        "entry_id": 136670,
        "entry_max_ranks": 1,
        "definition_id": 141442,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Horsehair Tether",
        "spell_id": 472729,
        "visible_spell_id": null,
        "icon": "inv_misc_rope_01",
        "icon_candidates": [
          "inv_misc_rope_01"
        ]
      },
      "pve_tooltip": "When an enemy is stunned by Binding Shot, it is dragged to Binding Shot's center.",
      "pvp_tooltip": "When an enemy is stunned by Binding Shot, it is dragged to Binding Shot's center.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Improved Traps",
      "spell_id": 343247,
      "node_id": 102418,
      "entry_id": 126483,
      "definition_id": 131309,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102418,
        "node_name": "Improved Traps",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109488,
          110155
        ],
        "next": [
          102387
        ],
        "entry_id": 126483,
        "entry_max_ranks": 1,
        "definition_id": 131309,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Traps",
        "spell_id": 343247,
        "visible_spell_id": null,
        "icon": "ability_hunter_traplauncher",
        "icon_candidates": [
          "ability_hunter_traplauncher"
        ]
      },
      "pve_tooltip": "The cooldown of Tar Trap and Freezing Trap is reduced by 5.0 sec.",
      "pvp_tooltip": "The cooldown of Tar Trap and Freezing Trap is reduced by 5.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Emergency Salve",
      "spell_id": 459517,
      "node_id": 102389,
      "entry_id": 126452,
      "definition_id": 131278,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102389,
        "node_name": "Emergency Salve",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102416,
          110153
        ],
        "next": [],
        "entry_id": 126452,
        "entry_max_ranks": 1,
        "definition_id": 131278,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Emergency Salve",
        "spell_id": 459517,
        "visible_spell_id": null,
        "icon": "inv_potion_29",
        "icon_candidates": [
          "inv_potion_29"
        ]
      },
      "pve_tooltip": "Feign Death and Aspect of the Turtle removes poison and disease effects from you.",
      "pvp_tooltip": "Feign Death and Aspect of the Turtle removes poison and disease effects from you.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Roar of Sacrifice",
      "spell_id": 53480,
      "node_id": 110164,
      "entry_id": 136686,
      "definition_id": 141458,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110164,
        "node_name": "Roar of Sacrifice / Guardian's Hide",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102409,
          102416
        ],
        "next": [],
        "entry_id": 136686,
        "entry_max_ranks": 1,
        "definition_id": 141458,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Roar of Sacrifice",
        "spell_id": 53480,
        "visible_spell_id": null,
        "icon": "ability_hunter_fervor",
        "icon_candidates": [
          "ability_hunter_fervor"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n2 min cooldown\nInstructs your pet to protect a friendly target, reducing their damage taken by 15%, but 50% of all damage taken by that target is transferred to your pet.\nLasts 10 sec or until your pet's health drops below 25%.",
      "pvp_tooltip": "40 yd range\nInstant\n2 min cooldown\nInstructs your pet to protect a friendly target, reducing their damage taken by 25%, but 50% of all damage taken by that target is transferred to your pet.\nLasts 10 sec or until your pet's health drops below 25%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 115,
          "end": 117,
          "old_token": "15",
          "new_token": "25",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "15",
          "new": "25"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 53480,
          "source_spell_id": 53480,
          "effect_index": 1,
          "effect_text": "Apply Aura: Mod % Damage Taken (Arcane, Fire, Frost, Holy, Nature, Physical, Shadow)",
          "base_value": -15.0,
          "spell_pvp_multiplier": 1.66666,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66666,
          "final_pvp_value": -24.9999,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "wowhead",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Guardian's Hide",
      "spell_id": 1272094,
      "node_id": 110164,
      "entry_id": 136685,
      "definition_id": 141457,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110164,
        "node_name": "Roar of Sacrifice / Guardian's Hide",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102409,
          102416
        ],
        "next": [],
        "entry_id": 136685,
        "entry_max_ranks": 1,
        "definition_id": 141457,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Guardian's Hide",
        "spell_id": 1272094,
        "visible_spell_id": null,
        "icon": "spell_druid_bristlingfur",
        "icon_candidates": [
          "spell_druid_bristlingfur"
        ]
      },
      "pve_tooltip": "Your pet protects you at all times, reducing the damage you take by 3%. Your pet receives 100% of the damage it mitigates.",
      "pvp_tooltip": "Your pet protects you at all times, reducing the damage you take by 3%. Your pet receives 100% of the damage it mitigates.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Unnatural Causes",
      "spell_id": 459527,
      "node_id": 102387,
      "entry_id": 126450,
      "definition_id": 131276,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 102387,
        "node_name": "Unnatural Causes",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          102409,
          102418
        ],
        "next": [],
        "entry_id": 126450,
        "entry_max_ranks": 1,
        "definition_id": 131276,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Unnatural Causes",
        "spell_id": 459527,
        "visible_spell_id": null,
        "icon": "ability_hunter_potentvenom",
        "icon_candidates": [
          "ability_hunter_potentvenom"
        ]
      },
      "pve_tooltip": "Your damage over time effects deal 10% increased damage.\nThis effect is increased by 50% on targets below 20% health.",
      "pvp_tooltip": "Your damage over time effects deal 10% increased damage.\nThis effect is increased by 50% on targets below 20% health.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Aimed Shot",
      "spell_id": 19434,
      "node_id": 103982,
      "entry_id": 128404,
      "definition_id": 133210,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103982,
        "node_name": "Aimed Shot",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          103961,
          103977
        ],
        "entry_id": 128404,
        "entry_max_ranks": 1,
        "definition_id": 133210,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Aimed Shot",
        "spell_id": 19434,
        "visible_spell_id": null,
        "icon": "8026692",
        "icon_candidates": [
          "8026692",
          "inv121_ability_hunter_aimedshot"
        ]
      },
      "pve_tooltip": "35 Focus\n40 yd range\n2.5 sec cast\n15 sec recharge\n2 Charges\nA powerful aimed shot that deals (972% of Attack Power) Physical damage.",
      "pvp_tooltip": "35 Focus\n40 yd range\n2.5 sec cast\n15 sec recharge\n2 Charges\nA powerful aimed shot that deals (1237.356% of Attack Power) Physical damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 94,
          "end": 97,
          "old_token": "972",
          "new_token": "1237.356",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "972",
          "new": "1237.356"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 19434,
          "source_spell_id": 19434,
          "effect_index": 1,
          "effect_text": "School Damage (Physical) (AP mod: 9.72 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.34,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.273,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "medium"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Rapid Fire",
      "spell_id": 257044,
      "node_id": 103961,
      "entry_id": 128383,
      "definition_id": 133189,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103961,
        "node_name": "Rapid Fire",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103982
        ],
        "next": [
          103975,
          104127
        ],
        "entry_id": 128383,
        "entry_max_ranks": 1,
        "definition_id": 133189,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Rapid Fire",
        "spell_id": 257044,
        "visible_spell_id": null,
        "icon": "ability_hunter_efficiency",
        "icon_candidates": [
          "ability_hunter_efficiency"
        ]
      },
      "pve_tooltip": "40 yd range\nChanneled (2 sec cast)\n16 sec cooldown\nShoot a stream of 7 / Double Tap: 13 / Quick Draw: 10 shots at your target over 2 sec, dealing a total of [7 / Double Tap: 12.6 / Quick Draw: 10 * (105% of Attack Power)%] Physical damage. Usable while moving.\nEach shot generates 3 / Double Tap: 5 / Quick Draw: 6 Focus.",
      "pvp_tooltip": "40 yd range\nChanneled (2 sec cast)\n16 sec cooldown\nShoot a stream of 7 / Double Tap: 13 / Quick Draw: 10 shots at your target over 2 sec, dealing a total of [7 / Double Tap: 12.6 / Quick Draw: 10 * (105% of Attack Power)%] Physical damage. Usable while moving.\nEach shot generates 3 / Double Tap: 5 / Quick Draw: 6 Focus.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Precise Shots",
      "spell_id": 260240,
      "node_id": 103977,
      "entry_id": 128399,
      "definition_id": 133205,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103977,
        "node_name": "Precise Shots",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103982
        ],
        "next": [
          104127,
          107289
        ],
        "entry_id": 128399,
        "entry_max_ranks": 1,
        "definition_id": 133205,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Precise Shots",
        "spell_id": 260240,
        "visible_spell_id": null,
        "icon": "ability_hunter_snipertraining",
        "icon_candidates": [
          "ability_hunter_snipertraining"
        ]
      },
      "pve_tooltip": "Aimed Shot causes your next Arcane Shot or Multi-Shot to deal 50% more damage and cost 60% less Focus.\nPrecise Shots benefits Kill Shot's damage at 100% effectiveness.",
      "pvp_tooltip": "Aimed Shot causes your next Arcane Shot or Multi-Shot to deal 50% more damage and cost 60% less Focus.\nPrecise Shots benefits Kill Shot's damage at 50% effectiveness.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 148,
          "end": 151,
          "old_token": "100",
          "new_token": "50",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "100",
          "new": "50"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 260240,
          "source_spell_id": 260240,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 50.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Quick Draw",
      "spell_id": 459794,
      "node_id": 103975,
      "entry_id": 128397,
      "definition_id": 133203,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103975,
        "node_name": "Quick Draw",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103961
        ],
        "next": [
          104130
        ],
        "entry_id": 128397,
        "entry_max_ranks": 1,
        "definition_id": 133203,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Quick Draw",
        "spell_id": 459794,
        "visible_spell_id": null,
        "icon": "ability_rogue_pistolshot",
        "icon_candidates": [
          "ability_rogue_pistolshot"
        ]
      },
      "pve_tooltip": "Rapid Fire shoots 3 additional shots.\nAimed Shot grants 50% increased movement speed for 2 sec, decaying rapidly over its duration.",
      "pvp_tooltip": "Rapid Fire shoots 3 additional shots.\nAimed Shot grants 50% increased movement speed for 2 sec, decaying rapidly over its duration.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Avian Specialization",
      "spell_id": 466867,
      "node_id": 104127,
      "entry_id": 128710,
      "definition_id": 133512,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 104127,
        "node_name": "Avian Specialization / Unbreakable Bond",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103977,
          103961
        ],
        "next": [
          103986,
          103964
        ],
        "entry_id": 128710,
        "entry_max_ranks": 1,
        "definition_id": 133512,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Avian Specialization",
        "spell_id": 466867,
        "visible_spell_id": null,
        "icon": "inv_111_hunter_ability_eyesinthesky",
        "icon_candidates": [
          "inv_111_hunter_ability_eyesinthesky"
        ]
      },
      "pve_tooltip": "The damage bonus of Spotter's Mark is increased by 20%.\nAdditionally, your Eagle learns how to Fetch.\nSpotter's Mark\nDamaging an enemy with abilities empowered by Precise Shots has a 30% chance to apply Spotter's Mark to the primary target, causing your next Aimed Shot to deal 20% increased damage to the target.",
      "pvp_tooltip": "The damage bonus of Spotter's Mark is increased by 20%.\nAdditionally, your Eagle learns how to Fetch.\nSpotter's Mark\nDamaging an enemy with abilities empowered by Precise Shots has a 30% chance to apply Spotter's Mark to the primary target, causing your next Aimed Shot to deal 10% increased damage to the target.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 278,
          "end": 280,
          "old_token": "20",
          "new_token": "10",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "20",
          "new": "10"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 466867,
          "source_spell_id": 466872,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% from Caster's Spells (271)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            466867,
            466872
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Unbreakable Bond",
      "spell_id": 1223323,
      "node_id": 104127,
      "entry_id": 129619,
      "definition_id": 134420,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 104127,
        "node_name": "Avian Specialization / Unbreakable Bond",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103977,
          103961
        ],
        "next": [
          103986,
          103964
        ],
        "entry_id": 129619,
        "entry_max_ranks": 1,
        "definition_id": 134420,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Unbreakable Bond",
        "spell_id": 1223323,
        "visible_spell_id": null,
        "icon": "ability_hunter_separationanxiety",
        "icon_candidates": [
          "ability_hunter_separationanxiety"
        ]
      },
      "pve_tooltip": "40 yd range\nRegain access to Call Pet.\nWhile outdoors, your pet deals 15% increased damage and takes 15% reduced damage.",
      "pvp_tooltip": "40 yd range\nRegain access to Call Pet.\nWhile outdoors, your pet deals 15% increased damage and takes 15% reduced damage.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Lock and Load",
      "spell_id": 194595,
      "node_id": 107289,
      "entry_id": 132193,
      "definition_id": 136994,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 107289,
        "node_name": "Lock and Load",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103977
        ],
        "next": [
          103964,
          103957
        ],
        "entry_id": 132193,
        "entry_max_ranks": 1,
        "definition_id": 136994,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lock and Load",
        "spell_id": 194595,
        "visible_spell_id": null,
        "icon": "ability_hunter_lockandload",
        "icon_candidates": [
          "ability_hunter_lockandload"
        ]
      },
      "pve_tooltip": "Your ranged auto attacks have a 10% chance to trigger Lock and Load, causing your next Aimed Shot to cost no Focus and be instant.",
      "pvp_tooltip": "Your ranged auto attacks have a 10% chance to trigger Lock and Load, causing your next Aimed Shot to cost no Focus and be instant.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Surging Shots",
      "spell_id": 391559,
      "node_id": 104130,
      "entry_id": 128717,
      "definition_id": 133519,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 104130,
        "node_name": "Surging Shots",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103975
        ],
        "next": [
          103959,
          110572
        ],
        "entry_id": 128717,
        "entry_max_ranks": 1,
        "definition_id": 133519,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Surging Shots",
        "spell_id": 391559,
        "visible_spell_id": null,
        "icon": "ability_hunter_resistanceisfutile",
        "icon_candidates": [
          "ability_hunter_resistanceisfutile"
        ]
      },
      "pve_tooltip": "Rapid Fire deals 35% additional damage, and Aimed Shot has a 15% chance to reset the cooldown of Rapid Fire.",
      "pvp_tooltip": "Rapid Fire deals 35% additional damage, and Aimed Shot has a 15% chance to reset the cooldown of Rapid Fire.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tenacious",
      "spell_id": 474456,
      "node_id": 103986,
      "entry_id": 128408,
      "definition_id": 133214,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103986,
        "node_name": "Tenacious / Cunning",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          104127
        ],
        "next": [
          110572
        ],
        "entry_id": 128408,
        "entry_max_ranks": 1,
        "definition_id": 133214,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Tenacious",
        "spell_id": 474456,
        "visible_spell_id": null,
        "icon": "ability_druid_demoralizingroar",
        "icon_candidates": [
          "ability_druid_demoralizingroar"
        ]
      },
      "pve_tooltip": "Your Spotting Eagle gains the Tenacity specialization, granting you Endurance Training and Air Superiority.\nEndurance Training\nYou gain 5% increased maximum health.\nAir Superiority\nYour Spotting Eagle alerts you to oncoming danger, reducing all damage you take by 3%",
      "pvp_tooltip": "Your Spotting Eagle gains the Tenacity specialization, granting you Endurance Training and Air Superiority.\nEndurance Training\nYou gain 5% increased maximum health.\nAir Superiority\nYour Spotting Eagle alerts you to oncoming danger, reducing all damage you take by 3%",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Cunning",
      "spell_id": 474440,
      "node_id": 103986,
      "entry_id": 128411,
      "definition_id": 133217,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103986,
        "node_name": "Tenacious / Cunning",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          104127
        ],
        "next": [
          110572
        ],
        "entry_id": 128411,
        "entry_max_ranks": 1,
        "definition_id": 133217,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Cunning",
        "spell_id": 474440,
        "visible_spell_id": null,
        "icon": "ability_eyeoftheowl",
        "icon_candidates": [
          "ability_eyeoftheowl"
        ]
      },
      "pve_tooltip": "Your Spotting Eagle gains the Cunning specialization, granting you Master's Call and Pathfinding.\nMaster's Call\nYour pet removes all root and movement impairing effects from itself and a friendly target, and grants immunity to all such effects for 4 sec.\nPathfinding\nYour movement speed is increased by 8%.",
      "pvp_tooltip": "Your Spotting Eagle gains the Cunning specialization, granting you Master's Call and Pathfinding.\nMaster's Call\nYour pet removes all root and movement impairing effects from itself and a friendly target, and grants immunity to all such effects for 4 sec.\nPathfinding\nYour movement speed is increased by 8%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Penetrating Shots",
      "spell_id": 459783,
      "node_id": 103964,
      "entry_id": 128386,
      "definition_id": 133192,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103964,
        "node_name": "Penetrating Shots",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          104127,
          107289
        ],
        "next": [
          110572,
          110575,
          103947
        ],
        "entry_id": 128386,
        "entry_max_ranks": 1,
        "definition_id": 133192,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Penetrating Shots",
        "spell_id": 459783,
        "visible_spell_id": null,
        "icon": "achievement_guildperk_reinforce_rank2",
        "icon_candidates": [
          "achievement_guildperk_reinforce_rank2"
        ]
      },
      "pve_tooltip": "Gain critical strike damage equal to 25% of your critical strike chance.",
      "pvp_tooltip": "Gain critical strike damage equal to 25% of your critical strike chance.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Trick Shots",
      "spell_id": 257621,
      "node_id": 103957,
      "entry_id": 128378,
      "definition_id": 133184,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103957,
        "node_name": "Trick Shots / Aspect of the Hydra",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          107289
        ],
        "next": [
          110575,
          107288
        ],
        "entry_id": 128378,
        "entry_max_ranks": 1,
        "definition_id": 133184,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Trick Shots",
        "spell_id": 257621,
        "visible_spell_id": null,
        "icon": "inv_trickshot",
        "icon_candidates": [
          "inv_trickshot"
        ]
      },
      "pve_tooltip": "When Multi-Shot hits 3 or more targets, your next Aimed Shot or Rapid Fire will ricochet and hit up to 5 additional targets for 85% of normal damage.",
      "pvp_tooltip": "When Multi-Shot hits 3 or more targets, your next Aimed Shot or Rapid Fire will ricochet and hit up to 5 additional targets for 45.9% of normal damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 128,
          "end": 130,
          "old_token": "85",
          "new_token": "45.9",
          "kind": "percent_value",
          "effect_indexes": [
            4,
            5
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            4,
            5
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "85",
          "new": "45.9"
        },
        {
          "status": "OFFICIAL_HOTFIX_HISTORICALLY_SUPERSEDED",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-22",
          "hotfix_text": "Trick Shots now causes Aimed Shot or Rapid Fire ricochets to hit for 75% of damage (was 60%).",
          "evidence": {
            "source": "historically_superseded",
            "verified_post_commit": "fa5a724bb913bf265f43eac2cbb78bb6c793b538",
            "effect_keys": [
              [
                257621,
                4
              ],
              [
                257621,
                5
              ]
            ],
            "previous_value": 75.0,
            "current_value": 85.0,
            "successor_date": "2026-10-27",
            "successor_text": "Trick Shots now increases the ricochet damage of Aimed Shot and Rapid Fire by 85% (was 75%).",
            "successor_source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026"
          }
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 257621,
          "source_spell_id": 257621,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc_generated",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 257621,
          "source_spell_id": 257621,
          "effect_index": 5,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc_generated",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Aspect of the Hydra",
      "spell_id": 470945,
      "node_id": 103957,
      "entry_id": 128377,
      "definition_id": 133183,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103957,
        "node_name": "Trick Shots / Aspect of the Hydra",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          107289
        ],
        "next": [
          110575,
          107288
        ],
        "entry_id": 128377,
        "entry_max_ranks": 1,
        "definition_id": 133183,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Aspect of the Hydra",
        "spell_id": 470945,
        "visible_spell_id": null,
        "icon": "inv_111_hunter_ability_doubleknock",
        "icon_candidates": [
          "inv_111_hunter_ability_doubleknock"
        ]
      },
      "pve_tooltip": "Aimed Shot and Rapid Fire now hit 1 additional target for 35% of their damage.",
      "pvp_tooltip": "Aimed Shot and Rapid Fire now hit 1 additional target for 17.5% of their damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 58,
          "end": 60,
          "old_token": "35",
          "new_token": "17.5",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "35",
          "new": "17.5"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 470945,
          "source_spell_id": 470945,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 35.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 17.5,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Obsidian Arrowhead",
      "spell_id": 471350,
      "node_id": 103959,
      "entry_id": 128380,
      "definition_id": 133186,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103959,
        "node_name": "Obsidian Arrowhead / On Target",
        "node_type": "choice",
        "pos_x": 10800,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          104130
        ],
        "next": [
          109490
        ],
        "entry_id": 128380,
        "entry_max_ranks": 1,
        "definition_id": 133186,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Obsidian Arrowhead",
        "spell_id": 471350,
        "visible_spell_id": null,
        "icon": "ability_theblackarrow",
        "icon_candidates": [
          "ability_theblackarrow"
        ]
      },
      "pve_tooltip": "The damage of your auto shot is increased by 25% and its critical strike chance is increased by 15%.",
      "pvp_tooltip": "The damage of your auto shot is increased by 25% and its critical strike chance is increased by 15%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "On Target",
      "spell_id": 471348,
      "node_id": 103959,
      "entry_id": 128714,
      "definition_id": 133516,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103959,
        "node_name": "Obsidian Arrowhead / On Target",
        "node_type": "choice",
        "pos_x": 10800,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          104130
        ],
        "next": [
          109490
        ],
        "entry_id": 128714,
        "entry_max_ranks": 1,
        "definition_id": 133516,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "On Target",
        "spell_id": 471348,
        "visible_spell_id": null,
        "icon": "ability_hunter_blindingshot",
        "icon_candidates": [
          "ability_hunter_blindingshot"
        ]
      },
      "pve_tooltip": "Your Haste is increased by 2%.",
      "pvp_tooltip": "Your Haste is increased by 2%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "No Scope",
      "spell_id": 473385,
      "node_id": 110572,
      "entry_id": 137375,
      "definition_id": 142135,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110572,
        "node_name": "No Scope",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103964,
          103986,
          104130
        ],
        "next": [
          109490,
          103947,
          103985
        ],
        "entry_id": 137375,
        "entry_max_ranks": 1,
        "definition_id": 142135,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "No Scope",
        "spell_id": 473385,
        "visible_spell_id": null,
        "icon": "inv_eng_crowsnestscope",
        "icon_candidates": [
          "inv_eng_crowsnestscope"
        ]
      },
      "pve_tooltip": "Rapid Fire grants Precise Shots.",
      "pvp_tooltip": "Rapid Fire grants Precise Shots.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Explosive Shot",
      "spell_id": 212431,
      "node_id": 110575,
      "entry_id": 137378,
      "definition_id": 142138,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110575,
        "node_name": "Explosive Shot",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103957,
          103964
        ],
        "next": [
          103947,
          110573,
          110574
        ],
        "entry_id": 137378,
        "entry_max_ranks": 1,
        "definition_id": 142138,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Explosive Shot",
        "spell_id": 212431,
        "visible_spell_id": null,
        "icon": "ability_hunter_explosiveshot",
        "icon_candidates": [
          "ability_hunter_explosiveshot"
        ]
      },
      "pve_tooltip": "20 Focus\n40 yd range\nInstant\n30 sec cooldown\nFires an explosive shot at your target that lasts for 3 sec. Every 1 sec the target burns for (337.7% of Attack Power) Fire damage and explode, dealing 50% of the damage to all enemies within 8 yds. Deals reduced damage beyond 5 targets.",
      "pvp_tooltip": "20 Focus\n40 yd range\nInstant\n30 sec cooldown\nFires an explosive shot at your target that lasts for 3 sec. Every 1 sec the target burns for (320.815% of Attack Power) Fire damage and explode, dealing 50% of the damage to all enemies within 8 yds. Deals reduced damage beyond 5 targets.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 140,
          "end": 145,
          "old_token": "337.7",
          "new_token": "320.815",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "337.7",
          "new": "320.815"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.377,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 212431,
          "source_spell_id": 212431,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Periodic Damage (3): fire every 1 seconds (AP mod: 3.377)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "periodic",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1266351,
              "amount_kind": "periodic",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Light Ammo",
      "spell_id": 378913,
      "node_id": 107288,
      "entry_id": 132192,
      "definition_id": 136993,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 107288,
        "node_name": "Light Ammo",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103957
        ],
        "next": [
          103955
        ],
        "entry_id": 132192,
        "entry_max_ranks": 1,
        "definition_id": 136993,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light Ammo",
        "spell_id": 378913,
        "visible_spell_id": null,
        "icon": "ships_ability_armorpiercingammo",
        "icon_candidates": [
          "ships_ability_armorpiercingammo"
        ]
      },
      "pve_tooltip": "Trick Shots now causes Aimed Shot and Rapid Fire to ricochet to 2 additional targets.\nAspect of the Hydra's damage bonus is increased by 15%.",
      "pvp_tooltip": "Trick Shots now causes Aimed Shot and Rapid Fire to ricochet to 2 additional targets.\nAspect of the Hydra's damage bonus is increased by 15%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Kill Shot",
      "spell_id": 53351,
      "node_id": 109490,
      "entry_id": 135713,
      "definition_id": 140468,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109490,
        "node_name": "Kill Shot",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103959,
          110572
        ],
        "next": [
          109491,
          110688,
          103985
        ],
        "entry_id": 135713,
        "entry_max_ranks": 1,
        "definition_id": 140468,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Kill Shot",
        "spell_id": 53351,
        "visible_spell_id": null,
        "icon": "ability_hunter_assassinate2",
        "icon_candidates": [
          "ability_hunter_assassinate2"
        ]
      },
      "pve_tooltip": "10 Focus\n40 yd range\nInstant\n10 sec cooldown\n1 Charge\nYou attempt to finish off a wounded target, dealing (1050% of Attack Power) Physical damage. Only usable on enemies with less than 20% health.",
      "pvp_tooltip": "10 Focus\n40 yd range\nInstant\n10 sec cooldown\n1 Charge\nYou attempt to finish off a wounded target, dealing (1396.5% of Attack Power) Physical damage. Only usable on enemies with less than 20% health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 107,
          "end": 111,
          "old_token": "1050",
          "new_token": "1396.5",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "1050",
          "new": "1396.5"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026",
          "hotfix_date": "2026-10-27",
          "hotfix_text": "Kill Shot damage increased by 40% in PvP combat.",
          "reason": "RELATIVE_HOTFIX_EVIDENCE",
          "evidence": {
            "source": "aura_rule",
            "factor": 1.4,
            "expected_factor": 1.4,
            "effect_index": 1,
            "source_spell_id": 53351
          }
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 10.5,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 53351,
          "source_spell_id": 53351,
          "effect_index": 1,
          "effect_text": "School Damage (Physical) (AP mod: 10.5 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 1.3299999999999998,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1315650,
              "amount_kind": "direct",
              "value_pct": 40.0,
              "factor": 1.4,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead"
          ],
          "source_notes": [],
          "confidence": "medium"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Trueshot",
      "spell_id": 288613,
      "node_id": 103947,
      "entry_id": 128367,
      "definition_id": 133173,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103947,
        "node_name": "Trueshot",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103964,
          110572,
          110575
        ],
        "next": [
          103985,
          103984,
          103974
        ],
        "entry_id": 128367,
        "entry_max_ranks": 1,
        "definition_id": 133173,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Trueshot",
        "spell_id": 288613,
        "visible_spell_id": null,
        "icon": "ability_trueshot",
        "icon_candidates": [
          "ability_trueshot"
        ]
      },
      "pve_tooltip": "Instant\n2 min cooldown\nIncreases your critical strike chance by 10% and critical strike damage by 20% for 15 sec.\nAimed Shot\nCooldown recovers 40% faster.\nRapid Fire\nCooldown recovers 60% faster.\n[Applies Spotter's Mark.]",
      "pvp_tooltip": "Instant\n2 min cooldown\nIncreases your critical strike chance by 10% and critical strike damage by 10% for 15 sec.\nAimed Shot\nCooldown recovers 40% faster.\nRapid Fire\nCooldown recovers 60% faster.\n[Applies Spotter's Mark.]",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 98,
          "end": 100,
          "old_token": "20",
          "new_token": "10",
          "kind": "percent_value",
          "effect_indexes": [
            4
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            4
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "20",
          "new": "10"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 288613,
          "source_spell_id": 288613,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Critical Bonus Multiplier (15)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tactical Reload",
      "spell_id": 1301406,
      "node_id": 110573,
      "entry_id": 137376,
      "definition_id": 142136,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110573,
        "node_name": "Tactical Reload / Unstable Trigger",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110575
        ],
        "next": [
          103974
        ],
        "entry_id": 137376,
        "entry_max_ranks": 1,
        "definition_id": 142136,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Tactical Reload",
        "spell_id": 1301406,
        "visible_spell_id": null,
        "icon": "ability_ironmaidens_bombardment",
        "icon_candidates": [
          "ability_ironmaidens_bombardment"
        ]
      },
      "pve_tooltip": "Explosive Shot has a 100% chance to grant the Lock and Load effect.",
      "pvp_tooltip": "Explosive Shot has a 100% chance to grant the Lock and Load effect.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Unstable Trigger",
      "spell_id": 473520,
      "node_id": 110573,
      "entry_id": 137635,
      "definition_id": 142392,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110573,
        "node_name": "Tactical Reload / Unstable Trigger",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110575
        ],
        "next": [
          103974
        ],
        "entry_id": 137635,
        "entry_max_ranks": 1,
        "definition_id": 142392,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Unstable Trigger",
        "spell_id": 473520,
        "visible_spell_id": null,
        "icon": "spell_sandexplosion",
        "icon_candidates": [
          "spell_sandexplosion"
        ]
      },
      "pve_tooltip": "Explosive Shot can now be used a second time if cast within 3.0 sec. Explosive Shot will incorporate any remaining damage from previous Explosive Shots on your target.",
      "pvp_tooltip": "Explosive Shot can now be used a second time if cast within 3.0 sec. Explosive Shot will incorporate any remaining damage from previous Explosive Shots on your target.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Precision Detonation",
      "spell_id": 471369,
      "node_id": 110574,
      "entry_id": 137377,
      "definition_id": 142137,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110574,
        "node_name": "Precision Detonation",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110575
        ],
        "next": [
          103974,
          110691,
          103978
        ],
        "entry_id": 137377,
        "entry_max_ranks": 1,
        "definition_id": 142137,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Precision Detonation",
        "spell_id": 471369,
        "visible_spell_id": null,
        "icon": "ability_hunter_explosiveshot",
        "icon_candidates": [
          "ability_hunter_explosiveshot"
        ]
      },
      "pve_tooltip": "Explosive Shot lasts 1.0 sec longer.",
      "pvp_tooltip": "Explosive Shot lasts 1.0 sec longer.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Critical Precision",
      "spell_id": 1277572,
      "node_id": 103955,
      "entry_id": 128375,
      "definition_id": 133181,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103955,
        "node_name": "Critical Precision",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          107288
        ],
        "next": [
          110691
        ],
        "entry_id": 128375,
        "entry_max_ranks": 1,
        "definition_id": 133181,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Critical Precision",
        "spell_id": 1277572,
        "visible_spell_id": null,
        "icon": "ability_impalingbolt",
        "icon_candidates": [
          "ability_impalingbolt"
        ]
      },
      "pve_tooltip": "Precise Shots now increases the critical strike chance of Arcane Shot and Multi-Shot by 10%",
      "pvp_tooltip": "Precise Shots now increases the critical strike chance of Arcane Shot and Multi-Shot by 10%",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Deathblow",
      "spell_id": 343248,
      "node_id": 109491,
      "entry_id": 135714,
      "definition_id": 140469,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109491,
        "node_name": "Deathblow",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109490
        ],
        "next": [
          103950
        ],
        "entry_id": 135714,
        "entry_max_ranks": 1,
        "definition_id": 140469,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Deathblow",
        "spell_id": 343248,
        "visible_spell_id": null,
        "icon": "ability_hunter_runningshot",
        "icon_candidates": [
          "ability_hunter_runningshot"
        ]
      },
      "pve_tooltip": "Aimed Shot has a 10% chance to cause your next Aimed Shot to grant Deathblow.\nDeathblow\nThe cooldown of Kill Shot is reset. Your next can be used on any target, regardless of their current health.",
      "pvp_tooltip": "Aimed Shot has a 25% chance to cause your next Aimed Shot to grant Deathblow.\nDeathblow\nThe cooldown of Kill Shot is reset. Your next can be used on any target, regardless of their current health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 17,
          "end": 19,
          "old_token": "10",
          "new_token": "25",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "10",
          "new": "25"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026",
          "hotfix_date": "2026-10-27",
          "hotfix_text": "Deathblow’s chance to be activated by Aimed Shot increased to 25% in PvP combat.",
          "reason": "ALREADY_CURRENT"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 10.0,
              "new": 25.0,
              "kind": "percent_value",
              "expression": "$s1",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            }
          ],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 343248,
          "source_spell_id": 343248,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 10.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 2.5,
          "final_pvp_multiplier": 2.5,
          "final_pvp_value": 25.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1367382,
              "amount_kind": "effect:1",
              "value_pct": 15.0,
              "factor": 2.5,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 15.0,
              "projection_base_value": 10.0,
              "target_label_id": 4055,
              "flat_unit": "percent"
            }
          ],
          "sources": [
            "simc",
            "simc_exact_flat_pvp_aura"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Deadeye",
      "spell_id": 321460,
      "node_id": 110688,
      "entry_id": 128715,
      "definition_id": 133517,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110688,
        "node_name": "Deadeye",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109490
        ],
        "next": [
          103950
        ],
        "entry_id": 128715,
        "entry_max_ranks": 1,
        "definition_id": 133517,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Deadeye",
        "spell_id": 321460,
        "visible_spell_id": null,
        "icon": "spell_hunter_focusingshot",
        "icon_candidates": [
          "spell_hunter_focusingshot"
        ]
      },
      "pve_tooltip": "Kill Shot now has 2 charges and has its cooldown reduced by 2.0 sec.",
      "pvp_tooltip": "Kill Shot now has 2 charges and has its cooldown reduced by 2.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Bullseye",
      "spell_id": 204089,
      "node_id": 103985,
      "entry_id": 128407,
      "definition_id": 133213,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103985,
        "node_name": "Bullseye",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109490,
          110572,
          103947
        ],
        "next": [
          103950
        ],
        "entry_id": 128407,
        "entry_max_ranks": 1,
        "definition_id": 133213,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Bullseye",
        "spell_id": 204089,
        "visible_spell_id": null,
        "icon": "ability_hunter_focusedaim",
        "icon_candidates": [
          "ability_hunter_focusedaim"
        ]
      },
      "pve_tooltip": "When your abilities damage a target below 20% health, you gain 1% increased critical strike chance for 6 sec, stacking up to 30 times.\n(100ms cooldown)",
      "pvp_tooltip": "When your abilities damage a target below 20% health, you gain 1% increased critical strike chance for 6 sec, stacking up to 30 times.\n(100ms cooldown)",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Feathered Frenzy",
      "spell_id": 470943,
      "node_id": 103984,
      "entry_id": 128406,
      "definition_id": 133212,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103984,
        "node_name": "Feathered Frenzy",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103947
        ],
        "next": [
          103958
        ],
        "entry_id": 128406,
        "entry_max_ranks": 1,
        "definition_id": 133212,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Feathered Frenzy",
        "spell_id": 470943,
        "visible_spell_id": null,
        "icon": "inv_111_hunter_ability_featheredfrenzy",
        "icon_candidates": [
          "inv_111_hunter_ability_featheredfrenzy"
        ]
      },
      "pve_tooltip": "Trueshot sends your Spotting Eagle into a frenzy, instantly applying Spotter's Mark to your target.\nDuring Trueshot, your chance to apply Spotter's Mark is increased by 100%.",
      "pvp_tooltip": "Trueshot sends your Spotting Eagle into a frenzy, instantly applying Spotter's Mark to your target.\nDuring Trueshot, your chance to apply Spotter's Mark is increased by 100%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Master Marksman",
      "spell_id": 260309,
      "node_id": 103974,
      "entry_id": 128396,
      "definition_id": 133202,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103974,
        "node_name": "Master Marksman",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110573,
          103947,
          110574
        ],
        "next": [
          103978
        ],
        "entry_id": 128396,
        "entry_max_ranks": 1,
        "definition_id": 133202,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Master Marksman",
        "spell_id": 260309,
        "visible_spell_id": null,
        "icon": "ability_hunter_mastermarksman",
        "icon_candidates": [
          "ability_hunter_mastermarksman"
        ]
      },
      "pve_tooltip": "Your ranged ability critical strikes cause the target to bleed for an additional 10% of the damage dealt over 6 sec.",
      "pvp_tooltip": "Your ranged ability critical strikes cause the target to bleed for an additional 10% of the damage dealt over 6 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Eagle's Accuracy",
      "spell_id": 473369,
      "node_id": 110691,
      "entry_id": 137506,
      "definition_id": 142266,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110691,
        "node_name": "Eagle's Accuracy",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103955,
          110574
        ],
        "next": [
          103978
        ],
        "entry_id": 137506,
        "entry_max_ranks": 1,
        "definition_id": 142266,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Eagle's Accuracy",
        "spell_id": 473369,
        "visible_spell_id": null,
        "icon": "ability_hunter_silenthunter",
        "icon_candidates": [
          "ability_hunter_silenthunter"
        ]
      },
      "pve_tooltip": "Aimed Shot deals 5% increased damage.\nRapid Fire deals 10% increased damage.",
      "pvp_tooltip": "Aimed Shot deals 5% increased damage.\nRapid Fire deals 10% increased damage.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Unmatched Precision",
      "spell_id": 1232955,
      "node_id": 103950,
      "entry_id": 128370,
      "definition_id": 133176,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103950,
        "node_name": "Unmatched Precision",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 5700,
        "max_ranks": 2,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103985,
          109491,
          110688
        ],
        "next": [
          103987,
          103962
        ],
        "entry_id": 128370,
        "entry_max_ranks": 2,
        "definition_id": 133176,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Unmatched Precision",
        "spell_id": 1232955,
        "visible_spell_id": null,
        "icon": "hunter_pvp_snipershot",
        "icon_candidates": [
          "hunter_pvp_snipershot"
        ]
      },
      "pve_tooltip": "The damage bonus of Precise Shots is increased by an additional 20%.",
      "pvp_tooltip": "The damage bonus of Precise Shots is increased by an additional 20%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "The damage bonus of Precise Shots is increased by an additional 10%.",
          "pvp_tooltip": "The damage bonus of Precise Shots is increased by an additional 10%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "The damage bonus of Precise Shots is increased by an additional 20%.",
          "pvp_tooltip": "The damage bonus of Precise Shots is increased by an additional 20%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Calling the Shots",
      "spell_id": 260404,
      "node_id": 103958,
      "entry_id": 128379,
      "definition_id": 133185,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103958,
        "node_name": "Calling the Shots / Unerring Vision",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103984
        ],
        "next": [
          103962,
          103966,
          103956
        ],
        "entry_id": 128379,
        "entry_max_ranks": 1,
        "definition_id": 133185,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Calling the Shots",
        "spell_id": 260404,
        "visible_spell_id": null,
        "icon": "ability_hunter_assassinate",
        "icon_candidates": [
          "ability_hunter_assassinate"
        ]
      },
      "pve_tooltip": "Trueshot's cooldown is reduced by 30 sec.",
      "pvp_tooltip": "Trueshot's cooldown is reduced by 30 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Unerring Vision",
      "spell_id": 474738,
      "node_id": 103958,
      "entry_id": 132194,
      "definition_id": 136995,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103958,
        "node_name": "Calling the Shots / Unerring Vision",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103984
        ],
        "next": [
          103962,
          103966,
          103956
        ],
        "entry_id": 132194,
        "entry_max_ranks": 1,
        "definition_id": 136995,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Unerring Vision",
        "spell_id": 474738,
        "visible_spell_id": null,
        "icon": "spell_hunter_exoticmunitions_frozen",
        "icon_candidates": [
          "spell_hunter_exoticmunitions_frozen"
        ]
      },
      "pve_tooltip": "Trueshot now increases your critical strike chance by an additional 10% and increases your critical strike damage by an additional 20%.",
      "pvp_tooltip": "Trueshot now increases your critical strike chance by an additional 5% and increases your critical strike damage by an additional 10%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 131,
          "end": 133,
          "old_token": "20",
          "new_token": "10",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        },
        {
          "start": 68,
          "end": 70,
          "old_token": "10",
          "new_token": "5",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "10",
          "new": "5"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "20",
          "new": "10"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 474738,
          "source_spell_id": 474738,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Effect 4 (32)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 474738,
          "source_spell_id": 474738,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Effect 3 (23)",
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Small Game Hunter",
      "spell_id": 459802,
      "node_id": 103978,
      "entry_id": 128400,
      "definition_id": 133206,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103978,
        "node_name": "Small Game Hunter",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 5700,
        "max_ranks": 2,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103974,
          110574,
          110691
        ],
        "next": [
          103956,
          103979
        ],
        "entry_id": 128400,
        "entry_max_ranks": 2,
        "definition_id": 133206,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Small Game Hunter",
        "spell_id": 459802,
        "visible_spell_id": null,
        "icon": "inv_rabbit2_darkmoon",
        "icon_candidates": [
          "inv_rabbit2_darkmoon"
        ]
      },
      "pve_tooltip": "Explosive Shot deals 16% increased damage and Volley deals 24% increased damage.",
      "pvp_tooltip": "Explosive Shot deals 16% increased damage and Volley deals 24% increased damage.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Explosive Shot deals 8% increased damage and Volley deals 12% increased damage.",
          "pvp_tooltip": "Explosive Shot deals 8% increased damage and Volley deals 12% increased damage.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Explosive Shot deals 16% increased damage and Volley deals 24% increased damage.",
          "pvp_tooltip": "Explosive Shot deals 16% increased damage and Volley deals 24% increased damage.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Focused Aim",
      "spell_id": 378767,
      "node_id": 103987,
      "entry_id": 128716,
      "definition_id": 133518,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103987,
        "node_name": "Focused Aim",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103950
        ],
        "next": [
          103952
        ],
        "entry_id": 128716,
        "entry_max_ranks": 1,
        "definition_id": 133518,
        "entry_index": 300,
        "entry_type": "passive",
        "talent_name": "Focused Aim",
        "spell_id": 378767,
        "visible_spell_id": null,
        "icon": "inv_engineering_snipingscope",
        "icon_candidates": [
          "inv_engineering_snipingscope"
        ]
      },
      "pve_tooltip": "Consuming Precise Shots reduces the cooldown of Aimed Shot by 1.00 sec.",
      "pvp_tooltip": "Consuming Precise Shots reduces the cooldown of Aimed Shot by 1.00 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Bulletstorm",
      "spell_id": 389019,
      "node_id": 103962,
      "entry_id": 128384,
      "definition_id": 133190,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103962,
        "node_name": "Bulletstorm",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103958,
          103950
        ],
        "next": [
          107290
        ],
        "entry_id": 128384,
        "entry_max_ranks": 1,
        "definition_id": 133190,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Bulletstorm",
        "spell_id": 389019,
        "visible_spell_id": null,
        "icon": "ability_hunter_markedshot",
        "icon_candidates": [
          "ability_hunter_markedshot"
        ]
      },
      "pve_tooltip": "Rapid Fire increases the damage of your next Aimed Shot by 20%.",
      "pvp_tooltip": "Rapid Fire increases the damage of your next Aimed Shot by 20%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tensile Bowstring",
      "spell_id": 471366,
      "node_id": 103966,
      "entry_id": 128388,
      "definition_id": 133194,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103966,
        "node_name": "Tensile Bowstring",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103958
        ],
        "next": [],
        "entry_id": 128388,
        "entry_max_ranks": 1,
        "definition_id": 133194,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Tensile Bowstring",
        "spell_id": 471366,
        "visible_spell_id": null,
        "icon": "inv_archaeology_70_tauren_stonewoodbow",
        "icon_candidates": [
          "inv_archaeology_70_tauren_stonewoodbow"
        ]
      },
      "pve_tooltip": "Trueshot now also reduces the cast time of Aimed Shot by 40% and reduces the Focus cost of Aimed Shot by 60%.",
      "pvp_tooltip": "Trueshot now also reduces the cast time of Aimed Shot by 40% and reduces the Focus cost of Aimed Shot by 60%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Volley",
      "spell_id": 260243,
      "node_id": 103956,
      "entry_id": 128376,
      "definition_id": 133182,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103956,
        "node_name": "Volley",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103958,
          103978
        ],
        "next": [
          103960
        ],
        "entry_id": 128376,
        "entry_max_ranks": 1,
        "definition_id": 133182,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Volley",
        "spell_id": 260243,
        "visible_spell_id": null,
        "icon": "ability_hunter_rapidkilling",
        "icon_candidates": [
          "ability_hunter_rapidkilling"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n45 sec cooldown\nRain a volley of arrows down over 6 sec, dealing up to [(203.5% of Attack Power) * 12] Physical damage to any enemy in the area, and gain the effects of Trick Shots for as long as Volley is active.",
      "pvp_tooltip": "40 yd range\nInstant\n45 sec cooldown\nRain a volley of arrows down over 6 sec, dealing up to [(193.325% of Attack Power) * 12] Physical damage to any enemy in the area, and gain the effects of Trick Shots for as long as Volley is active.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 93,
          "end": 98,
          "old_token": "203.5",
          "new_token": "193.325",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "203.5",
          "new": "193.325"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.035,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 260243,
          "source_spell_id": 260247,
          "effect_index": 1,
          "effect_text": "School Damage (2): physical (AP mod: 2.035)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            260243,
            260247
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Focus Fire",
      "spell_id": 1277546,
      "node_id": 103979,
      "entry_id": 128401,
      "definition_id": 133207,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103979,
        "node_name": "Focus Fire",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103978
        ],
        "next": [
          104095
        ],
        "entry_id": 128401,
        "entry_max_ranks": 1,
        "definition_id": 133207,
        "entry_index": 0,
        "entry_type": "passive",
        "talent_name": "Focus Fire",
        "spell_id": 1277546,
        "visible_spell_id": null,
        "icon": "ability_hunter_focusfire",
        "icon_candidates": [
          "ability_hunter_focusfire"
        ]
      },
      "pve_tooltip": "When Surging Shots resets the cooldown of Rapid Fire, the damage of your next Rapid Fire is increased by 20%.",
      "pvp_tooltip": "When Surging Shots resets the cooldown of Rapid Fire, the damage of your next Rapid Fire is increased by 20%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Windrunner Quiver",
      "spell_id": 473523,
      "node_id": 103952,
      "entry_id": 128372,
      "definition_id": 133178,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103952,
        "node_name": "Windrunner Quiver",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103987
        ],
        "next": [],
        "entry_id": 128372,
        "entry_max_ranks": 1,
        "definition_id": 133178,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Windrunner Quiver",
        "spell_id": 473523,
        "visible_spell_id": null,
        "icon": "inv_quiver_1h_hunter_c_01_green",
        "icon_candidates": [
          "inv_quiver_1h_hunter_c_01_green"
        ]
      },
      "pve_tooltip": "Rapid Fire damage increased by 10%.\nRapid Fire has a 30% chance to grant the Lock and Load effect.",
      "pvp_tooltip": "Rapid Fire damage increased by 10%.\nRapid Fire has a 30% chance to grant the Lock and Load effect.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Accuracy By Volume",
      "spell_id": 471428,
      "node_id": 107290,
      "entry_id": 132195,
      "definition_id": 136996,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 107290,
        "node_name": "Accuracy By Volume",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103962
        ],
        "next": [],
        "entry_id": 132195,
        "entry_max_ranks": 1,
        "definition_id": 136996,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Accuracy By Volume",
        "spell_id": 471428,
        "visible_spell_id": null,
        "icon": "inv12_ability_hunter_fierymunitions",
        "icon_candidates": [
          "inv12_ability_hunter_fierymunitions"
        ]
      },
      "pve_tooltip": "Bulletstorm now affects 1 additional Aimed Shot.",
      "pvp_tooltip": "Bulletstorm now affects 1 additional Aimed Shot.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Salvo",
      "spell_id": 400456,
      "node_id": 103960,
      "entry_id": 128381,
      "definition_id": 133187,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103960,
        "node_name": "Salvo",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103956
        ],
        "next": [],
        "entry_id": 128381,
        "entry_max_ranks": 1,
        "definition_id": 133187,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Salvo",
        "spell_id": 400456,
        "visible_spell_id": null,
        "icon": "spell_hunter_exoticmunitions_incendiary",
        "icon_candidates": [
          "spell_hunter_exoticmunitions_incendiary"
        ]
      },
      "pve_tooltip": "Volley now also applies Explosive Shot to up to 2 targets hit.\nExplosive Shot\nFires an explosive shot at your target that lasts for 3 sec. Every 1 sec the target burns for (337.7% of Attack Power) Fire damage and explode, dealing 50% of the damage to all enemies within 8 yds. Deals reduced damage beyond 5 targets.",
      "pvp_tooltip": "Volley now also applies Explosive Shot to up to 2 targets hit.\nExplosive Shot\nFires an explosive shot at your target that lasts for 3 sec. Every 1 sec the target burns for (337.7% of Attack Power) Fire damage and explode, dealing 50% of the damage to all enemies within 8 yds. Deals reduced damage beyond 5 targets.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Blood Fletching",
      "spell_id": 1319011,
      "node_id": 104095,
      "entry_id": 128609,
      "definition_id": 133412,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 104095,
        "node_name": "Blood Fletching",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103979
        ],
        "next": [],
        "entry_id": 128609,
        "entry_max_ranks": 1,
        "definition_id": 133412,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Blood Fletching",
        "spell_id": 1319011,
        "visible_spell_id": null,
        "icon": "ability_revendreth_hunter",
        "icon_candidates": [
          "ability_revendreth_hunter"
        ]
      },
      "pve_tooltip": "Aimed Shot critical strikes now cause the Master Marksman bleed effect at 20% of damage dealt. For 4 sec after a critical Aimed Shot, the target will take an additional (45% of Attack Power) Bleed damage any time your abilities damage that target.",
      "pvp_tooltip": "Aimed Shot critical strikes now cause the Master Marksman bleed effect at 20% of damage dealt. For 4 sec after a critical Aimed Shot, the target will take an additional (45% of Attack Power) Bleed damage any time your abilities damage that target.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Take Aim",
      "spell_id": 1273132,
      "node_id": 110430,
      "entry_id": 137058,
      "definition_id": 141821,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110430,
        "node_name": "Take Aim / Take Aim / Take Aim",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137058,
        "entry_max_ranks": 1,
        "definition_id": 141821,
        "entry_index": 100,
        "entry_type": "tierrank",
        "talent_name": "Take Aim",
        "spell_id": 1273132,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_hunter_deadlyinsight",
        "icon_candidates": [
          "inv12_apextalent_hunter_deadlyinsight"
        ]
      },
      "pve_tooltip": "Rapid Fire damage increased by 25%.\nEach shot fired from Rapid Fire reduces the cooldown of Aimed Shot by 0.50 sec.",
      "pvp_tooltip": "Rapid Fire damage increased by 25%.\nEach shot fired from Rapid Fire reduces the cooldown of Aimed Shot by 0.50 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Take Aim",
      "spell_id": 1273129,
      "node_id": 110430,
      "entry_id": 137057,
      "definition_id": 141820,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110430,
        "node_name": "Take Aim / Take Aim / Take Aim",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137057,
        "entry_max_ranks": 2,
        "definition_id": 141820,
        "entry_index": 200,
        "entry_type": "tierrank",
        "talent_name": "Take Aim",
        "spell_id": 1273129,
        "visible_spell_id": null,
        "icon": "ability_hunter_wildquiver",
        "icon_candidates": [
          "ability_hunter_wildquiver"
        ]
      },
      "pve_tooltip": "The critical damage of your abilities is increased by 10%.\nThe damage of your ranged abilities is increased by 6%.",
      "pvp_tooltip": "The critical damage of your abilities is increased by 10%.\nThe damage of your ranged abilities is increased by 6%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "The critical damage of your abilities is increased by 5%.\nThe damage of your ranged abilities is increased by 3%.",
          "pvp_tooltip": "The critical damage of your abilities is increased by 5%.\nThe damage of your ranged abilities is increased by 3%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "The critical damage of your abilities is increased by 10%.\nThe damage of your ranged abilities is increased by 6%.",
          "pvp_tooltip": "The critical damage of your abilities is increased by 10%.\nThe damage of your ranged abilities is increased by 6%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Take Aim",
      "spell_id": 1273128,
      "node_id": 110430,
      "entry_id": 137056,
      "definition_id": 141819,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110430,
        "node_name": "Take Aim / Take Aim / Take Aim",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137056,
        "entry_max_ranks": 1,
        "definition_id": 141819,
        "entry_index": 300,
        "entry_type": "tierrank",
        "talent_name": "Take Aim",
        "spell_id": 1273128,
        "visible_spell_id": null,
        "icon": "inv_spear_07",
        "icon_candidates": [
          "inv_spear_07"
        ]
      },
      "pve_tooltip": "Spotter's Mark now also increases the damage of your next Rapid Fire against the target by 20%.",
      "pvp_tooltip": "Spotter's Mark now also increases the damage of your next Rapid Fire against the target by 20%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1273128,
          "source_spell_id": 466872,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% from Caster's Spells (271)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1273128,
            466872
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Black Arrow",
      "spell_id": 466932,
      "node_id": 94987,
      "entry_id": 117584,
      "definition_id": 122596,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94987,
        "node_name": "Black Arrow",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          94961,
          94968,
          94974,
          109801
        ],
        "entry_id": 117584,
        "entry_max_ranks": 1,
        "definition_id": 122596,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Black Arrow",
        "spell_id": 466932,
        "visible_spell_id": null,
        "icon": "inv_ability_darkrangerhunter_blackarrow",
        "icon_candidates": [
          "inv_ability_darkrangerhunter_blackarrow"
        ]
      },
      "pve_tooltip": "Your Kill Shot is replaced with Black Arrow.\nBlack Arrow\nYou attempt to finish off a wounded target, dealing (348.4% of Attack Power) Shadow damage and (400% of Attack Power) Shadow damage over 8 sec. Only usable on enemies above 80% health or below 20% health.",
      "pvp_tooltip": "Your Kill Shot is replaced with Black Arrow.\nBlack Arrow\nYou attempt to finish off a wounded target, dealing (463.372% of Attack Power) Shadow damage and (400% of Attack Power) Shadow damage over 8 sec. Only usable on enemies above 80% health or below 20% health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 110,
          "end": 115,
          "old_token": "348.4",
          "new_token": "463.372",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "attack_power_coefficient",
          "old": 400.0,
          "new": 560.0,
          "full_tooltip_match_count": 1
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "348.4",
          "new": "463.372"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026",
          "hotfix_date": "2026-10-27",
          "hotfix_text": "Dark Ranger: Black Arrow damage increased by 40% in PvP combat.",
          "reason": "RELATIVE_HOTFIX_EVIDENCE",
          "evidence": {
            "source": "aura_rule",
            "factor": 1.4,
            "expected_factor": 1.4,
            "effect_index": 1,
            "source_spell_id": 466930
          }
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.484,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 466932,
          "source_spell_id": 466930,
          "effect_index": 1,
          "effect_text": "School Damage (2): shadow (AP mod: 3.484)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 1.3299999999999998,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            466932,
            466930
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1315650,
              "amount_kind": "direct",
              "value_pct": 40.0,
              "factor": 1.4,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.5,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 466932,
          "source_spell_id": 468572,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Periodic Damage (3): shadow every 1 seconds (AP mod: 0.5)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "periodic",
          "aura_factor": 1.4,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            466932,
            466930,
            468572
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1315651,
              "amount_kind": "periodic",
              "value_pct": 40.0,
              "factor": 1.4,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Sentinel",
      "spell_id": 1253599,
      "node_id": 94976,
      "entry_id": 117573,
      "definition_id": 122585,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94976,
        "node_name": "Sentinel",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          94989,
          94973,
          94981,
          109807
        ],
        "entry_id": 117573,
        "entry_max_ranks": 1,
        "definition_id": 122585,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sentinel",
        "spell_id": 1253599,
        "visible_spell_id": null,
        "icon": "inv_ability_sentinelhunter_lunarstorm",
        "icon_candidates": [
          "inv_ability_sentinelhunter_lunarstorm"
        ]
      },
      "pve_tooltip": "Your Eagle is replaced with a Sentinel Owl that applies an enhanced Sentinel's Mark.\nSentinel's Mark\nYour next Aimed Shot deals 20% increased direct damage to the marked target.",
      "pvp_tooltip": "Your Eagle is replaced with a Sentinel Owl that applies an enhanced Sentinel's Mark.\nSentinel's Mark\nYour next Aimed Shot deals 20% increased direct damage to the marked target.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Bleak Arrows",
      "spell_id": 467749,
      "node_id": 94961,
      "entry_id": 117558,
      "definition_id": 122570,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94961,
        "node_name": "Bleak Arrows",
        "node_type": "single",
        "pos_x": 7200,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94987
        ],
        "next": [
          94986
        ],
        "entry_id": 117558,
        "entry_max_ranks": 1,
        "definition_id": 122570,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Bleak Arrows",
        "spell_id": 467749,
        "visible_spell_id": null,
        "icon": "inv_quiver_1h_mawraid_d_01",
        "icon_candidates": [
          "inv_quiver_1h_mawraid_d_01"
        ]
      },
      "pve_tooltip": "Your auto shot now deals Shadow damage, allowing it to bypass armor.\nAuto shot damage increased by 100%.",
      "pvp_tooltip": "Your auto shot now deals Shadow damage, allowing it to bypass armor.\nAuto shot damage increased by 100%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Soul Drinker",
      "spell_id": 469638,
      "node_id": 94968,
      "entry_id": 117565,
      "definition_id": 122577,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94968,
        "node_name": "Soul Drinker",
        "node_type": "single",
        "pos_x": 7800,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94987
        ],
        "next": [
          94959
        ],
        "entry_id": 117565,
        "entry_max_ranks": 1,
        "definition_id": 122577,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Soul Drinker",
        "spell_id": 469638,
        "visible_spell_id": null,
        "icon": "ability_warlock_soulsiphon",
        "icon_candidates": [
          "ability_warlock_soulsiphon"
        ]
      },
      "pve_tooltip": "Aimed Shot's chance to grant Deathblow is increased by 10%. Rapid Fire has a 100% chance to grant Deathblow.\nDeathblow\nThe cooldown of is reset. Your next can be used on any target, regardless of their current health.",
      "pvp_tooltip": "Aimed Shot's chance to grant Deathblow is increased by 10%. Rapid Fire has a 100% chance to grant Deathblow.\nDeathblow\nThe cooldown of is reset. Your next can be used on any target, regardless of their current health.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Bleak Powder",
      "spell_id": 467911,
      "node_id": 94974,
      "entry_id": 117571,
      "definition_id": 122583,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94974,
        "node_name": "Bleak Powder",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94987
        ],
        "next": [
          94960
        ],
        "entry_id": 117571,
        "entry_max_ranks": 1,
        "definition_id": 122583,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Bleak Powder",
        "spell_id": 467911,
        "visible_spell_id": null,
        "icon": "inv_misc_powder_tin",
        "icon_candidates": [
          "inv_misc_powder_tin"
        ]
      },
      "pve_tooltip": "Black Arrow now explodes in a cloud of shadow and sulfur on impact, dealing (250% of Attack Power) Shadow damage to all enemies within an 8 yd cone behind the target. Damage reduced beyond 8 targets.\n(700ms cooldown)",
      "pvp_tooltip": "Black Arrow now explodes in a cloud of shadow and sulfur on impact, dealing (237.5% of Attack Power) Shadow damage to all enemies within an 8 yd cone behind the target. Damage reduced beyond 8 targets.\n(700ms cooldown)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 77,
          "end": 80,
          "old_token": "250",
          "new_token": "237.5",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "250",
          "new": "237.5"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.5,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 467911,
          "source_spell_id": 467914,
          "effect_index": 1,
          "effect_text": "School Damage (2): shadow (AP mod: 2.5)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            467911,
            467914
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Corpsecaller",
      "spell_id": 1264289,
      "node_id": 109801,
      "entry_id": 136059,
      "definition_id": 140814,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 109801,
        "node_name": "Corpsecaller",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94987
        ],
        "next": [
          109800
        ],
        "entry_id": 136059,
        "entry_max_ranks": 1,
        "definition_id": 140814,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Corpsecaller",
        "spell_id": 1264289,
        "visible_spell_id": null,
        "icon": "ability_fiegndead",
        "icon_candidates": [
          "ability_fiegndead"
        ]
      },
      "pve_tooltip": "Approximately 0.5 procs per minute\nBlack Arrow's periodic damage has a small chance to rouse the dead, summoning a Dark Minion to fight alongside you for 20 sec.",
      "pvp_tooltip": "Approximately 0.5 procs per minute\nBlack Arrow's periodic damage has a small chance to rouse the dead, summoning a Dark Minion to fight alongside you for 20 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Don't Look Back",
      "spell_id": 450373,
      "node_id": 94989,
      "entry_id": 117586,
      "definition_id": 122598,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94989,
        "node_name": "Don't Look Back",
        "node_type": "single",
        "pos_x": 7200,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94976
        ],
        "next": [
          94958
        ],
        "entry_id": 117586,
        "entry_max_ranks": 1,
        "definition_id": 122598,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Don't Look Back",
        "spell_id": 450373,
        "visible_spell_id": null,
        "icon": "ability_racial_forceshield",
        "icon_candidates": [
          "ability_racial_forceshield"
        ]
      },
      "pve_tooltip": "Consuming Sentinel's Mark grants you an absorb shield equal to 10.0% of your maximum health.",
      "pvp_tooltip": "Consuming Sentinel's Mark grants you an absorb shield equal to 5% of your maximum health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 63,
          "end": 67,
          "old_token": "10.0",
          "new_token": "5",
          "kind": "ordinary_value",
          "effect_indexes": [
            1,
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1,
            2
          ],
          "status": "APPLIED",
          "kind": "ordinary_value",
          "old": "10.0",
          "new": "5"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 450373,
          "source_spell_id": 450373,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc_generated",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 450373,
          "source_spell_id": 450373,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc_generated",
            "drustvar",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Moon's Blessing",
      "spell_id": 1253825,
      "node_id": 94973,
      "entry_id": 117570,
      "definition_id": 122582,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94973,
        "node_name": "Moon's Blessing",
        "node_type": "single",
        "pos_x": 7800,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94976
        ],
        "next": [
          94990
        ],
        "entry_id": 117570,
        "entry_max_ranks": 1,
        "definition_id": 122582,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Moon's Blessing",
        "spell_id": 1253825,
        "visible_spell_id": null,
        "icon": "spell_druid_lunarinspiration",
        "icon_candidates": [
          "spell_druid_lunarinspiration"
        ]
      },
      "pve_tooltip": "Consuming Precise Shots has a 10% increased chance to summon your Sentinel Owl.\nWhen your Sentinel Owl applies Sentinel's Mark, reduce the cooldown of Aimed Shot by 1.0 sec.",
      "pvp_tooltip": "Consuming Precise Shots has a 10% increased chance to summon your Sentinel Owl.\nWhen your Sentinel Owl applies Sentinel's Mark, reduce the cooldown of Aimed Shot by 1.0 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Sanctified Armaments",
      "spell_id": 1253831,
      "node_id": 94981,
      "entry_id": 117578,
      "definition_id": 122590,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94981,
        "node_name": "Sanctified Armaments",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94976
        ],
        "next": [
          94971
        ],
        "entry_id": 117578,
        "entry_max_ranks": 1,
        "definition_id": 122590,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sanctified Armaments",
        "spell_id": 1253831,
        "visible_spell_id": null,
        "icon": "inv_polearm_2h_arakkoa_c_01",
        "icon_candidates": [
          "inv_polearm_2h_arakkoa_c_01"
        ]
      },
      "pve_tooltip": "An additional 25% of Rapid Fire's damage is dealt as Arcane damage over 6 sec.",
      "pvp_tooltip": "An additional 25% of Rapid Fire's damage is dealt as Arcane damage over 6 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Moonlight Chakram",
      "spell_id": 1264902,
      "node_id": 109807,
      "entry_id": 136065,
      "definition_id": 140820,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 109807,
        "node_name": "Moonlight Chakram",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94976
        ],
        "next": [
          110028
        ],
        "entry_id": 136065,
        "entry_max_ranks": 1,
        "definition_id": 140820,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Moonlight Chakram",
        "spell_id": 1264902,
        "visible_spell_id": null,
        "icon": "inv_ability_hunter_deathchakram",
        "icon_candidates": [
          "inv_ability_hunter_deathchakram"
        ]
      },
      "pve_tooltip": "For 15 sec after casting Trueshot, Trueshot is replaced with Moonlight Chakram.\nMoonlight Chakram\nThrow a chakram blessed with moonlight at your current target that will rapidly deal (284.4% of Attack Power) Physical damage 7 times, bouncing to other targets if they are nearby.\n(1s cooldown)",
      "pvp_tooltip": "For 15 sec after casting Trueshot, Trueshot is replaced with Moonlight Chakram.\nMoonlight Chakram\nThrow a chakram blessed with moonlight at your current target that will rapidly deal (160.7571% of Attack Power) Physical damage 7 times, bouncing to other targets if they are nearby.\n(1s cooldown)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 184,
          "end": 189,
          "old_token": "284.4",
          "new_token": "160.7571",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "284.4",
          "new": "160.7571"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 1264902,
          "source_spell_id": 1266081,
          "effect_index": 1,
          "effect_text": "School Damage (2): physical (AP mod: 2.844)",
          "base_value": null,
          "spell_pvp_multiplier": 0.595,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264902,
            1264949,
            1266081
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1264902,
          "source_spell_id": 459753,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Periodic Damage (3): physical every 1 seconds (AP mod: 1)",
          "base_value": null,
          "spell_pvp_multiplier": 0.7,
          "amount_kind": "periodic",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.7,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264902,
            1264946,
            459730,
            459753
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Ebon Bowstring",
      "spell_id": 467897,
      "node_id": 94986,
      "entry_id": 117583,
      "definition_id": 122595,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94986,
        "node_name": "Ebon Bowstring / Through the Eyes",
        "node_type": "choice",
        "pos_x": 7200,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94961
        ],
        "next": [
          94983
        ],
        "entry_id": 117583,
        "entry_max_ranks": 1,
        "definition_id": 122595,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Ebon Bowstring",
        "spell_id": 467897,
        "visible_spell_id": null,
        "icon": "inv_10_tailoring_craftingoptionalreagent_enhancedspellthread_color4",
        "icon_candidates": [
          "inv_10_tailoring_craftingoptionalreagent_enhancedspellthread_color4"
        ]
      },
      "pve_tooltip": "Casting Black Arrow has a 15% chance to grant Deathblow.\nDeathblow\nThe cooldown of is reset. Your next can be used on any target, regardless of their current health.",
      "pvp_tooltip": "Casting Black Arrow has a 15% chance to grant Deathblow.\nDeathblow\nThe cooldown of is reset. Your next can be used on any target, regardless of their current health.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Through the Eyes",
      "spell_id": 1277565,
      "node_id": 94986,
      "entry_id": 136742,
      "definition_id": 141514,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94986,
        "node_name": "Ebon Bowstring / Through the Eyes",
        "node_type": "choice",
        "pos_x": 7200,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94961
        ],
        "next": [
          94983
        ],
        "entry_id": 136742,
        "entry_max_ranks": 1,
        "definition_id": 141514,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Through the Eyes",
        "spell_id": 1277565,
        "visible_spell_id": null,
        "icon": "ability_cheapshot",
        "icon_candidates": [
          "ability_cheapshot"
        ]
      },
      "pve_tooltip": "Black Arrow damage increased by 10%.",
      "pvp_tooltip": "Black Arrow damage increased by 10%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Smoke Screen",
      "spell_id": 430709,
      "node_id": 94959,
      "entry_id": 123779,
      "definition_id": 128617,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94959,
        "node_name": "Smoke Screen",
        "node_type": "single",
        "pos_x": 7800,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94968
        ],
        "next": [
          94957
        ],
        "entry_id": 123779,
        "entry_max_ranks": 1,
        "definition_id": 128617,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Smoke Screen",
        "spell_id": 430709,
        "visible_spell_id": null,
        "icon": "spell_warlock_demonsoul",
        "icon_candidates": [
          "spell_warlock_demonsoul"
        ]
      },
      "pve_tooltip": "Exhilaration grants you 3 sec of Survival of the Fittest.\nSurvival of the Fittest activates Exhilaration at 50% effectiveness.",
      "pvp_tooltip": "Exhilaration grants you 3 sec of Survival of the Fittest.\nSurvival of the Fittest activates Exhilaration at 50% effectiveness.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Dark Chains",
      "spell_id": 430712,
      "node_id": 94960,
      "entry_id": 117557,
      "definition_id": 122569,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94960,
        "node_name": "Dark Chains / Shadow Dagger",
        "node_type": "choice",
        "pos_x": 8400,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94974
        ],
        "next": [
          94982
        ],
        "entry_id": 117557,
        "entry_max_ranks": 1,
        "definition_id": 122569,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Dark Chains",
        "spell_id": 430712,
        "visible_spell_id": null,
        "icon": "inv_belt_44c",
        "icon_candidates": [
          "inv_belt_44c"
        ]
      },
      "pve_tooltip": "While in combat, Disengage will chain the closest target to the ground, causing them to move 40% slower until they move 8 yards away.",
      "pvp_tooltip": "While in combat, Disengage will chain the closest target to the ground, causing them to move 30% slower until they move 8 yards away.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 93,
          "end": 95,
          "old_token": "40",
          "new_token": "30",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "40",
          "new": "30"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 430712,
          "source_spell_id": 442396,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.75,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": -30.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            430712,
            442396
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Shadow Dagger",
      "spell_id": 467741,
      "node_id": 94960,
      "entry_id": 128219,
      "definition_id": 133026,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94960,
        "node_name": "Dark Chains / Shadow Dagger",
        "node_type": "choice",
        "pos_x": 8400,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94974
        ],
        "next": [
          94982
        ],
        "entry_id": 128219,
        "entry_max_ranks": 1,
        "definition_id": 133026,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Shadow Dagger",
        "spell_id": 467741,
        "visible_spell_id": null,
        "icon": "ability_throw",
        "icon_candidates": [
          "ability_throw"
        ]
      },
      "pve_tooltip": "While in combat, Disengage releases a fan of shadow daggers, dealing (0.5% of Attack Power) Shadow damage per second and reducing affected target's movement speed by 30% for 6 sec.",
      "pvp_tooltip": "While in combat, Disengage releases a fan of shadow daggers, dealing (0.5% of Attack Power) Shadow damage per second and reducing affected target's movement speed by 20% for 6 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 166,
          "end": 168,
          "old_token": "30",
          "new_token": "20",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "30",
          "new": "20"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 467741,
          "source_spell_id": 467745,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.666667,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": -20.00001,
          "is_final_pvp_modified": true,
          "dependency_path": [
            467741,
            467745
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Wailing Dead",
      "spell_id": 1264290,
      "node_id": 109800,
      "entry_id": 136058,
      "definition_id": 140813,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 109800,
        "node_name": "Wailing Dead",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109801
        ],
        "next": [
          109799
        ],
        "entry_id": 136058,
        "entry_max_ranks": 1,
        "definition_id": 140813,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Wailing Dead",
        "spell_id": 1264290,
        "visible_spell_id": null,
        "icon": "ability_deathknight_summongargoyle",
        "icon_candidates": [
          "ability_deathknight_summongargoyle"
        ]
      },
      "pve_tooltip": "Trueshot summons a Dark Minion.\nFor 15 sec after casting Trueshot, Trueshot is replaced with Wailing Arrow.\nWailing Arrow\nFire an enchanted arrow, dealing (1400% of Attack Power) Shadow damage to your target and an additional (700% of Attack Power) Shadow damage to all enemies within 8 yds of your target. Non-Player targets struck by a Wailing Arrow have their spellcasting interrupted and are silenced for 1 sec.\nGrants Deathblow.\n(1s cooldown)",
      "pvp_tooltip": "Trueshot summons a Dark Minion.\nFor 15 sec after casting Trueshot, Trueshot is replaced with Wailing Arrow.\nWailing Arrow\nFire an enchanted arrow, dealing (1330% of Attack Power) Shadow damage to your target and an additional (665% of Attack Power) Shadow damage to all enemies within 8 yds of your target. Non-Player targets struck by a Wailing Arrow have their spellcasting interrupted and are silenced for 1 sec.\nGrants Deathblow.\n(1s cooldown)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 156,
          "end": 160,
          "old_token": "1400",
          "new_token": "1330",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 227,
          "end": 230,
          "old_token": "700",
          "new_token": "665",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "1400",
          "new": "1330"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "700",
          "new": "665"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 14.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 1264290,
          "source_spell_id": 392058,
          "effect_index": 1,
          "effect_text": "School Damage (2): shadow (AP mod: 14)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264290,
            392060,
            392058
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 7.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 1264290,
          "source_spell_id": 392058,
          "effect_index": 2,
          "effect_text": "School Damage (2): shadow (AP mod: 7)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264290,
            392060,
            392058
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Stargazer",
      "spell_id": 1253751,
      "node_id": 94958,
      "entry_id": 117555,
      "definition_id": 122567,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94958,
        "node_name": "Stargazer / Open Fire",
        "node_type": "choice",
        "pos_x": 7200,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94989
        ],
        "next": [
          94970
        ],
        "entry_id": 117555,
        "entry_max_ranks": 1,
        "definition_id": 122567,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Stargazer",
        "spell_id": 1253751,
        "visible_spell_id": null,
        "icon": "icon_7fx_nightborn_astromancer_blue",
        "icon_candidates": [
          "icon_7fx_nightborn_astromancer_blue"
        ]
      },
      "pve_tooltip": "Consuming Precise Shots grants 2% increased critical strike damage for 10 sec. Multiple applications may overlap.",
      "pvp_tooltip": "Consuming Precise Shots grants 2% increased critical strike damage for 10 sec. Multiple applications may overlap.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Open Fire",
      "spell_id": 1253807,
      "node_id": 94958,
      "entry_id": 135589,
      "definition_id": 140345,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94958,
        "node_name": "Stargazer / Open Fire",
        "node_type": "choice",
        "pos_x": 7200,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94989
        ],
        "next": [
          94970
        ],
        "entry_id": 135589,
        "entry_max_ranks": 1,
        "definition_id": 140345,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Open Fire",
        "spell_id": 1253807,
        "visible_spell_id": null,
        "icon": "spell_fire_flare",
        "icon_candidates": [
          "spell_fire_flare"
        ]
      },
      "pve_tooltip": "Volley damage increased by 25%.",
      "pvp_tooltip": "Volley damage increased by 25%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Can't Miss, Won't Miss",
      "spell_id": 1253830,
      "node_id": 94990,
      "entry_id": 117587,
      "definition_id": 122599,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94990,
        "node_name": "Can't Miss, Won't Miss",
        "node_type": "single",
        "pos_x": 7800,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94973
        ],
        "next": [
          94965
        ],
        "entry_id": 117587,
        "entry_max_ranks": 1,
        "definition_id": 122599,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Can't Miss, Won't Miss",
        "spell_id": 1253830,
        "visible_spell_id": null,
        "icon": "ability_hunter_aimedshot",
        "icon_candidates": [
          "ability_hunter_aimedshot"
        ]
      },
      "pve_tooltip": "Precise Shots damage bonus increased by 10%.\nTrueshot duration increased by 2 sec.",
      "pvp_tooltip": "Precise Shots damage bonus increased by 10%.\nTrueshot duration increased by 2 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Invigorating Pulse",
      "spell_id": 450379,
      "node_id": 94971,
      "entry_id": 117568,
      "definition_id": 122580,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94971,
        "node_name": "Invigorating Pulse",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94981
        ],
        "next": [
          94980
        ],
        "entry_id": 117568,
        "entry_max_ranks": 1,
        "definition_id": 122580,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Invigorating Pulse",
        "spell_id": 450379,
        "visible_spell_id": null,
        "icon": "ability_mage_netherwindpresence",
        "icon_candidates": [
          "ability_mage_netherwindpresence"
        ]
      },
      "pve_tooltip": "Steady Shot grants an additional 5 Focus and its damage is increased by 20%.\nMaximum Focus increased by 25.",
      "pvp_tooltip": "Steady Shot grants an additional 5 Focus and its damage is increased by 20%.\nMaximum Focus increased by 25.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Twilight Requiem",
      "spell_id": 1264904,
      "node_id": 110028,
      "entry_id": 136522,
      "definition_id": 141295,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 110028,
        "node_name": "Twilight Requiem / Stalk and Strike",
        "node_type": "choice",
        "pos_x": 9000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109807
        ],
        "next": [
          109805
        ],
        "entry_id": 136522,
        "entry_max_ranks": 1,
        "definition_id": 141295,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Twilight Requiem",
        "spell_id": 1264904,
        "visible_spell_id": null,
        "icon": "spell_nature_moonglow",
        "icon_candidates": [
          "spell_nature_moonglow"
        ]
      },
      "pve_tooltip": "When your Moonlight Chakram expires, it summons an explosion of moonlight, dealing (200% of Attack Power) Arcane damage to nearby enemies. Damage reduced beyond 8 targets.",
      "pvp_tooltip": "When your Moonlight Chakram expires, it summons an explosion of moonlight, dealing (190% of Attack Power) Arcane damage to nearby enemies. Damage reduced beyond 8 targets.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 84,
          "end": 87,
          "old_token": "200",
          "new_token": "190",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "200",
          "new": "190"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1264904,
          "source_spell_id": 1266096,
          "effect_index": 1,
          "effect_text": "School Damage (2): arcane (AP mod: 2)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264904,
            1266096
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Stalk and Strike",
      "spell_id": 1266069,
      "node_id": 110028,
      "entry_id": 136521,
      "definition_id": 141294,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 110028,
        "node_name": "Twilight Requiem / Stalk and Strike",
        "node_type": "choice",
        "pos_x": 9000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109807
        ],
        "next": [
          109805
        ],
        "entry_id": 136521,
        "entry_max_ranks": 1,
        "definition_id": 141294,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Stalk and Strike",
        "spell_id": 1266069,
        "visible_spell_id": null,
        "icon": "ability_ambush",
        "icon_candidates": [
          "ability_ambush"
        ]
      },
      "pve_tooltip": "Throwing your Moonlight Chakram grants you Lock and Load.",
      "pvp_tooltip": "Throwing your Moonlight Chakram grants you Lock and Load.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Blighted Quiver",
      "spell_id": 1264291,
      "node_id": 94983,
      "entry_id": 128238,
      "definition_id": 133045,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94983,
        "node_name": "Blighted Quiver",
        "node_type": "single",
        "pos_x": 7200,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94986
        ],
        "next": [
          94993
        ],
        "entry_id": 128238,
        "entry_max_ranks": 1,
        "definition_id": 133045,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Blighted Quiver",
        "spell_id": 1264291,
        "visible_spell_id": null,
        "icon": "inv_quiver_1h_sylvanas_d_01",
        "icon_candidates": [
          "inv_quiver_1h_sylvanas_d_01"
        ]
      },
      "pve_tooltip": "You fire 2 additional Black Arrows during Withering Fire's barrage.\nTrick Shots damage bonus increased by 10%. Aspect of the Hydra's damage bonus increased by 12%.",
      "pvp_tooltip": "You fire 2 additional Black Arrows during Withering Fire's barrage.\nTrick Shots damage bonus increased by 10%. Aspect of the Hydra's damage bonus increased by 12%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Banshee's Mark",
      "spell_id": 467902,
      "node_id": 94957,
      "entry_id": 117554,
      "definition_id": 122566,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94957,
        "node_name": "Banshee's Mark / The Bell Tolls",
        "node_type": "choice",
        "pos_x": 7800,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94959
        ],
        "next": [
          94993
        ],
        "entry_id": 117554,
        "entry_max_ranks": 1,
        "definition_id": 122566,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Banshee's Mark",
        "spell_id": 467902,
        "visible_spell_id": null,
        "icon": "achievement_leader_sylvanas",
        "icon_candidates": [
          "achievement_leader_sylvanas"
        ]
      },
      "pve_tooltip": "Black Arrow and Bleak Powder critical strike damage increased by 10%.",
      "pvp_tooltip": "Black Arrow and Bleak Powder critical strike damage increased by 10%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "The Bell Tolls",
      "spell_id": 467644,
      "node_id": 94957,
      "entry_id": 136231,
      "definition_id": 141004,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94957,
        "node_name": "Banshee's Mark / The Bell Tolls",
        "node_type": "choice",
        "pos_x": 7800,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94959
        ],
        "next": [
          94993
        ],
        "entry_id": 136231,
        "entry_max_ranks": 1,
        "definition_id": 141004,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "The Bell Tolls",
        "spell_id": 467644,
        "visible_spell_id": null,
        "icon": "spell_shadow_animatedead",
        "icon_candidates": [
          "spell_shadow_animatedead"
        ]
      },
      "pve_tooltip": "Critical strike chance increased by 3%.\nDark Minion damage increased by 10%.",
      "pvp_tooltip": "Critical strike chance increased by 3%.\nDark Minion damage increased by 10%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Umbral Reach",
      "spell_id": 1235397,
      "node_id": 94982,
      "entry_id": 132888,
      "definition_id": 137674,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94982,
        "node_name": "Umbral Reach",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94960
        ],
        "next": [
          94993
        ],
        "entry_id": 132888,
        "entry_max_ranks": 1,
        "definition_id": 137674,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Umbral Reach",
        "spell_id": 1235397,
        "visible_spell_id": null,
        "icon": "spell_deathknight_strangulate",
        "icon_candidates": [
          "spell_deathknight_strangulate"
        ]
      },
      "pve_tooltip": "Bleak Powder now applies Black Arrow's periodic effect to all enemies it damages.\nIf Bleak Powder damages 2 or more enemies, gain Trick Shots if talented.",
      "pvp_tooltip": "Bleak Powder now applies Black Arrow's periodic effect to all enemies it damages.\nIf Bleak Powder damages 2 or more enemies, gain Trick Shots if talented.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Pact of the Hollow",
      "spell_id": 1264690,
      "node_id": 109799,
      "entry_id": 136057,
      "definition_id": 140812,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 109799,
        "node_name": "Pact of the Hollow",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109800
        ],
        "next": [
          94993
        ],
        "entry_id": 136057,
        "entry_max_ranks": 1,
        "definition_id": 140812,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Pact of the Hollow",
        "spell_id": 1264690,
        "visible_spell_id": null,
        "icon": "ability_creature_cursed_03",
        "icon_candidates": [
          "ability_creature_cursed_03"
        ]
      },
      "pve_tooltip": "Aimed Shot causes your Dark Minion to fire a Blighted Arrow, dealing (500% of Attack Power) Shadow damage to up to 8 nearby enemies.",
      "pvp_tooltip": "Aimed Shot causes your Dark Minion to fire a Blighted Arrow, dealing (500% of Attack Power) Shadow damage to up to 8 nearby enemies.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Arcane Talons",
      "spell_id": 1253846,
      "node_id": 94970,
      "entry_id": 117567,
      "definition_id": 122579,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94970,
        "node_name": "Arcane Talons",
        "node_type": "single",
        "pos_x": 7200,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94958
        ],
        "next": [
          94978
        ],
        "entry_id": 117567,
        "entry_max_ranks": 1,
        "definition_id": 122579,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Arcane Talons",
        "spell_id": 1253846,
        "visible_spell_id": null,
        "icon": "inv_10_specialreagentfoozles_tuskclaw-ice",
        "icon_candidates": [
          "inv_10_specialreagentfoozles_tuskclaw-ice",
          "inv_10_specialreagentfoozles_tuskclaw_ice"
        ]
      },
      "pve_tooltip": "Sentinel's Mark further increases the damage of Aimed Shot by 15%",
      "pvp_tooltip": "Sentinel's Mark further increases the damage of Aimed Shot by 15%",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Lunar Calling",
      "spell_id": 1253852,
      "node_id": 94965,
      "entry_id": 117562,
      "definition_id": 122574,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94965,
        "node_name": "Lunar Calling",
        "node_type": "single",
        "pos_x": 7800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94990
        ],
        "next": [
          94978
        ],
        "entry_id": 117562,
        "entry_max_ranks": 1,
        "definition_id": 122574,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lunar Calling",
        "spell_id": 1253852,
        "visible_spell_id": null,
        "icon": "ability_hunter_sentinelowl",
        "icon_candidates": [
          "ability_hunter_sentinelowl"
        ]
      },
      "pve_tooltip": "Feathered Frenzy further increases your chance to summon your Sentinel Owl during Trueshot by 10%.",
      "pvp_tooltip": "Feathered Frenzy further increases your chance to summon your Sentinel Owl during Trueshot by 10%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Conditioning",
      "spell_id": 1253887,
      "node_id": 94980,
      "entry_id": 117577,
      "definition_id": 122589,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94980,
        "node_name": "Conditioning / Scout's Vigil",
        "node_type": "choice",
        "pos_x": 8400,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94971
        ],
        "next": [
          94978
        ],
        "entry_id": 117577,
        "entry_max_ranks": 1,
        "definition_id": 122589,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Conditioning",
        "spell_id": 1253887,
        "visible_spell_id": null,
        "icon": "ability_racial_runningwild",
        "icon_candidates": [
          "ability_racial_runningwild"
        ]
      },
      "pve_tooltip": "Your movement speed is increased by 8%.\nAspect of the Cheetah's cooldown is reduced by 30 sec.",
      "pvp_tooltip": "Your movement speed is increased by 8%.\nAspect of the Cheetah's cooldown is reduced by 30 sec.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Scout's Vigil",
      "spell_id": 1253892,
      "node_id": 94980,
      "entry_id": 123870,
      "definition_id": 128708,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94980,
        "node_name": "Conditioning / Scout's Vigil",
        "node_type": "choice",
        "pos_x": 8400,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94971
        ],
        "next": [
          94978
        ],
        "entry_id": 123870,
        "entry_max_ranks": 1,
        "definition_id": 128708,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Scout's Vigil",
        "spell_id": 1253892,
        "visible_spell_id": null,
        "icon": "sha_ability_rogue_bloodyeye",
        "icon_candidates": [
          "sha_ability_rogue_bloodyeye"
        ]
      },
      "pve_tooltip": "Enemy detection radius reduced by 10 yds.",
      "pvp_tooltip": "Enemy detection radius reduced by 10 yds.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Radiant Edge",
      "spell_id": 1264903,
      "node_id": 109805,
      "entry_id": 136063,
      "definition_id": 140818,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 109805,
        "node_name": "Radiant Edge",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110028
        ],
        "next": [
          94978
        ],
        "entry_id": 136063,
        "entry_max_ranks": 1,
        "definition_id": 140818,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Radiant Edge",
        "spell_id": 1264903,
        "visible_spell_id": null,
        "icon": "inv_misc_nightelfglaive",
        "icon_candidates": [
          "inv_misc_nightelfglaive"
        ]
      },
      "pve_tooltip": "Your Moonlight Chakram deals 25% increased damage each time it bounces.",
      "pvp_tooltip": "Your Moonlight Chakram deals 25% increased damage each time it bounces.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "NESTED_DEPENDENCY_NOT_VISIBLE",
          "kind": "attack_power_coefficient",
          "old": 284.4,
          "new": 160.75709999999995,
          "full_tooltip_match_count": 0
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1264903,
          "source_spell_id": 1266081,
          "effect_index": 1,
          "effect_text": "School Damage (2): physical (AP mod: 2.844)",
          "base_value": null,
          "spell_pvp_multiplier": 0.595,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1264903,
            1264949,
            1266081
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Withering Fire",
      "spell_id": 466990,
      "node_id": 94993,
      "entry_id": 117590,
      "definition_id": 122602,
      "tree_type": "hero",
      "hero_tree": "Dark Ranger",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Dark Ranger",
        "subtree_id": 44,
        "node_id": 94993,
        "node_name": "Withering Fire",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94982,
          109799,
          94957,
          94983
        ],
        "next": [],
        "entry_id": 117590,
        "entry_max_ranks": 1,
        "definition_id": 122602,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Withering Fire",
        "spell_id": 466990,
        "visible_spell_id": null,
        "icon": "spell_shadow_painspike",
        "icon_candidates": [
          "spell_shadow_painspike"
        ]
      },
      "pve_tooltip": "Trueshot causes you to surrender to darkness, granting you Withering Fire for the duration of Trueshot and Deathblow.\nWithering Fire\nCasting Black Arrow fires a barrage of 2 additional Black Arrows at nearby targets at 30% effectiveness, prioritizing enemies that aren't affected by Black Arrow's damage over time effect.",
      "pvp_tooltip": "Trueshot causes you to surrender to darkness, granting you Withering Fire for the duration of Trueshot and Deathblow.\nWithering Fire\nCasting Black Arrow fires a barrage of 2 additional Black Arrows at nearby targets at 15% effectiveness, prioritizing enemies that aren't affected by Black Arrow's damage over time effect.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 219,
          "end": 221,
          "old_token": "30",
          "new_token": "15",
          "kind": "percent_value",
          "effect_indexes": [
            4
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            4
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "30",
          "new": "15"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 466990,
          "source_spell_id": 466990,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 30.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 15.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Lunar Storm",
      "spell_id": 1253732,
      "node_id": 94978,
      "entry_id": 117575,
      "definition_id": 122587,
      "tree_type": "hero",
      "hero_tree": "Sentinel",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Hunter",
        "class_id": 3,
        "spec_name": "Marksmanship",
        "spec_id": 254,
        "trait_tree_id": 774,
        "tree_type": "hero",
        "hero_tree": "Sentinel",
        "subtree_id": 42,
        "node_id": 94978,
        "node_name": "Lunar Storm",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94965,
          94970,
          94980,
          109805
        ],
        "next": [],
        "entry_id": 117575,
        "entry_max_ranks": 1,
        "definition_id": 122587,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lunar Storm",
        "spell_id": 1253732,
        "visible_spell_id": null,
        "icon": "artifactability_balancedruid_moonandstars",
        "icon_candidates": [
          "artifactability_balancedruid_moonandstars"
        ]
      },
      "pve_tooltip": "When Sentinel's Mark is consumed, it summons a barrage of 4 lunar missiles, each dealing (200% of Attack Power) Arcane damage to enemies within 10 yds.",
      "pvp_tooltip": "When Sentinel's Mark is consumed, it summons a barrage of 4 lunar missiles, each dealing (190% of Attack Power) Arcane damage to enemies within 10 yds.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 90,
          "end": 93,
          "old_token": "200",
          "new_token": "190",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "200",
          "new": "190"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1253732,
          "source_spell_id": 1253733,
          "effect_index": 1,
          "effect_text": "School Damage (2): arcane (AP mod: 2)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1253732,
            1253733
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    }
  ],
  "abilities": [
    {
      "talent_name": "Mend Pet",
      "spell_id": 136,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 136,
        "talent_name": "Mend Pet",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 3,
        "spec_id": 254,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_hunter_mendpet",
        "icon_candidates": [
          "ability_hunter_mendpet"
        ]
      },
      "pve_tooltip": "45 yd range\nInstant\n10 sec cooldown\nHeals your pet for 50% of its total health over 10 sec. [Wilderness Medicine: Each time Mend Pet heals your pet, it has a 25% chance to dispel a harmful magic effect from your pet]",
      "pvp_tooltip": "45 yd range\nInstant\n10 sec cooldown\nHeals your pet for 100% of its total health over 10 sec. [Wilderness Medicine: Each time Mend Pet heals your pet, it has a 25% chance to dispel a harmful magic effect from your pet]",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 55,
          "end": 57,
          "old_token": "50",
          "new_token": "100",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "50",
          "new": "100"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 50.0,
              "new": 100.0,
              "kind": "percent_value",
              "expression": "$m1*5",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            },
            {
              "old": 10.0,
              "new": 20.0,
              "kind": "percent_value",
              "expression": "$w1",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            }
          ],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 136,
          "source_spell_id": 136,
          "effect_index": 1,
          "effect_text": "Apply Aura: Mod Total Health Regen %",
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "amount_kind": "periodic",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [],
          "sources": [
            "wowhead",
            "drustvar",
            "simc_generated",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Steady Shot",
      "spell_id": 56641,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 56641,
        "talent_name": "Steady Shot",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 3,
        "spec_id": 254,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_hunter_steadyshot",
        "icon_candidates": [
          "ability_hunter_steadyshot"
        ]
      },
      "pve_tooltip": "40 yd range\n1.7 sec cast\nA steady shot that causes (480% of Attack Power) Physical damage. Reduces the cooldown of Aimed Shot by 2.0 sec\nUsable while moving.\nGenerates 20 Focus.",
      "pvp_tooltip": "40 yd range\n1.7 sec cast\nA steady shot that causes (638.4% of Attack Power) Physical damage. Reduces the cooldown of Aimed Shot by 2.0 sec\nUsable while moving.\nGenerates 20 Focus.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 52,
          "end": 55,
          "old_token": "480",
          "new_token": "638.4",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "480",
          "new": "638.4"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 4.8,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 56641,
          "source_spell_id": 56641,
          "effect_index": 1,
          "effect_text": "School Damage (Physical) (AP mod: 4.8 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.4,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "drustvar",
            "simc_generated",
            "simc"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Arcane Shot",
      "spell_id": 185358,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 185358,
        "talent_name": "Arcane Shot",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 3,
        "spec_id": 254,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_impalingbolt",
        "icon_candidates": [
          "ability_impalingbolt"
        ]
      },
      "pve_tooltip": "40 Focus\n40 yd range\nInstant\nA quick shot that causes (375.8% of Attack Power)% Arcane damage. [Lethal Shots: Arcane Shot has a 30% chance to reduce the cooldown of Rapid Fire by 5.0 sec]",
      "pvp_tooltip": "40 Focus\n40 yd range\nInstant\nA quick shot that causes (665.1096% of Attack Power)% Arcane damage. [Lethal Shots: Arcane Shot has a 30% chance to reduce the cooldown of Rapid Fire by 5.0 sec]",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 55,
          "end": 60,
          "old_token": "375.8",
          "new_token": "665.1096",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "375.8",
          "new": "665.1096"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.758,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 185358,
          "source_spell_id": 185358,
          "effect_index": 1,
          "effect_text": "School Damage (2): arcane (AP mod: 3.758)",
          "base_value": null,
          "spell_pvp_multiplier": 1.863,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.76985,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Wing Clip",
      "spell_id": 195645,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 195645,
        "talent_name": "Wing Clip",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 3,
        "spec_id": 254,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_rogue_trip",
        "icon_candidates": [
          "ability_rogue_trip"
        ]
      },
      "pve_tooltip": "20 Focus\nMelee Range\nInstant\nMaims the target, reducing movement speed by 50% for 15 sec.",
      "pvp_tooltip": "20 Focus\nMelee Range\nInstant\nMaims the target, reducing movement speed by 40% for 15 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 74,
          "end": 76,
          "old_token": "50",
          "new_token": "40",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "50",
          "new": "40"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-24",
          "hotfix_text": "Wing Clip now reduces movement speed by 40% in PvP combat.",
          "reason": "ALREADY_CURRENT"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 50.0,
              "new": 40.0,
              "kind": "percent_value",
              "expression": "$s1",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            },
            {
              "old": 50.0,
              "new": 40.0,
              "kind": "percent_value",
              "expression": "$w1",
              "source": "simc_exact_build",
              "build": "12.1.7.71319"
            }
          ],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 195645,
          "source_spell_id": 195645,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.8,
          "final_pvp_multiplier": 0.8,
          "final_pvp_value": -40.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1355324,
              "amount_kind": "effect:1",
              "value_pct": 10.0,
              "factor": 0.8,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 10.0,
              "projection_base_value": -50.0,
              "target_label_id": 5871,
              "flat_unit": "percent"
            }
          ],
          "sources": [
            "simc",
            "simc_exact_flat_pvp_aura",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Multi-Shot",
      "spell_id": 257620,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 257620,
        "talent_name": "Multi-Shot",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 3,
        "spec_id": 254,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_upgrademoonglaive",
        "icon_candidates": [
          "ability_upgrademoonglaive"
        ]
      },
      "pve_tooltip": "30 Focus\n40 yd range\nInstant\nFires several missiles, hitting your current target and all enemies within 10 yards for (313.6% of Attack Power) Physical damage. Deals reduced damage beyond 5 targets. [Lethal Shots: Multi-Shot has a 30% chance to reduce the cooldown of Rapid Fire by 5.0 sec]",
      "pvp_tooltip": "30 Focus\n40 yd range\nInstant\nFires several missiles, hitting your current target and all enemies within 10 yards for (297.92% of Attack Power) Physical damage. Deals reduced damage beyond 5 targets. [Lethal Shots: Multi-Shot has a 30% chance to reduce the cooldown of Rapid Fire by 5.0 sec]",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 118,
          "end": 123,
          "old_token": "313.6",
          "new_token": "297.92",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            2
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "313.6",
          "new": "297.92"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.136,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 257620,
          "source_spell_id": 257620,
          "effect_index": 2,
          "effect_text": "School Damage (2): physical (AP mod: 3.136)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "high"
        },
        {
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.756,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 257620,
          "source_spell_id": 2643,
          "effect_index": 2,
          "effect_text": "School Damage (Physical) (AP mod: 0.756 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            257620,
            2643
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256940,
              "game_effect_id": 1264705,
              "amount_kind": "direct",
              "value_pct": -5.0,
              "factor": 0.95,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "medium"
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    }
  ],
  "fetch_errors": [],
  "serialization": {
    "version": 2,
    "spec_id": 254,
    "node_order": [
      79837,
      94957,
      94958,
      94959,
      94960,
      94961,
      94962,
      94965,
      94966,
      94967,
      94968,
      94969,
      94970,
      94971,
      94972,
      94973,
      94974,
      94976,
      94978,
      94979,
      94980,
      94981,
      94982,
      94983,
      94984,
      94985,
      94986,
      94987,
      94988,
      94989,
      94990,
      94991,
      94992,
      94993,
      99831,
      99832,
      99833,
      102252,
      102255,
      102257,
      102262,
      102263,
      102264,
      102268,
      102270,
      102272,
      102279,
      102281,
      102282,
      102285,
      102289,
      102292,
      102336,
      102337,
      102338,
      102340,
      102341,
      102342,
      102343,
      102344,
      102345,
      102346,
      102347,
      102350,
      102351,
      102353,
      102354,
      102355,
      102356,
      102357,
      102358,
      102359,
      102360,
      102362,
      102363,
      102364,
      102365,
      102367,
      102368,
      102369,
      102370,
      102371,
      102372,
      102373,
      102374,
      102375,
      102376,
      102377,
      102380,
      102381,
      102383,
      102384,
      102387,
      102389,
      102390,
      102391,
      102393,
      102394,
      102395,
      102396,
      102397,
      102401,
      102402,
      102404,
      102406,
      102407,
      102409,
      102411,
      102412,
      102414,
      102415,
      102416,
      102418,
      102419,
      102422,
      102423,
      102424,
      102425,
      103947,
      103950,
      103952,
      103955,
      103956,
      103957,
      103958,
      103959,
      103960,
      103961,
      103962,
      103964,
      103966,
      103974,
      103975,
      103977,
      103978,
      103979,
      103982,
      103984,
      103985,
      103986,
      103987,
      103989,
      103990,
      104095,
      104127,
      104130,
      107285,
      107286,
      107288,
      107289,
      107290,
      109304,
      109305,
      109306,
      109307,
      109309,
      109310,
      109311,
      109312,
      109313,
      109316,
      109317,
      109319,
      109320,
      109321,
      109323,
      109324,
      109470,
      109483,
      109484,
      109485,
      109486,
      109487,
      109488,
      109489,
      109490,
      109491,
      109799,
      109800,
      109801,
      109802,
      109803,
      109804,
      109805,
      109807,
      109961,
      110028,
      110152,
      110153,
      110154,
      110155,
      110156,
      110157,
      110158,
      110159,
      110160,
      110161,
      110162,
      110163,
      110164,
      110428,
      110429,
      110430,
      110572,
      110573,
      110574,
      110575,
      110688,
      110691,
      110692
    ],
    "subtree_nodes": [
      {
        "id": 99831,
        "name": "Dark Ranger / Sentinel",
        "type": "subtree",
        "posX": 8100,
        "posY": 600,
        "entryNode": true,
        "next": [],
        "prev": [],
        "entries": [
          {
            "id": 123346,
            "type": "subtree",
            "name": "Dark Ranger",
            "traitSubTreeId": 44,
            "traitTreeId": 774,
            "atlasMemberName": "talents-heroclass-hunter-darkranger",
            "nodes": [
              94987,
              109961,
              94961,
              94968,
              94974,
              109801,
              94986,
              94959,
              94960,
              109800,
              94983,
              94957,
              94982,
              109799,
              94993
            ]
          },
          {
            "id": 123345,
            "type": "subtree",
            "name": "Sentinel",
            "traitSubTreeId": 42,
            "traitTreeId": 774,
            "atlasMemberName": "talents-heroclass-hunter-sentinel",
            "nodes": [
              94976,
              94989,
              94973,
              94981,
              109807,
              94958,
              94990,
              94971,
              110028,
              94970,
              94965,
              94980,
              109805,
              94978
            ]
          }
        ]
      }
    ]
  },
  "source_warnings": [
    {
      "source": "wowhead",
      "spell_id": 109215,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=109215'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 109248,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=109248'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 147362,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=147362'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 187698,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=187698'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 194595,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=194595'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 199483,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=199483'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 199921,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=199921'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204089,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204089'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 212431,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=212431'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 257044,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=257044'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 257621,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=257621'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260240,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260240'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260243,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260243'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260309,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260309'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260404,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260404'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 264735,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=264735'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 266921,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=266921'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 270581,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=270581'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 288613,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=288613'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 321460,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=321460'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 343242,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=343242'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 343244,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=343244'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 343247,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=343247'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 343248,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=343248'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378002,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378002'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378004,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378004'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378767,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378767'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378913,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378913'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384799,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384799'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385539,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385539'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 388039,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=388039'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 389019,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=389019'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 391559,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=391559'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 400456,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=400456'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 430709,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=430709'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 430712,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=430712'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 450373,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=450373'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 450379,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=450379'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459450,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459450'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459455,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459455'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459460,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459460'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459488,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459488'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459502,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459502'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459506,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459506'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459507,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459507'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459517,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459517'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459527,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459527'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459534,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459534'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459542,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459542'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459546,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459546'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459783,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459783'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459794,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459794'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459802,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459802'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459983,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459983'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459991,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459991'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466867,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466867'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466932,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466932'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466990,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466990'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467644,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467644'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467741,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467741'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467749,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467749'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467897,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467897'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467902,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467902'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467911,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467911'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469638,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469638'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 470943,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=470943'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 470945,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=470945'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 471348,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=471348'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 471350,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=471350'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 471366,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=471366'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 471369,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=471369'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 471428,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=471428'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 472729,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=472729'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 473369,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=473369'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 473385,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=473385'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 473520,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=473520'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 473523,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=473523'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 474421,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=474421'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 474440,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=474440'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 474456,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=474456'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 474738,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=474738'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1223323,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1223323'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1232955,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1232955'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1235397,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1235397'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253599,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253599'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253732,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253732'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253751,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253751'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253807,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253807'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253825,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253825'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253830,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253830'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253831,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253831'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253846,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253846'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253852,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253852'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253887,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253887'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253892,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253892'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258402,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258402'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258404,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258404'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258407,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258407'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258485,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258485'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258486,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258486'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258509,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258509'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264289,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264289'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264290,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264290'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264291,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264291'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264690,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264690'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264902,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264902'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264903,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264903'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264904,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264904'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1266069,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1266069'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1267003,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1267003'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1267218,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1267218'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1268671,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1268671'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1268868,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1268868'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1268871,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1268871'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1272094,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1272094'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1273128,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1273128'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1273129,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1273129'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1273132,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1273132'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1277546,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1277546'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1277565,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1277565'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1277572,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1277572'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1301406,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1301406'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1319011,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1319011'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 109304,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=109304'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 135299,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=135299'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 137014,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=137014'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 157443,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=157443'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 175686,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=175686'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 185358,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=185358'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 186257,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=186257'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 186265,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=186265'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 187650,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=187650'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 193468,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=193468'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 195645,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=195645'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 257284,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=257284'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 257620,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=257620'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260247,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260247'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 263585,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=263585'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 272651,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=272651'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 392058,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=392058'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 392060,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=392060'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 392061,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=392061'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 442396,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=442396'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 459753,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=459753'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462080,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462080'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466872,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466872'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466904,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466904'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 466930,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=466930'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467745,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467745'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467914,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467914'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 468572,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=468572'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1217788,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1217788'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1219616,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1219616'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1229376,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1229376'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1253733,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1253733'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264949,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264949'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1266081,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1266081'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1266096,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1266096'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1268673,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1268673'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    }
  ],
  "source_warnings_complete": true,
  "official_hotfixes": {
    "source": "Blizzard official hotfixes",
    "source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026",
    "source_urls": [
      "https://news.blizzard.com/en-us/article/24296142",
      "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026"
    ],
    "latest_date": "2026-10-27",
    "snapshot_hash": "604c7a4a3590c4f6239db5c51dc3393f6fc2d9a49a5d528fc105fea8b926119b",
    "applied": [],
    "already_current": [
      {
        "talent_name": "Trick Shots",
        "spell_id": 257621,
        "text": "Trick Shots now causes Aimed Shot or Rapid Fire ricochets to hit for 75% of damage (was 60%).",
        "date": "2026-09-22",
        "evidence": {
          "source": "historically_superseded",
          "verified_post_commit": "fa5a724bb913bf265f43eac2cbb78bb6c793b538",
          "effect_keys": [
            [
              257621,
              4
            ],
            [
              257621,
              5
            ]
          ],
          "previous_value": 75.0,
          "current_value": 85.0,
          "successor_date": "2026-10-27",
          "successor_text": "Trick Shots now increases the ricochet damage of Aimed Shot and Rapid Fire by 85% (was 75%).",
          "successor_source_url": "https://news.blizzard.com/en-us/article/24307310/hotfixes-november-24-2026"
        }
      },
      {
        "talent_name": "Improved Snaring",
        "spell_id": 1268868,
        "text": "Improved Snaring now increases the movement speed reduction of Wing Clip by 10% in PvP combat.",
        "date": "2026-09-24"
      },
      {
        "talent_name": "Wing Clip",
        "spell_id": 195645,
        "text": "Wing Clip now reduces movement speed by 40% in PvP combat.",
        "date": "2026-09-24"
      },
      {
        "talent_name": "Black Arrow",
        "spell_id": 466932,
        "text": "Dark Ranger: Black Arrow damage increased by 40% in PvP combat.",
        "date": "2026-10-27",
        "evidence": {
          "source": "aura_rule",
          "factor": 1.4,
          "expected_factor": 1.4,
          "effect_index": 1,
          "source_spell_id": 466930
        }
      },
      {
        "talent_name": "Deathblow",
        "spell_id": 343248,
        "text": "Deathblow’s chance to be activated by Aimed Shot increased to 25% in PvP combat.",
        "date": "2026-10-27"
      },
      {
        "talent_name": "Kill Shot",
        "spell_id": 53351,
        "text": "Kill Shot damage increased by 40% in PvP combat.",
        "date": "2026-10-27",
        "evidence": {
          "source": "aura_rule",
          "factor": 1.4,
          "expected_factor": 1.4,
          "effect_index": 1,
          "source_spell_id": 53351
        }
      },
      {
        "talent_name": "Trick Shots",
        "spell_id": 257621,
        "text": "Trick Shots now increases the ricochet damage of Aimed Shot and Rapid Fire by 85% (was 75%).",
        "date": "2026-10-27",
        "evidence": {
          "source": "official_class_hotfix_current"
        }
      }
    ],
    "unresolved": [],
    "ignored_non_talent": [
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage increased by 3% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Enhancement"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage increased by 5% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Outlaw"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage reduced by 4% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Assassination"
        ]
      },
      {
        "talent_name": "Agony",
        "text": "Agony damage increased by 40% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Warlock",
          "Affliction"
        ]
      },
      {
        "talent_name": "Arterial Bleed",
        "text": "Arterial Bleed now increases Rend and Deep Wounds damage by 5% per stack in PvP combat (was 3%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Warrior",
          "Arms",
          "Colossus"
        ]
      },
      {
        "talent_name": "Atonement",
        "text": "Atonement healing is no longer increased by 40% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Discipline"
        ]
      },
      {
        "talent_name": "Bind in Darkness",
        "text": "Bind in Darkness now increases Blood Boil damage by 50% (was 30%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Blood",
          "Deathbringer"
        ]
      },
      {
        "talent_name": "Black Arrow",
        "text": "Black Arrow damage increased by 30% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Beast Mastery",
          "Dark Ranger"
        ]
      },
      {
        "talent_name": "Burden of Power",
        "text": "Burden of Power now increases Flamestrike damage by 6% (was 3%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Fire",
          "Sunfury"
        ]
      },
      {
        "talent_name": "Celestial Conduit",
        "text": "Celestial Conduit damage increased by 50% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Monk",
          "Windwalker",
          "Conduit of the Celestials"
        ]
      },
      {
        "talent_name": "Consume Flame",
        "text": "Consume Flame healing reduced by 30% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Evoker",
          "Preservation",
          "Flameshaper"
        ]
      },
      {
        "talent_name": "Cut to the Bone",
        "text": "Cut to the Bone now increases Rend and Deep Wounds damage by 30% in PvP combat (was 15%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Warrior",
          "Arms",
          "Colossus"
        ]
      },
      {
        "talent_name": "Deadly Reach",
        "text": "Deadly Reach now causes Death Strike now to deal 60% of its damage to 2 nearby enemies (was 75%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Blood"
        ]
      },
      {
        "talent_name": "Deathly Blows",
        "text": "Deathly Blows now increases Death Strike damage by 20% (was 12%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Blood",
          "Deathbringer"
        ]
      },
      {
        "talent_name": "Dreadful Wound",
        "text": "Dreadful Wound damage increased by 25% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Druid",
          "Feral",
          "Druid of the Claw"
        ]
      },
      {
        "talent_name": "Dualcasting Adept",
        "text": "Dualcasting Adept now increases Flamestrike damage by 15% (was 10%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Fire",
          "Frostfire"
        ]
      },
      {
        "talent_name": "Ebon Might",
        "text": "Ebon Might grants 12% primary stat in PvP combat (was 10%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Evoker",
          "Augmentation"
        ]
      },
      {
        "talent_name": "Exacerbating Wounds",
        "text": "Exacerbating Wounds increases damage taken from your bleed effects by 10% in PvP combat (was 8%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Druid",
          "Feral",
          "Druid of the Claw"
        ]
      },
      {
        "talent_name": "Flurry Strikes",
        "text": "Flurry Strikes damage reduced by 15% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Monk",
          "Windwalker",
          "Shado-Pan"
        ]
      },
      {
        "talent_name": "Focused Outburst",
        "text": "Focused Outburst now reduces the cast time of Prayer of Healing by 40% in PvP combat (was 15%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy",
          "Archon"
        ]
      },
      {
        "talent_name": "Hammer of Light",
        "text": "Hammer of Light damage increased by 20%.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Paladin",
          "Retribution",
          "Templar"
        ]
      },
      {
        "talent_name": "Inevitable",
        "text": "Inevitable now causes plagues to deal up to 60% increased damage based on the target’s missing health (was 30%) in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy",
          "San’layn"
        ]
      },
      {
        "talent_name": "Infliction of Sorrow",
        "text": "Infliction of Sorrow causes Vampiric Strike to erupt plagues with 75% increased effectiveness (was 30%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy",
          "San’layn"
        ]
      },
      {
        "talent_name": "Lava Burst",
        "text": "Lava Burst damage increased by 15% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Elemental"
        ]
      },
      {
        "talent_name": "Lightning Bolt",
        "text": "Lightning Bolt damage increased by 25% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Elemental"
        ]
      },
      {
        "talent_name": "Moonlight Chakram",
        "text": "Moonlight Chakram damage reduced by 15% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Survival",
          "Sentinel"
        ]
      },
      {
        "talent_name": "Practiced Strikes",
        "text": "Practiced Strikes increases the damage of Slam and Mortal Strike by 40% in PvP combat (was 25%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Warrior",
          "Arms",
          "Colossus"
        ]
      },
      {
        "talent_name": "Purging Flames",
        "text": "Purging Flames now causes Lava Bursts to fire at 25% effectiveness in PvP combat (was 40%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Elemental"
        ]
      },
      {
        "talent_name": "Pyroclasm",
        "text": "Pyroclasm now increases the damage of Pyroblast or Flamestrike by 160% in PvP combat (was 180%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Fire"
        ]
      },
      {
        "talent_name": "Ravage",
        "text": "Ravage damage increased by 20% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Druid",
          "Feral",
          "Druid of the Claw"
        ]
      },
      {
        "talent_name": "Realized Potential",
        "text": "Realized Potential now increases Flash Heal healing by 20% in PvP combat (was 10%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy",
          "Archon"
        ]
      },
      {
        "talent_name": "Reaver’s Mark",
        "text": "Reaver’s Mark now increases your damage to the target by 7% (was 6%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Demon Hunter",
          "Havoc",
          "Aldrachi Reaver"
        ]
      },
      {
        "talent_name": "Reaver’s Mark",
        "text": "Reaver’s Mark now increases your damage to the target by 8% (was 7%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Demon Hunter",
          "Vengeance",
          "Aldrachi Reaver"
        ]
      },
      {
        "talent_name": "Swift and Painful",
        "text": "Swift and Painful now increases Strength by 15% (was 10%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Blood",
          "Deathbringer"
        ]
      },
      {
        "talent_name": "Swiftmend",
        "text": "Swiftmend healing reduced by 20% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Druid",
          "Restoration"
        ]
      },
      {
        "talent_name": "Takedown Hunter",
        "text": "Takedown Hunter damage reduced by 10% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Survival"
        ]
      },
      {
        "talent_name": "Takedown Pet",
        "text": "Takedown Pet damage reduced by 15% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Survival"
        ]
      },
      {
        "talent_name": "Thrill of Blood",
        "text": "Thrill of Blood increases Dread Plague damage by 20% (was 10%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy",
          "San’layn"
        ]
      },
      {
        "talent_name": "Unstable Affliction",
        "text": "Unstable Affliction damage increased by 10% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Warlock",
          "Affliction"
        ]
      },
      {
        "talent_name": "Vampiric Strike",
        "text": "Vampiric Strike damage increased by 100% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy",
          "San’layn"
        ]
      },
      {
        "talent_name": "Voltaic Blaze instant",
        "text": "Voltaic Blaze instant damage reduced by 25% in PvP combat.",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Elemental"
        ]
      },
      {
        "talent_name": "Consecrated Ground",
        "text": "Consecrated Ground now reduces movement speed by 20% in PvP combat (was 50%).",
        "date": "2026-09-24",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Paladin"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage increased by 5% in PvP combat.",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Outlaw"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All spell and ability damage increased by 8% in PvP combat.",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Evoker",
          "Augmentation"
        ]
      },
      {
        "talent_name": "Blightfall",
        "text": "Blightfall now deals 100% of the remaining plague damage (was 200%).",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy"
        ]
      },
      {
        "talent_name": "Earth Shield",
        "text": "Earth Shield healing increased by 15% in PvP combat.",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Restoration"
        ]
      },
      {
        "talent_name": "Earthen Harmony",
        "text": "Earthen Harmony now causes Earth Shield to reduce damage taken by 8% in PvP combat (was 5%).",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Restoration"
        ]
      },
      {
        "talent_name": "Earthen Harmony",
        "text": "Earthen Harmony now increases Earth Shield healing received by 200% based on its target’s missing health (was 150%).",
        "date": "2026-10-06",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Restoration"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage done increased by 5%. Does not affect PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Druid",
          "Feral"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage done increased by 5%. Does not affect PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Fire"
        ]
      },
      {
        "talent_name": "__SPEC_DAMAGE__",
        "text": "All damage reduced by 5% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Fire"
        ]
      },
      {
        "talent_name": "__SPEC_HEALING__",
        "text": "All healing increased by 5% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Paladin",
          "Holy"
        ]
      },
      {
        "talent_name": "Celestial Conduit",
        "text": "Conduit of the Celestials: Celestial Conduit healing increased by 35% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Monk",
          "Mistweaver",
          "Conduit of the Celestials"
        ]
      },
      {
        "talent_name": "Chronal Dynamo",
        "text": "Chronowarden: Chronal Dynamo increases the healing and damage of Living Flame by 80% when not an instant cast in PvP combat (was 50%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Evoker",
          "Preservation",
          "Chronowarden"
        ]
      },
      {
        "talent_name": "Collapsing Star",
        "text": "Collapsing Star damage increased by 20% in PvP combat .",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Demon Hunter",
          "Devourer"
        ]
      },
      {
        "talent_name": "Darkest Night",
        "text": "Deathstalker: Darkest Night now increases the damage of the next Eviscerate by 15% in PvP combat (was 8%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Assassination",
          "Deathstalker"
        ]
      },
      {
        "talent_name": "Deathstalker’s Mark",
        "text": "Deathstalker: Deathstalker’s Mark damage increased by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Assassination",
          "Deathstalker"
        ]
      },
      {
        "talent_name": "Divine Favor",
        "text": "Divine Favor now reduces the mana cost of Holy Light by 50% in PvP combat (was 30%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Paladin",
          "Holy"
        ]
      },
      {
        "talent_name": "Duality’s Pyroblast",
        "text": "Frostfire: Duality’s Pyroblast damage increased by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Frost",
          "Frostfire"
        ]
      },
      {
        "talent_name": "Empowered Surges",
        "text": "Archon: Empowered Surges now increases the healing of spells affected by Surge of Light by 10% in PvP combat (was 5%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy",
          "Archon"
        ]
      },
      {
        "talent_name": "Fazed",
        "text": "Trickster: Fazed now increases damage by 5% (was 7%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Subtlety",
          "Trickster"
        ]
      },
      {
        "talent_name": "Healing Stream Totem and Stormstream Totem",
        "text": "Healing Stream Totem and Stormstream Totem healing increased by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Shaman",
          "Restoration"
        ]
      },
      {
        "talent_name": "Hunt Them Down",
        "text": "Deathstalker: Hunt Them Down damage increased by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Rogue",
          "Assassination",
          "Deathstalker"
        ]
      },
      {
        "talent_name": "Isothermic Core’s Meteor",
        "text": "Frostfire: Isothermic Core’s Meteor damage increased by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Mage",
          "Frost",
          "Frostfire"
        ]
      },
      {
        "talent_name": "Prayer of Healing",
        "text": "Prayer of Healing healing increased by 30% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy"
        ]
      },
      {
        "talent_name": "Prayerful Litany",
        "text": "Prayerful Litany now causes the primary target of Prayer of Healing to be healed for 75% more in PvP combat (was 125%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy"
        ]
      },
      {
        "talent_name": "Realized Potential",
        "text": "Archon: Realized Potential now increases Flash Heal healing by 25% in PvP combat (was 20%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy",
          "Archon"
        ]
      },
      {
        "talent_name": "Resonant Energy",
        "text": "Archon: Resonant Energy now increases healing done by 4% per stack in PvP combat (was 2%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Priest",
          "Holy",
          "Archon"
        ]
      },
      {
        "talent_name": "Reverberations",
        "text": "Chronowarden: Reverberations now causes Verdant Embrace to heal for an additional 80% over 8 seconds in PvP combat (was 40%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Evoker",
          "Preservation",
          "Chronowarden"
        ]
      },
      {
        "talent_name": "Strength of the Black Ox",
        "text": "Conduit of the Celestials: Strength of the Black Ox absorb increased by 25% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Monk",
          "Mistweaver",
          "Conduit of the Celestials"
        ]
      },
      {
        "talent_name": "Vampiric Strike",
        "text": "San’layn: Vampiric Strike damage reduced by 20% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Death Knight",
          "Unholy",
          "San’layn"
        ]
      }
    ],
    "external_non_tree": []
  },
  "non_tree_hotfix_resolution": {
    "resolved": [],
    "unresolved": [],
    "external": []
  },
  "spellbook_inventory": {
    "build": "12.1.7.71319",
    "source_ref": "23531295509a45365c45538c209a764583879d9b",
    "baseline_spell_ids": [
      136,
      781,
      883,
      982,
      1462,
      1515,
      1543,
      2641,
      5384,
      6197,
      6991,
      56641,
      86538,
      93321,
      109304,
      137014,
      157443,
      175686,
      185358,
      186257,
      186265,
      187650,
      193468,
      195645,
      257284,
      257620,
      272651,
      462080,
      466904,
      1217788,
      1219616,
      1229376
    ],
    "pvp_spell_ids": [
      136,
      56641,
      185358,
      195645,
      257620
    ],
    "unavailable": [
      {
        "spell_id": 162697,
        "name": "Stat Negation Aura - Agility DPS",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      }
    ],
    "candidate_universe": {
      "schema": 1,
      "entries": [
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 136,
          "replaced_spell_id": 0,
          "name": "Mend Pet",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 136,
              "effect_index": 1,
              "game_effect_id": 94,
              "base_value": 10.0,
              "pvp_coefficient": 2.0,
              "current_pvp_coefficient": 2.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                136
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 781,
          "replaced_spell_id": 0,
          "name": "Disengage",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 883,
          "replaced_spell_id": 0,
          "name": "Call Pet 1",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 982,
          "replaced_spell_id": 0,
          "name": "Revive Pet",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 1462,
          "replaced_spell_id": 0,
          "name": "Beast Lore",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 1515,
          "replaced_spell_id": 0,
          "name": "Tame Beast",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 1543,
          "replaced_spell_id": 0,
          "name": "Flare",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 2641,
          "replaced_spell_id": 0,
          "name": "Dismiss Pet",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 5384,
          "replaced_spell_id": 0,
          "name": "Feign Death",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 6197,
          "replaced_spell_id": 0,
          "name": "Eagle Eye",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 6197,
          "replaced_spell_id": 0,
          "name": "Eagle Eye",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 6991,
          "replaced_spell_id": 0,
          "name": "Feed Pet",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 56641,
          "replaced_spell_id": 0,
          "name": "Steady Shot",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 56641,
              "effect_index": 1,
              "game_effect_id": 49735,
              "base_value": 0.0,
              "pvp_coefficient": 1.4,
              "current_pvp_coefficient": 1.4,
              "sp_coefficient": null,
              "ap_coefficient": 4.8,
              "published": true,
              "dependency_path": [
                56641
              ],
              "player_text": [
                "A steady shot that causes $s1 Physical damage."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": true
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 86538,
          "replaced_spell_id": 0,
          "name": "Mail Specialization",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 93321,
          "replaced_spell_id": 0,
          "name": "Control Pet",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 109304,
          "replaced_spell_id": 0,
          "name": "Exhilaration",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 137014,
          "replaced_spell_id": 0,
          "name": "Hunter",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 137016,
          "replaced_spell_id": 0,
          "name": "Marksmanship Hunter",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 157443,
          "replaced_spell_id": 0,
          "name": "Critical Strikes",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 162697,
          "replaced_spell_id": 0,
          "name": "Stat Negation Aura - Agility DPS",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 175686,
          "replaced_spell_id": 0,
          "name": "Stopping Power",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 185358,
          "replaced_spell_id": 0,
          "name": "Arcane Shot",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 185358,
              "effect_index": 1,
              "game_effect_id": 269119,
              "base_value": 0.0,
              "pvp_coefficient": 1.863,
              "current_pvp_coefficient": 1.863,
              "sp_coefficient": null,
              "ap_coefficient": 3.758,
              "published": true,
              "dependency_path": [
                185358
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": true
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 186257,
          "replaced_spell_id": 0,
          "name": "Aspect of the Cheetah",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 186265,
          "replaced_spell_id": 0,
          "name": "Aspect of the Turtle",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 187650,
          "replaced_spell_id": 0,
          "name": "Freezing Trap",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 193468,
          "replaced_spell_id": 0,
          "name": "Mastery: Sniper Training",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 195645,
          "replaced_spell_id": 0,
          "name": "Wing Clip",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 195645,
              "effect_index": 1,
              "game_effect_id": 287183,
              "base_value": -50.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                195645
              ],
              "player_text": [
                "Maims the target, reducing movement speed by $s1% for $d."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 257284,
          "replaced_spell_id": 0,
          "name": "Hunter's Mark",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 257620,
          "replaced_spell_id": 0,
          "name": "Multi-Shot",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 257620,
              "effect_index": 2,
              "game_effect_id": 1193792,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 3.136,
              "published": true,
              "dependency_path": [
                257620
              ],
              "player_text": [
                "Fires several missiles, hitting your current target and all enemies within $A2 yards for $s2 Physical damage."
              ]
            },
            {
              "source_spell_id": 2643,
              "effect_index": 2,
              "game_effect_id": 101372,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.756,
              "published": true,
              "dependency_path": [
                257620,
                2643
              ],
              "player_text": [
                "Fires several missiles, hitting all nearby enemies within $A2 yds of your current target for $s2 Physical damage$?s115939["
              ]
            },
            {
              "source_spell_id": 2643,
              "effect_index": 2,
              "game_effect_id": 101372,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.756,
              "published": true,
              "dependency_path": [
                257620,
                2643
              ],
              "player_text": [
                "Fires several missiles, hitting all nearby enemies within $A2 yds of your current target for $s2 Physical damage$?s115939["
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 257620,
          "replaced_spell_id": 0,
          "name": "Multi-Shot",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 257620,
              "effect_index": 2,
              "game_effect_id": 1193792,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 3.136,
              "published": true,
              "dependency_path": [
                257620
              ],
              "player_text": [
                "Fires several missiles, hitting your current target and all enemies within $A2 yards for $s2 Physical damage."
              ]
            },
            {
              "source_spell_id": 2643,
              "effect_index": 2,
              "game_effect_id": 101372,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.756,
              "published": true,
              "dependency_path": [
                257620,
                2643
              ],
              "player_text": [
                "Fires several missiles, hitting all nearby enemies within $A2 yds of your current target for $s2 Physical damage$?s115939["
              ]
            },
            {
              "source_spell_id": 2643,
              "effect_index": 2,
              "game_effect_id": 101372,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.756,
              "published": true,
              "dependency_path": [
                257620,
                2643
              ],
              "player_text": [
                "Fires several missiles, hitting all nearby enemies within $A2 yds of your current target for $s2 Physical damage$?s115939["
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 272651,
          "replaced_spell_id": 0,
          "name": "Command Pet",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 462080,
          "replaced_spell_id": 0,
          "name": "Hunter",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 462081,
          "replaced_spell_id": 0,
          "name": "Marksmanship Hunter",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 466904,
          "replaced_spell_id": 0,
          "name": "Harrier's Cry",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 466904,
          "replaced_spell_id": 0,
          "name": "Harrier's Cry",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 1217788,
          "replaced_spell_id": 0,
          "name": "Manhunter",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 1219616,
          "replaced_spell_id": 0,
          "name": "Spotter's Mark",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 1229376,
          "replaced_spell_id": 0,
          "name": "Single-Button Assistant",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 1229376,
          "replaced_spell_id": 0,
          "name": "Single-Button Assistant",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 254,
          "spell_id": 1256940,
          "replaced_spell_id": 0,
          "name": "Marksmanship Hunter",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 2649,
          "replaced_spell_id": 0,
          "name": "Growl",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 16827,
          "replaced_spell_id": 0,
          "name": "Claw",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 17253,
          "replaced_spell_id": 0,
          "name": "Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 24423,
          "replaced_spell_id": 0,
          "name": "Bloody Screech",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 24450,
          "replaced_spell_id": 0,
          "name": "Prowl",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 24450,
              "effect_index": 2,
              "game_effect_id": 14687,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                24450
              ],
              "player_text": [
                "Puts your pet in stealth mode, but slows its movement speed by $s2%.",
                "Movement speed slowed by $s2%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 26064,
          "replaced_spell_id": 0,
          "name": "Shell Shield",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 35346,
          "replaced_spell_id": 0,
          "name": "Warp Time",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 35346,
              "effect_index": 1,
              "game_effect_id": 25516,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                35346
              ],
              "player_text": [
                "The Warp Stalker slows time around the enemy, reducing their movement speed by $s1% for $d.",
                "Movement slowed by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 49966,
          "replaced_spell_id": 0,
          "name": "Smack",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 50245,
          "replaced_spell_id": 0,
          "name": "Pin",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 50245,
              "effect_index": 1,
              "game_effect_id": 42394,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                50245
              ],
              "player_text": [
                "The Crab claws at the target's feet with its pincers, slowing movement by $s1% for $d."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 50285,
          "replaced_spell_id": 0,
          "name": "Dust Cloud",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 50285,
              "effect_index": 1,
              "game_effect_id": 42449,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                50285
              ],
              "player_text": [
                "The Tallstrider kicks up a cloud of dust towards the target, slowing movement by $s1% for $d.",
                "Movement slowed by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 50433,
          "replaced_spell_id": 0,
          "name": "Ankle Crack",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 50433,
              "effect_index": 1,
              "game_effect_id": 42638,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                50433
              ],
              "player_text": [
                "Snap at the target's feet, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 54644,
          "replaced_spell_id": 0,
          "name": "Frost Breath",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 54644,
              "effect_index": 1,
              "game_effect_id": 47481,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                54644
              ],
              "player_text": [
                "The Chimera blasts the target with frost breath, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 54680,
          "replaced_spell_id": 0,
          "name": "Monstrous Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 61684,
          "replaced_spell_id": 0,
          "name": "Dash",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 90328,
          "replaced_spell_id": 0,
          "name": "Spirit Walk",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 90328,
              "effect_index": 2,
              "game_effect_id": 93477,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                90328
              ],
              "player_text": [
                "Puts your pet in stealth mode, but slows its movement speed by $s2%.",
                "Movement speed slowed by $s2%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 90339,
          "replaced_spell_id": 0,
          "name": "Harden Carapace",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 90347,
          "replaced_spell_id": 0,
          "name": "Play",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 90361,
          "replaced_spell_id": 0,
          "name": "Spirit Mend",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 92380,
          "replaced_spell_id": 0,
          "name": "Froststorm Breath",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 93433,
          "replaced_spell_id": 0,
          "name": "Burrow Attack",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 94019,
          "replaced_spell_id": 0,
          "name": "Rest",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 94022,
          "replaced_spell_id": 0,
          "name": "Trick",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 126259,
          "replaced_spell_id": 0,
          "name": "Trick",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 126311,
          "replaced_spell_id": 0,
          "name": "Surface Trot",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 126364,
          "replaced_spell_id": 0,
          "name": "Rest",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 159953,
          "replaced_spell_id": 0,
          "name": "Feast",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160007,
          "replaced_spell_id": 0,
          "name": "Updraft",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160011,
          "replaced_spell_id": 0,
          "name": "Agile Reflexes",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160018,
          "replaced_spell_id": 0,
          "name": "Gruesome Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160044,
          "replaced_spell_id": 0,
          "name": "Primal Agility",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160060,
          "replaced_spell_id": 0,
          "name": "Deadly Sting",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160063,
          "replaced_spell_id": 0,
          "name": "Solid Shell",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160065,
          "replaced_spell_id": 0,
          "name": "Tendon Rip",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 160065,
              "effect_index": 1,
              "game_effect_id": 224317,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                160065
              ],
              "player_text": [
                "The Aqiri slashes at the target's feet, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 160067,
          "replaced_spell_id": 0,
          "name": "Web Spray",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 160067,
              "effect_index": 1,
              "game_effect_id": 224321,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                160067
              ],
              "player_text": [
                "The Spider wraps webs around the target, slowing movement by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263423,
          "replaced_spell_id": 0,
          "name": "Lock Jaw",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 263423,
              "effect_index": 1,
              "game_effect_id": 706186,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                263423
              ],
              "player_text": [
                "The Hound bites the target's feet, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263446,
          "replaced_spell_id": 0,
          "name": "Acid Spit",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 263446,
              "effect_index": 1,
              "game_effect_id": 706228,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                263446
              ],
              "player_text": [
                "The Worm spits acid at the target, slowing movement by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263840,
          "replaced_spell_id": 0,
          "name": "Furious Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 263840,
              "effect_index": 1,
              "game_effect_id": 706845,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                263840
              ],
              "player_text": [
                "The Wolf bites the target's feet, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263841,
          "replaced_spell_id": 0,
          "name": "Petrifying Gaze",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263852,
          "replaced_spell_id": 0,
          "name": "Talon Rend",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 263852,
              "effect_index": 1,
              "game_effect_id": 706860,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                263852
              ],
              "player_text": [
                "The Bird of Prey claws at the target's feet, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263853,
          "replaced_spell_id": 0,
          "name": "Infected Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263854,
          "replaced_spell_id": 0,
          "name": "Savage Rend",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263856,
          "replaced_spell_id": 0,
          "name": "Gnaw",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263857,
          "replaced_spell_id": 0,
          "name": "Ravage",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263858,
          "replaced_spell_id": 0,
          "name": "Toxic Sting",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263861,
          "replaced_spell_id": 0,
          "name": "Gore",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263863,
          "replaced_spell_id": 0,
          "name": "Acid Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263865,
          "replaced_spell_id": 0,
          "name": "Scale Shield",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263867,
          "replaced_spell_id": 0,
          "name": "Obsidian Skin",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263868,
          "replaced_spell_id": 0,
          "name": "Defense Matrix",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263869,
          "replaced_spell_id": 0,
          "name": "Bristle",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263887,
          "replaced_spell_id": 0,
          "name": "Dragon's Guile",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263892,
          "replaced_spell_id": 0,
          "name": "Catlike Reflexes",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263904,
          "replaced_spell_id": 0,
          "name": "Serpent's Swiftness",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 263916,
          "replaced_spell_id": 0,
          "name": "Feather Flurry",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 264360,
          "replaced_spell_id": 0,
          "name": "Winged Agility",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 267922,
          "replaced_spell_id": 0,
          "name": "Eternal Guardian",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 279336,
          "replaced_spell_id": 0,
          "name": "Swarm of Flies",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 279362,
          "replaced_spell_id": 0,
          "name": "Grievous Bite",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 279410,
          "replaced_spell_id": 0,
          "name": "Bulwark",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 288962,
          "replaced_spell_id": 0,
          "name": "Blood Bolt",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 288962,
              "effect_index": 1,
              "game_effect_id": 752997,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                288962
              ],
              "player_text": [
                "The blood beast belches blood at the target, reducing movement speed by $s1% for $d.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344346,
          "replaced_spell_id": 0,
          "name": "Soothing Waters",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344347,
          "replaced_spell_id": 0,
          "name": "Spore Cloud",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344348,
          "replaced_spell_id": 0,
          "name": "Sonic Screech",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344349,
          "replaced_spell_id": 0,
          "name": "Nether Energy",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344350,
          "replaced_spell_id": 0,
          "name": "Oiled Feathers",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344351,
          "replaced_spell_id": 0,
          "name": "Spirit Pulse",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344352,
          "replaced_spell_id": 0,
          "name": "Nature's Grace",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 3,
          "spec_id": 0,
          "spell_id": 344353,
          "replaced_spell_id": 0,
          "name": "Serenity Dust",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 822,
          "replaced_spell_id": 0,
          "name": "Arcane Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 512,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 5227,
          "replaced_spell_id": 0,
          "name": "Touch of the Grave",
          "passive": false,
          "scope": "race",
          "race_mask": 16,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 6562,
          "replaced_spell_id": 0,
          "name": "Heroic Presence",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 7744,
          "replaced_spell_id": 0,
          "name": "Will of the Forsaken",
          "passive": false,
          "scope": "race",
          "race_mask": 16,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20549,
          "replaced_spell_id": 0,
          "name": "War Stomp",
          "passive": false,
          "scope": "race",
          "race_mask": 32,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20550,
          "replaced_spell_id": 0,
          "name": "Endurance",
          "passive": false,
          "scope": "race",
          "race_mask": 32,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20551,
          "replaced_spell_id": 0,
          "name": "Nature Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 32,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20552,
          "replaced_spell_id": 0,
          "name": "Cultivation",
          "passive": false,
          "scope": "race",
          "race_mask": 32,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20555,
          "replaced_spell_id": 0,
          "name": "Regeneration",
          "passive": false,
          "scope": "race",
          "race_mask": 128,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20557,
          "replaced_spell_id": 0,
          "name": "Beast Slaying",
          "passive": false,
          "scope": "race",
          "race_mask": 128,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20572,
          "replaced_spell_id": 0,
          "name": "Blood Fury",
          "passive": false,
          "scope": "race",
          "race_mask": 2,
          "class_mask": 45,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20573,
          "replaced_spell_id": 0,
          "name": "Hardiness",
          "passive": false,
          "scope": "race",
          "race_mask": 2,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 20573,
              "effect_index": 1,
              "game_effect_id": 11566,
              "base_value": -20.0,
              "pvp_coefficient": 0.5,
              "current_pvp_coefficient": 0.5,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                20573
              ],
              "player_text": [
                "Duration of Stun effects reduced by an additional $s1%."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20577,
          "replaced_spell_id": 0,
          "name": "Cannibalize",
          "passive": false,
          "scope": "race",
          "race_mask": 16,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20579,
          "replaced_spell_id": 0,
          "name": "Shadow Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 16,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20582,
          "replaced_spell_id": 0,
          "name": "Quickness",
          "passive": false,
          "scope": "race",
          "race_mask": 8,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20583,
          "replaced_spell_id": 0,
          "name": "Nature Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 8,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20585,
          "replaced_spell_id": 0,
          "name": "Wisp Spirit",
          "passive": false,
          "scope": "race",
          "race_mask": 8,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20589,
          "replaced_spell_id": 0,
          "name": "Escape Artist",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20592,
          "replaced_spell_id": 0,
          "name": "Arcane Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20593,
          "replaced_spell_id": 0,
          "name": "Engineering Specialization",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20594,
          "replaced_spell_id": 0,
          "name": "Stoneform",
          "passive": false,
          "scope": "race",
          "race_mask": 4,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20596,
          "replaced_spell_id": 0,
          "name": "Frost Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 4,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 20598,
          "replaced_spell_id": 0,
          "name": "The Human Spirit",
          "passive": false,
          "scope": "race",
          "race_mask": 1,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 21563,
          "replaced_spell_id": 0,
          "name": "Command",
          "passive": false,
          "scope": "race",
          "race_mask": 2,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 26297,
          "replaced_spell_id": 0,
          "name": "Berserking",
          "passive": false,
          "scope": "race",
          "race_mask": 128,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 28875,
          "replaced_spell_id": 0,
          "name": "Gemcutting",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 28877,
          "replaced_spell_id": 0,
          "name": "Arcane Affinity",
          "passive": false,
          "scope": "race",
          "race_mask": 512,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 58943,
          "replaced_spell_id": 0,
          "name": "Da Voodoo Shuffle",
          "passive": false,
          "scope": "race",
          "race_mask": 128,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 58984,
          "replaced_spell_id": 0,
          "name": "Shadowmeld",
          "passive": false,
          "scope": "race",
          "race_mask": 8,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 59221,
          "replaced_spell_id": 0,
          "name": "Shadow Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 59224,
          "replaced_spell_id": 0,
          "name": "Might of the Mountain",
          "passive": false,
          "scope": "race",
          "race_mask": 4,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 59543,
          "replaced_spell_id": 0,
          "name": "Gift of the Naaru",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 4,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 59752,
          "replaced_spell_id": 0,
          "name": "Will to Survive",
          "passive": false,
          "scope": "race",
          "race_mask": 1,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 68975,
          "replaced_spell_id": 0,
          "name": "Viciousness",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 68976,
          "replaced_spell_id": 0,
          "name": "Aberration",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 68978,
          "replaced_spell_id": 0,
          "name": "Flayer",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 68992,
          "replaced_spell_id": 0,
          "name": "Darkflight",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 68996,
          "replaced_spell_id": 0,
          "name": "Two Forms",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69041,
          "replaced_spell_id": 0,
          "name": "Rocket Barrage",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69042,
          "replaced_spell_id": 0,
          "name": "Time is Money",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69044,
          "replaced_spell_id": 0,
          "name": "Best Deals Anywhere",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69045,
          "replaced_spell_id": 0,
          "name": "Better Living Through Chemistry",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69046,
          "replaced_spell_id": 0,
          "name": "Pack Hobgoblin",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 69070,
          "replaced_spell_id": 0,
          "name": "Rocket Jump",
          "passive": false,
          "scope": "race",
          "race_mask": 256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 80483,
          "replaced_spell_id": 0,
          "name": "Arcane Torrent",
          "passive": false,
          "scope": "race",
          "race_mask": 512,
          "class_mask": 4,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 87840,
          "replaced_spell_id": 0,
          "name": "Running Wild",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 92680,
          "replaced_spell_id": 0,
          "name": "Nimble Fingers",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 92682,
          "replaced_spell_id": 0,
          "name": "Explorer",
          "passive": false,
          "scope": "race",
          "race_mask": 4,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 94293,
          "replaced_spell_id": 0,
          "name": "Altered Form",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 107072,
          "replaced_spell_id": 0,
          "name": "Epicurean",
          "passive": false,
          "scope": "race",
          "race_mask": 58720256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 107073,
          "replaced_spell_id": 0,
          "name": "Gourmand",
          "passive": false,
          "scope": "race",
          "race_mask": 58720256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 107074,
          "replaced_spell_id": 0,
          "name": "Inner Peace",
          "passive": false,
          "scope": "race",
          "race_mask": 58720256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 107076,
          "replaced_spell_id": 0,
          "name": "Bouncy",
          "passive": false,
          "scope": "race",
          "race_mask": 58720256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 107079,
          "replaced_spell_id": 0,
          "name": "Quaking Palm",
          "passive": false,
          "scope": "race",
          "race_mask": 58720256,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 154742,
          "replaced_spell_id": 0,
          "name": "Arcane Acuity",
          "passive": false,
          "scope": "race",
          "race_mask": 512,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 154743,
          "replaced_spell_id": 0,
          "name": "Brawn",
          "passive": false,
          "scope": "race",
          "race_mask": 32,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 154748,
          "replaced_spell_id": 0,
          "name": "Touch of Elune",
          "passive": false,
          "scope": "race",
          "race_mask": 8,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 227057,
          "replaced_spell_id": 0,
          "name": "Expansive Mind",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 4,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255647,
          "replaced_spell_id": 0,
          "name": "Light's Judgment",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255650,
          "replaced_spell_id": 0,
          "name": "Forge of Light",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255651,
          "replaced_spell_id": 0,
          "name": "Holy Providence",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255652,
          "replaced_spell_id": 0,
          "name": "Light's Reckoning",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255653,
          "replaced_spell_id": 0,
          "name": "Demonbane",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255654,
          "replaced_spell_id": 0,
          "name": "Bull Rush",
          "passive": false,
          "scope": "race",
          "race_mask": 134217728,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255655,
          "replaced_spell_id": 0,
          "name": "Pride of Ironhorn",
          "passive": false,
          "scope": "race",
          "race_mask": 134217728,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255656,
          "replaced_spell_id": 0,
          "name": "Waste Not, Want Not",
          "passive": false,
          "scope": "race",
          "race_mask": 134217728,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255658,
          "replaced_spell_id": 0,
          "name": "Mountaineer",
          "passive": false,
          "scope": "race",
          "race_mask": 134217728,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255659,
          "replaced_spell_id": 0,
          "name": "Rugged Tenacity",
          "passive": false,
          "scope": "race",
          "race_mask": 134217728,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255661,
          "replaced_spell_id": 0,
          "name": "Cantrips",
          "passive": false,
          "scope": "race",
          "race_mask": 67108864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255663,
          "replaced_spell_id": 0,
          "name": "Ancient History",
          "passive": false,
          "scope": "race",
          "race_mask": 67108864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255664,
          "replaced_spell_id": 0,
          "name": "Arcane Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 67108864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255665,
          "replaced_spell_id": 0,
          "name": "Magical Affinity",
          "passive": false,
          "scope": "race",
          "race_mask": 67108864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255667,
          "replaced_spell_id": 0,
          "name": "Ethereal Connection",
          "passive": false,
          "scope": "race",
          "race_mask": 268435456,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255668,
          "replaced_spell_id": 0,
          "name": "Chill of Night",
          "passive": false,
          "scope": "race",
          "race_mask": 268435456,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255669,
          "replaced_spell_id": 0,
          "name": "Entropic Embrace",
          "passive": false,
          "scope": "race",
          "race_mask": 268435456,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 255670,
          "replaced_spell_id": 0,
          "name": "Preternatural Calm",
          "passive": false,
          "scope": "race",
          "race_mask": 268435456,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 256948,
          "replaced_spell_id": 0,
          "name": "Spatial Rift",
          "passive": false,
          "scope": "race",
          "race_mask": 268435456,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 259930,
          "replaced_spell_id": 0,
          "name": "Forge of Light",
          "passive": false,
          "scope": "race",
          "race_mask": 536870912,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 260364,
          "replaced_spell_id": 0,
          "name": "Arcane Pulse",
          "passive": false,
          "scope": "race",
          "race_mask": 67108864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 265221,
          "replaced_spell_id": 0,
          "name": "Fireblood",
          "passive": false,
          "scope": "race",
          "race_mask": 2048,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 265222,
          "replaced_spell_id": 0,
          "name": "Mass Production",
          "passive": false,
          "scope": "race",
          "race_mask": 2048,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 265223,
          "replaced_spell_id": 0,
          "name": "Dungeon Delver",
          "passive": false,
          "scope": "race",
          "race_mask": 2048,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 265224,
          "replaced_spell_id": 0,
          "name": "Forged in Flames",
          "passive": false,
          "scope": "race",
          "race_mask": 2048,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 265225,
          "replaced_spell_id": 0,
          "name": "Mole Machine",
          "passive": false,
          "scope": "race",
          "race_mask": 2048,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 273216,
          "replaced_spell_id": 0,
          "name": "Open Skies",
          "passive": false,
          "scope": "race",
          "race_mask": 8192,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 273217,
          "replaced_spell_id": 0,
          "name": "Sympathetic Vigor",
          "passive": false,
          "scope": "race",
          "race_mask": 8192,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 273220,
          "replaced_spell_id": 0,
          "name": "Savage Blood",
          "passive": false,
          "scope": "race",
          "race_mask": 8192,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 274738,
          "replaced_spell_id": 0,
          "name": "Ancestral Call",
          "passive": false,
          "scope": "race",
          "race_mask": 8192,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 281954,
          "replaced_spell_id": 0,
          "name": "Pterrordax Swoop",
          "passive": false,
          "scope": "race",
          "race_mask": 1073741824,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 287712,
          "replaced_spell_id": 0,
          "name": "Haymaker",
          "passive": false,
          "scope": "race",
          "race_mask": 2147483648,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291417,
          "replaced_spell_id": 0,
          "name": "Rime of the Ancient Mariner",
          "passive": false,
          "scope": "race",
          "race_mask": 2147483648,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291442,
          "replaced_spell_id": 0,
          "name": "Jack of All Trades",
          "passive": false,
          "scope": "race",
          "race_mask": 2147483648,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291619,
          "replaced_spell_id": 0,
          "name": "City of Gold",
          "passive": false,
          "scope": "race",
          "race_mask": 1073741824,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291622,
          "replaced_spell_id": 0,
          "name": "Child of the Sea",
          "passive": false,
          "scope": "race",
          "race_mask": 2147483648,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291628,
          "replaced_spell_id": 0,
          "name": "Brush It Off",
          "passive": false,
          "scope": "race",
          "race_mask": 2147483648,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 291944,
          "replaced_spell_id": 0,
          "name": "Regeneratin'",
          "passive": false,
          "scope": "race",
          "race_mask": 1073741824,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 292751,
          "replaced_spell_id": 0,
          "name": "Embrace of the Loa",
          "passive": false,
          "scope": "race",
          "race_mask": 1073741824,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 292752,
          "replaced_spell_id": 0,
          "name": "Embrace of the Loa",
          "passive": false,
          "scope": "race",
          "race_mask": 1073741824,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312198,
          "replaced_spell_id": 0,
          "name": "Fire Resistance",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312215,
          "replaced_spell_id": 0,
          "name": "Nose For Trouble",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312370,
          "replaced_spell_id": 0,
          "name": "Make Camp",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312372,
          "replaced_spell_id": 0,
          "name": "Return to Camp",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312411,
          "replaced_spell_id": 0,
          "name": "Bag of Tricks",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312425,
          "replaced_spell_id": 0,
          "name": "Rummage Your Bag",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312890,
          "replaced_spell_id": 0,
          "name": "Skeleton Pinkie",
          "passive": false,
          "scope": "race",
          "race_mask": 16384,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312896,
          "replaced_spell_id": 0,
          "name": "Mastercraft",
          "passive": false,
          "scope": "race",
          "race_mask": 16384,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312916,
          "replaced_spell_id": 0,
          "name": "Emergency Failsafe",
          "passive": false,
          "scope": "race",
          "race_mask": 16384,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312923,
          "replaced_spell_id": 0,
          "name": "Combat Analysis",
          "passive": false,
          "scope": "race",
          "race_mask": 16384,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 312924,
          "replaced_spell_id": 0,
          "name": "Hyper Organic Light Originator",
          "passive": false,
          "scope": "race",
          "race_mask": 16384,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 317795,
          "replaced_spell_id": 0,
          "name": "Alpaca Saddlebags",
          "passive": false,
          "scope": "race",
          "race_mask": 4096,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 351239,
          "replaced_spell_id": 0,
          "name": "Visage",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 413,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 357214,
          "replaced_spell_id": 0,
          "name": "Wing Buffet",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 358731,
          "replaced_spell_id": 0,
          "name": "Glide",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 358733,
          "replaced_spell_id": 0,
          "name": "Glide",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 360009,
          "replaced_spell_id": 0,
          "name": "Familiar Skies",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 360022,
          "replaced_spell_id": 0,
          "name": "Chosen Identity",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 413,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 365575,
          "replaced_spell_id": 0,
          "name": "Awakened",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 366489,
          "replaced_spell_id": 0,
          "name": "Discerning Eye",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 368437,
          "replaced_spell_id": 0,
          "name": "Visage",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 381451,
          "replaced_spell_id": 0,
          "name": "Principles of Soaring",
          "passive": false,
          "scope": "race",
          "race_mask": 98304,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 406087,
          "replaced_spell_id": 0,
          "name": "Calm the Wolf",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 406096,
          "replaced_spell_id": 0,
          "name": "Calm the Wolf",
          "passive": false,
          "scope": "race",
          "race_mask": 2097152,
          "class_mask": 2015,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 436339,
          "replaced_spell_id": 0,
          "name": "Hyper Productive",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 436340,
          "replaced_spell_id": 0,
          "name": "Titan-Wrought Frame",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 436341,
          "replaced_spell_id": 0,
          "name": "Ingest Minerals",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 436344,
          "replaced_spell_id": 0,
          "name": "Azerite Surge",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 448924,
          "replaced_spell_id": 0,
          "name": "Wide-Eyed Wonder",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 458619,
          "replaced_spell_id": 0,
          "name": "No Place Like Home",
          "passive": false,
          "scope": "race",
          "race_mask": 1,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 461063,
          "replaced_spell_id": 0,
          "name": "Quiet Contemplation",
          "passive": false,
          "scope": "race",
          "race_mask": 393216,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [
            {
              "source_spell_id": 461063,
              "effect_index": 3,
              "game_effect_id": 1169181,
              "base_value": 0.0,
              "pvp_coefficient": 0.55552,
              "current_pvp_coefficient": 0.55552,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                461063
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1237885,
          "replaced_spell_id": 0,
          "name": "Thorn Bloom",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1238623,
          "replaced_spell_id": 0,
          "name": "Lash Out",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1238648,
          "replaced_spell_id": 0,
          "name": "One With Nature",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1238677,
          "replaced_spell_id": 0,
          "name": "Subterranean Predator",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1238686,
          "replaced_spell_id": 0,
          "name": "Rootwalking",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": null,
          "spec_id": 0,
          "spell_id": 1260715,
          "replaced_spell_id": 0,
          "name": "Rootwalker",
          "passive": false,
          "scope": "race",
          "race_mask": 1572864,
          "class_mask": 16383,
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        }
      ],
      "class_spec_complete": true,
      "conditional_ownership_complete": false,
      "conditional_modified_count": 16,
      "limitations": [
        "Pet-family/spec and race-specific ownership is not established by class/spec tables."
      ]
    }
  },
  "slug": "hunter-marksmanship",
  "generated_at": "2026-12-08T02:44:40.144651+00:00",
  "validation": {
    "abilities": 5,
    "abilities_with_pvp_mechanics": 5,
    "talents": 130,
    "changed_tooltips": 27,
    "talents_with_pvp_mechanics": 30,
    "unique_nodes": 110,
    "tree_build": "12.1.7.71319",
    "simc_build": "12.1.7.71319",
    "drustvar_builds": [
      "12.1.5.70783"
    ],
    "verification_status": "VERIFIED",
    "fetch_error_count": 0,
    "source_warning_count": 159,
    "unresolved_count": 0,
    "review_required_count": 0,
    "fetch_error_examples": [],
    "source_warning_examples": [
      {
        "source": "wowhead",
        "spell_id": 109215,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=109215'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 109248,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=109248'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 147362,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=147362'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 187698,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=187698'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 194595,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=194595'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      }
    ],
    "unresolved_examples": [],
    "review_required_examples": [],
    "replay_verified": true
  },
  "source_snapshot": {
    "snapshot_hash": "50b9a01b728c0450d699de79a4acc04ab658758ebb5295613505e23358d5a192",
    "captured_at": "2026-12-08T02:30:48.041555+00:00",
    "parser_hash": "3a93102d80720f9b14836a88e49a5b322e7121217ea76a3465b41bc65afc8528",
    "captured_parser_hash": "3a93102d80720f9b14836a88e49a5b322e7121217ea76a3465b41bc65afc8528",
    "archival_replay": false,
    "evidence_hash": "af6d6639e64ffdfd5b5541eaff7379c422d57c771d055cda56c11f593b58e9e8"
  },
  "coverage": {
    "schema": 1,
    "effect_count": 43,
    "effects": [
      {
        "key": [
          "abilities",
          136,
          136,
          136,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          185358,
          185358,
          185358,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.863,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.76985,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.758,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          195645,
          195645,
          195645,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.8,
          "final_pvp_multiplier": 0.8,
          "final_pvp_value": -40.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          257620,
          257620,
          257620,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.136,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          257620,
          257620,
          2643,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.756,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          56641,
          56641,
          56641,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.4,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 4.8,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117557,
          430712,
          442396,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117571,
          467911,
          467914,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.5,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117575,
          1253732,
          1253733,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117584,
          466932,
          466930,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.3299999999999998,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.484,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117584,
          466932,
          468572,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.4,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.5,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117586,
          450373,
          450373,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117586,
          450373,
          450373,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117590,
          466990,
          466990,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 15.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126446,
          343242,
          136,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126457,
          187698,
          135299,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126471,
          5116,
          5116,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126478,
          1268868,
          1268868,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -25.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.4,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126488,
          264735,
          264735,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126488,
          264735,
          264735,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128219,
          467741,
          467745,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.666667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": -20.00001,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128367,
          288613,
          288613,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128376,
          260243,
          260247,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.035,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128377,
          470945,
          470945,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 35.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 17.5,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128378,
          257621,
          257621,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128378,
          257621,
          257621,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128399,
          260240,
          260240,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 50.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128404,
          19434,
          19434,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": null,
          "spell_pvp_multiplier": 1.34,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.273,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128710,
          466867,
          466872,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          132194,
          474738,
          474738,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          132194,
          474738,
          474738,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135713,
          53351,
          53351,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.3299999999999998,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 10.5,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135714,
          343248,
          343248,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.5,
          "final_pvp_multiplier": 2.5,
          "final_pvp_value": 25.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136058,
          1264290,
          392058,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 14.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136058,
          1264290,
          392058,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 7.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136063,
          1264903,
          1266081,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.595,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136065,
          1264902,
          1266081,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.595,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136065,
          1264902,
          459753,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.7,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.7,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136522,
          1264904,
          1266096,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136672,
          1268671,
          1268673,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -70.0,
          "spell_pvp_multiplier": 0.714286,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": -50.00002,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136686,
          53480,
          53480,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 1.66666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66666,
          "final_pvp_value": -24.9999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137056,
          1273128,
          466872,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137378,
          212431,
          212431,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.377,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "semantic_hash": "3d3cb90b843cc87b33dc085c1a5bb1edce8e3832b8c47894f07046324d3246d4",
    "independent_effects": [
      {
        "key": [
          "abilities",
          136,
          136,
          136,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          185358,
          185358,
          185358,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.863,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.76985,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.758,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          195645,
          195645,
          195645,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.8,
          "final_pvp_multiplier": 0.8,
          "final_pvp_value": -40.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          257620,
          257620,
          257620,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.136,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          257620,
          257620,
          2643,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.756,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          56641,
          56641,
          56641,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.4,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 4.8,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117557,
          430712,
          442396,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117571,
          467911,
          467914,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.5,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117575,
          1253732,
          1253733,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117584,
          466932,
          466930,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.3299999999999998,
          "final_pvp_multiplier": 1.3299999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.484,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117584,
          466932,
          468572,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.4,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.5,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117586,
          450373,
          450373,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117586,
          450373,
          450373,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117590,
          466990,
          466990,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 15.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126446,
          343242,
          136,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126457,
          187698,
          135299,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126471,
          5116,
          5116,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126478,
          1268868,
          1268868,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -25.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.4,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126488,
          264735,
          264735,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          126488,
          264735,
          264735,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.833333,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.833333,
          "final_pvp_value": -24.99999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128219,
          467741,
          467745,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.666667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": -20.00001,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128367,
          288613,
          288613,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128376,
          260243,
          260247,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.035,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128377,
          470945,
          470945,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 35.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 17.5,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128378,
          257621,
          257621,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128378,
          257621,
          257621,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 85.0,
          "spell_pvp_multiplier": 0.54,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 45.900000000000006,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128399,
          260240,
          260240,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 50.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128404,
          19434,
          19434,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": null,
          "spell_pvp_multiplier": 1.34,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 1.273,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128710,
          466867,
          466872,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          132194,
          474738,
          474738,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          132194,
          474738,
          474738,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135714,
          343248,
          343248,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 10.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.5,
          "final_pvp_multiplier": 2.5,
          "final_pvp_value": 25.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136058,
          1264290,
          392058,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 14.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136058,
          1264290,
          392058,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 7.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136063,
          1264903,
          1266081,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.595,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136065,
          1264902,
          1266081,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.595,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.5652499999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.844,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136065,
          1264902,
          459753,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.7,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.7,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136522,
          1264904,
          1266096,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 2.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136672,
          1268671,
          1268673,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -70.0,
          "spell_pvp_multiplier": 0.714286,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": -50.00002,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136686,
          53480,
          53480,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 1.66666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66666,
          "final_pvp_value": -24.9999,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137056,
          1273128,
          466872,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137378,
          212431,
          212431,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.95,
          "final_pvp_multiplier": 0.95,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 3.377,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "independent_hash": "86a961b6fbaf3495cadfdd4eac57f03c4d0c3e3b74c0950f1539658edd264cfb"
  }
};
