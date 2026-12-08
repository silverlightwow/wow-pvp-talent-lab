window.WOW_PVP_DATA = {
  "class_name": "Shaman",
  "spec_name": "Elemental",
  "tree_build": "12.1.7.71319",
  "simc_build": "12.1.7.71319",
  "drustvar_builds": [
    "12.1.5.70783"
  ],
  "talents": [
    {
      "talent_name": "Chain Heal",
      "spell_id": 1064,
      "node_id": 103588,
      "entry_id": 127861,
      "definition_id": 132670,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103588,
        "node_name": "Chain Heal",
        "node_type": "single",
        "pos_x": 3300,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          103596,
          103610
        ],
        "entry_id": 127861,
        "entry_max_ranks": 1,
        "definition_id": 132670,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Chain Heal",
        "spell_id": 1064,
        "visible_spell_id": null,
        "icon": "inv_1115_shaman_chainheal",
        "icon_candidates": [
          "inv_1115_shaman_chainheal"
        ]
      },
      "pve_tooltip": "15% of base mana\n40 yd range\n2 sec cast\nHeals the friendly target for (231% of Spell Power), then jumps up to 20 yards to heal the 3 most injured nearby allies. Healing is reduced by 30% with each jump.",
      "pvp_tooltip": "15% of base mana\n40 yd range\n2 sec cast\nHeals the friendly target for (277.2% of Spell Power), then jumps up to 20 yards to heal the 3 most injured nearby allies. Healing is reduced by 30% with each jump.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 71,
          "end": 74,
          "old_token": "231",
          "new_token": "277.2",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "231",
          "new": "277.2"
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
          "simc_sp_coefficient": 2.31,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 1064,
          "source_spell_id": 1064,
          "effect_index": 1,
          "effect_text": "Heal (SP mod: 2.31)",
          "base_value": null,
          "spell_pvp_multiplier": 1.2,
          "amount_kind": "direct",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.2,
          "final_pvp_value": null,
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
      "talent_name": "Lava Burst",
      "spell_id": 51505,
      "node_id": 103598,
      "entry_id": 127873,
      "definition_id": 132682,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103598,
        "node_name": "Lava Burst",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          103610,
          103605,
          103581
        ],
        "entry_id": 127873,
        "entry_max_ranks": 1,
        "definition_id": 132682,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Lava Burst",
        "spell_id": 51505,
        "visible_spell_id": null,
        "icon": "spell_shaman_lavaburst",
        "icon_candidates": [
          "spell_shaman_lavaburst"
        ]
      },
      "pve_tooltip": "0.5% of base mana\n40 yd range\n2 sec cast\n8 sec cooldown\n1 Charge\nHurls molten lava at the target, dealing (181% of Spell Power) Fire damage. Lava Burst will always critically strike if the target is affected by Flame Shock and its damage is increased by your critical strike chance.\nGenerates 8 Maelstrom.",
      "pvp_tooltip": "0.5% of base mana\n40 yd range\n2 sec cast\n8 sec cooldown\n1 Charge\nHurls molten lava at the target, dealing (205.0368% of Spell Power) Fire damage. Lava Burst will always critically strike if the target is affected by Flame Shock and its damage is increased by your critical strike chance.\nGenerates 8 Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 107,
          "end": 110,
          "old_token": "181",
          "new_token": "205.0368",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "181",
          "new": "205.0368"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-22",
          "hotfix_text": "Lava Burst damage increased by 15% in PvP combat.",
          "reason": "RELATIVE_HOTFIX_EVIDENCE",
          "evidence": {
            "source": "historical_verified_snapshot",
            "field": "effective_player_value",
            "source_spell_id": 285452,
            "effect_index": 1,
            "old_value": 1.789728,
            "new_value": 2.0503679999999997,
            "ratio": 1.145631067961165,
            "baseline_commit": "dc80a9d44b8a4b34ccbbdec61b5910e7915de290"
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
          "simc_sp_coefficient": 1.81,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 51505,
          "source_spell_id": 285452,
          "effect_index": 1,
          "effect_text": "School Damage (2): fire (SP mod: 1.81)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 1.1327999999999998,
          "final_pvp_multiplier": 1.1327999999999998,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            51505,
            285452
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266393,
              "amount_kind": "direct",
              "value_pct": 18.0,
              "factor": 1.18,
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
      "talent_name": "Chain Lightning",
      "spell_id": 188443,
      "node_id": 103583,
      "entry_id": 127856,
      "definition_id": 132665,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103583,
        "node_name": "Chain Lightning",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          103581,
          109492
        ],
        "entry_id": 127856,
        "entry_max_ranks": 1,
        "definition_id": 132665,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Chain Lightning",
        "spell_id": 188443,
        "visible_spell_id": null,
        "icon": "spell_nature_chainlightning",
        "icon_candidates": [
          "spell_nature_chainlightning"
        ]
      },
      "pve_tooltip": "0.2% of base mana\n40 yd range\n2 sec cast\nHurls a lightning bolt at the enemy, dealing (116.4% of Spell Power) Nature damage and then jumping to additional nearby enemies. Affects 3 total targets\nGenerates 2 Maelstrom per target hit.",
      "pvp_tooltip": "0.2% of base mana\n40 yd range\n2 sec cast\nHurls a lightning bolt at the enemy, dealing (183.2602% of Spell Power) Nature damage and then jumping to additional nearby enemies. Affects 3 total targets\nGenerates 2 Maelstrom per target hit.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 87,
          "end": 92,
          "old_token": "116.4",
          "new_token": "183.2602",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "116.4",
          "new": "183.2602"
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
          "simc_sp_coefficient": 1.164,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 188443,
          "source_spell_id": 188443,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature (SP mod: 1.164)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 1.5744,
          "final_pvp_multiplier": 1.5744,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266395,
              "amount_kind": "direct",
              "value_pct": 64.0,
              "factor": 1.6400000000000001,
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
      "talent_name": "Earth Shield",
      "spell_id": 974,
      "node_id": 103596,
      "entry_id": 127871,
      "definition_id": 132680,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103596,
        "node_name": "Earth Shield",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103588
        ],
        "next": [
          103602,
          103591
        ],
        "entry_id": 127871,
        "entry_max_ranks": 1,
        "definition_id": 132680,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Earth Shield",
        "spell_id": 974,
        "visible_spell_id": null,
        "icon": "spell_nature_skinofearth",
        "icon_candidates": [
          "spell_nature_skinofearth"
        ]
      },
      "pve_tooltip": "5% of base mana\n40 yd range\nInstant\nProtects the target with an earthen shield, increasing your healing on them by 20% and healing them for [(73% of Spell Power) * 1.2] when they take damage. This heal can only occur once every 3 sec. Maximum 9 charges.\n[Elemental Orbit: Earth Shield can only be placed on the Shaman and one other target at a time. The Shaman can have up to two Elemental Shields active on them / Earth Shield can only be placed on one target at a time. Only one Elemental Shield can be active on the Shaman.]\n(3s cooldown)",
      "pvp_tooltip": "5% of base mana\n40 yd range\nInstant\nProtects the target with an earthen shield, increasing your healing on them by 20% and healing them for [(39.0915% of Spell Power) * 1.2] when they take damage. This heal can only occur once every 3 sec. Maximum 9 charges.\n[Elemental Orbit: Earth Shield can only be placed on the Shaman and one other target at a time. The Shaman can have up to two Elemental Shields active on them / Earth Shield can only be placed on one target at a time. Only one Elemental Shield can be active on the Shaman.]\n(3s cooldown)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 142,
          "end": 144,
          "old_token": "73",
          "new_token": "39.0915",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "73",
          "new": "39.0915"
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
          "simc_sp_coefficient": 0.73,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 974,
          "source_spell_id": 379,
          "effect_index": 1,
          "effect_text": "Heal (SP mod: 0.73)",
          "base_value": null,
          "spell_pvp_multiplier": 0.85,
          "amount_kind": "direct",
          "aura_factor": 0.63,
          "final_pvp_multiplier": 0.5355,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            974,
            379
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266391,
              "amount_kind": "direct",
              "value_pct": -37.0,
              "factor": 0.63,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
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
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Ancestral Wolf Affinity",
      "spell_id": 382197,
      "node_id": 103610,
      "entry_id": 127886,
      "definition_id": 132695,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103610,
        "node_name": "Ancestral Wolf Affinity",
        "node_type": "single",
        "pos_x": 3900,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103598,
          103588
        ],
        "next": [
          103591,
          103616
        ],
        "entry_id": 127886,
        "entry_max_ranks": 1,
        "definition_id": 132695,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Ancestral Wolf Affinity",
        "spell_id": 382197,
        "visible_spell_id": null,
        "icon": "spell_beastmaster_wolf",
        "icon_candidates": [
          "spell_beastmaster_wolf"
        ]
      },
      "pve_tooltip": "Cleanse Spirit, Wind Shear, Purge, and totem casts no longer cancel Ghost Wolf.",
      "pvp_tooltip": "Cleanse Spirit, Wind Shear, Purge, and totem casts no longer cancel Ghost Wolf.",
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
      "talent_name": "Fire and Ice",
      "spell_id": 382886,
      "node_id": 103605,
      "entry_id": 127880,
      "definition_id": 132689,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103605,
        "node_name": "Fire and Ice",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103598
        ],
        "next": [
          103616
        ],
        "entry_id": 127880,
        "entry_max_ranks": 1,
        "definition_id": 132689,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Fire and Ice",
        "spell_id": 382886,
        "visible_spell_id": null,
        "icon": "spell_firefrost-orb",
        "icon_candidates": [
          "spell_firefrost-orb",
          "spell_firefrost_orb"
        ]
      },
      "pve_tooltip": "Increases all Fire and Frost damage you deal by 3%.",
      "pvp_tooltip": "Increases all Fire and Frost damage you deal by 3%.",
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
      "talent_name": "Spirit Wolf",
      "spell_id": 260878,
      "node_id": 103581,
      "entry_id": 127854,
      "definition_id": 132663,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103581,
        "node_name": "Spirit Wolf / Thunderous Paws",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103583,
          103598
        ],
        "next": [
          103616,
          103613
        ],
        "entry_id": 127854,
        "entry_max_ranks": 1,
        "definition_id": 132663,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Spirit Wolf",
        "spell_id": 260878,
        "visible_spell_id": null,
        "icon": "spell_hunter_lonewolf",
        "icon_candidates": [
          "spell_hunter_lonewolf"
        ]
      },
      "pve_tooltip": "While transformed into a Ghost Wolf, you gain 5% increased movement speed and 5% damage reduction every 1 sec, stacking up to 4 times.",
      "pvp_tooltip": "While transformed into a Ghost Wolf, you gain 5% increased movement speed and 5% damage reduction every 1 sec, stacking up to 4 times.",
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
      "talent_name": "Thunderous Paws",
      "spell_id": 378075,
      "node_id": 103581,
      "entry_id": 127853,
      "definition_id": 132662,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103581,
        "node_name": "Spirit Wolf / Thunderous Paws",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103583,
          103598
        ],
        "next": [
          103616,
          103613
        ],
        "entry_id": 127853,
        "entry_max_ranks": 1,
        "definition_id": 132662,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Thunderous Paws",
        "spell_id": 378075,
        "visible_spell_id": null,
        "icon": "ability_hunter_longevity",
        "icon_candidates": [
          "ability_hunter_longevity"
        ]
      },
      "pve_tooltip": "Ghost Wolf removes snares and increases your movement speed by an additional 25% for the first 3 sec. May only occur once every 20 sec.\n(20s cooldown)",
      "pvp_tooltip": "Ghost Wolf removes snares and increases your movement speed by an additional 25% for the first 3 sec. May only occur once every 20 sec.\n(20s cooldown)",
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
      "talent_name": "Frost Shock",
      "spell_id": 196840,
      "node_id": 109492,
      "entry_id": 135718,
      "definition_id": 140473,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109492,
        "node_name": "Frost Shock",
        "node_type": "single",
        "pos_x": 6300,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103583
        ],
        "next": [
          103613,
          109493
        ],
        "entry_id": 135718,
        "entry_max_ranks": 1,
        "definition_id": 140473,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Frost Shock",
        "spell_id": 196840,
        "visible_spell_id": null,
        "icon": "spell_frost_frostshock",
        "icon_candidates": [
          "spell_frost_frostshock"
        ]
      },
      "pve_tooltip": "0.2% of base mana\n40 yd range\nInstant\nChills the target with frost, causing (72.45% of Spell Power) Frost damage and reducing the target's movement speed by 50% for 6 sec.\nGenerates 10 Maelstrom.",
      "pvp_tooltip": "0.2% of base mana\n40 yd range\nInstant\nChills the target with frost, causing (55.6416% of Spell Power) Frost damage and reducing the target's movement speed by 50% for 6 sec.\nGenerates 10 Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 77,
          "end": 82,
          "old_token": "72.45",
          "new_token": "55.6416",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "72.45",
          "new": "55.6416"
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
          "simc_sp_coefficient": 0.7245,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 196840,
          "source_spell_id": 196840,
          "effect_index": 1,
          "effect_text": "School Damage (2): frost (SP mod: 0.7245)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.768,
          "final_pvp_multiplier": 0.768,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266396,
              "amount_kind": "direct",
              "value_pct": -20.0,
              "factor": 0.8,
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
      "talent_name": "Elemental Orbit",
      "spell_id": 383010,
      "node_id": 103602,
      "entry_id": 127877,
      "definition_id": 132686,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103602,
        "node_name": "Elemental Orbit",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103596
        ],
        "next": [
          103590
        ],
        "entry_id": 127877,
        "entry_max_ranks": 1,
        "definition_id": 132686,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Orbit",
        "spell_id": 383010,
        "visible_spell_id": null,
        "icon": "ability_mage_shattershield",
        "icon_candidates": [
          "ability_mage_shattershield"
        ]
      },
      "pve_tooltip": "Increases the number of Elemental Shields you can have active on yourself by 1.\nYou can have Earth Shield on yourself and one ally at the same time.",
      "pvp_tooltip": "Increases the number of Elemental Shields you can have active on yourself by 1.\nYou can have Earth Shield on yourself and one ally at the same time.",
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
      "talent_name": "Spirit Walk",
      "spell_id": 58875,
      "node_id": 103591,
      "entry_id": 127865,
      "definition_id": 132674,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103591,
        "node_name": "Spirit Walk / Gust of Wind",
        "node_type": "choice",
        "pos_x": 3300,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103596,
          103610
        ],
        "next": [
          103590,
          103614
        ],
        "entry_id": 127865,
        "entry_max_ranks": 1,
        "definition_id": 132674,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Spirit Walk",
        "spell_id": 58875,
        "visible_spell_id": null,
        "icon": "ability_tracking",
        "icon_candidates": [
          "ability_tracking"
        ]
      },
      "pve_tooltip": "Instant\n1 min cooldown\nRemoves all movement impairing effects and increases your movement speed by 60% for 8 sec.",
      "pvp_tooltip": "Instant\n1 min cooldown\nRemoves all movement impairing effects and increases your movement speed by 60% for 8 sec.",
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
      "talent_name": "Gust of Wind",
      "spell_id": 192063,
      "node_id": 103591,
      "entry_id": 127864,
      "definition_id": 132673,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103591,
        "node_name": "Spirit Walk / Gust of Wind",
        "node_type": "choice",
        "pos_x": 3300,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103596,
          103610
        ],
        "next": [
          103590,
          103614
        ],
        "entry_id": 127864,
        "entry_max_ranks": 1,
        "definition_id": 132673,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Gust of Wind",
        "spell_id": 192063,
        "visible_spell_id": null,
        "icon": "inv_misc_volatileair",
        "icon_candidates": [
          "inv_misc_volatileair"
        ]
      },
      "pve_tooltip": "Instant\n20 sec cooldown\nA gust of wind hurls you forward.",
      "pvp_tooltip": "Instant\n20 sec cooldown\nA gust of wind hurls you forward.",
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
      "talent_name": "Astral Shift",
      "spell_id": 108271,
      "node_id": 103616,
      "entry_id": 127893,
      "definition_id": 132702,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103616,
        "node_name": "Astral Shift",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103581,
          103610,
          103605
        ],
        "next": [
          103614,
          103611,
          103582
        ],
        "entry_id": 127893,
        "entry_max_ranks": 1,
        "definition_id": 132702,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Astral Shift",
        "spell_id": 108271,
        "visible_spell_id": null,
        "icon": "ability_shaman_astralshift",
        "icon_candidates": [
          "ability_shaman_astralshift"
        ]
      },
      "pve_tooltip": "Instant\n2 min cooldown\nShift partially into the elemental planes, taking 40% less damage for 12 sec.",
      "pvp_tooltip": "Instant\n2 min cooldown\nShift partially into the elemental planes, taking 40% less damage for 12 sec.",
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
      "talent_name": "Nature's Guardian",
      "spell_id": 30884,
      "node_id": 103613,
      "entry_id": 127890,
      "definition_id": 132699,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103613,
        "node_name": "Nature's Guardian",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103581,
          109492
        ],
        "next": [
          103582,
          103615
        ],
        "entry_id": 127890,
        "entry_max_ranks": 1,
        "definition_id": 132699,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Nature's Guardian",
        "spell_id": 30884,
        "visible_spell_id": null,
        "icon": "spell_nature_natureguardian",
        "icon_candidates": [
          "spell_nature_natureguardian"
        ]
      },
      "pve_tooltip": "When your health is brought below 35%, you instantly heal for 40% of your maximum health. Cannot occur more than once every 45 sec.",
      "pvp_tooltip": "When your health is brought below 35%, you instantly heal for 40% of your maximum health. Cannot occur more than once every 45 sec.",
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
      "talent_name": "Encasing Cold",
      "spell_id": 462762,
      "node_id": 109493,
      "entry_id": 135719,
      "definition_id": 140474,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109493,
        "node_name": "Encasing Cold / Arctic Snowstorm",
        "node_type": "choice",
        "pos_x": 6300,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109492
        ],
        "next": [
          103615
        ],
        "entry_id": 135719,
        "entry_max_ranks": 1,
        "definition_id": 140474,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Encasing Cold",
        "spell_id": 462762,
        "visible_spell_id": null,
        "icon": "ability_mage_coldasice",
        "icon_candidates": [
          "ability_mage_coldasice"
        ]
      },
      "pve_tooltip": "Increases the cooldown of Frost Shock by 15 sec, but Frost Shock now freezes targets in place for 4 sec.",
      "pvp_tooltip": "Increases the cooldown of Frost Shock by 15 sec, but Frost Shock now freezes targets in place for 4 sec.",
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
      "talent_name": "Arctic Snowstorm",
      "spell_id": 462764,
      "node_id": 109493,
      "entry_id": 135717,
      "definition_id": 140472,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109493,
        "node_name": "Encasing Cold / Arctic Snowstorm",
        "node_type": "choice",
        "pos_x": 6300,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109492
        ],
        "next": [
          103615
        ],
        "entry_id": 135717,
        "entry_max_ranks": 1,
        "definition_id": 140472,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Arctic Snowstorm",
        "spell_id": 462764,
        "visible_spell_id": null,
        "icon": "spell_frost_glacier",
        "icon_candidates": [
          "spell_frost_glacier"
        ]
      },
      "pve_tooltip": "Enemies within 10 yds of your Frost Shock are snared by 30%.",
      "pvp_tooltip": "Enemies within 10 yds of your Frost Shock are snared by 20%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 56,
          "end": 58,
          "old_token": "30",
          "new_token": "20",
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
          "talent_spell_id": 462764,
          "source_spell_id": 462765,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.666667,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": -20.00001,
          "is_final_pvp_modified": true,
          "dependency_path": [
            462764,
            462765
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
      "talent_name": "Healing Stream Totem",
      "spell_id": 392915,
      "node_id": 103590,
      "entry_id": 127863,
      "definition_id": 132672,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103590,
        "node_name": "Healing Stream Totem",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103591,
          103602
        ],
        "next": [
          103601,
          103622
        ],
        "entry_id": 127863,
        "entry_max_ranks": 1,
        "definition_id": 132672,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Healing Stream Totem",
        "spell_id": 392915,
        "visible_spell_id": 5394,
        "icon": "inv_spear_04",
        "icon_candidates": [
          "inv_spear_04"
        ]
      },
      "pve_tooltip": "1.8% of base mana / 5.0% of base mana / 5.0% of base mana / 5.0% of base mana\nInstant\n30 sec recharge\nSummons a totem at your feet for 15 sec that heals [Rushing Streams: two injured party or raid members / an injured party or raid member] within 40 yards for (67.68% of Spell Power) every 2 sec.\nIf you already know Healing Stream Totem, instead gain 1 additional charge of Healing Stream Totem.",
      "pvp_tooltip": "1.8% of base mana / 5.0% of base mana / 5.0% of base mana / 5.0% of base mana\nInstant\n30 sec recharge\nSummons a totem at your feet for 15 sec that heals [Rushing Streams: two injured party or raid members / an injured party or raid member] within 40 yards for (67.68% of Spell Power) every 2 sec.\nIf you already know Healing Stream Totem, instead gain 1 additional charge of Healing Stream Totem.",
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
          "coefficient_based": true,
          "simc_sp_coefficient": 0.6768,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "DISPLAY_OVERRIDE",
          "talent_spell_id": 392915,
          "source_spell_id": 52042,
          "effect_index": 1,
          "effect_text": "Heal (SP mod: 0.6768)",
          "base_value": null,
          "spell_pvp_multiplier": 1.15,
          "amount_kind": "direct",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.15,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            392915,
            5394,
            52042
          ],
          "dependency_relations": [
            "tooltip_override",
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
      "talent_name": "Winds of Al'Akir",
      "spell_id": 382215,
      "node_id": 103614,
      "entry_id": 127891,
      "definition_id": 132700,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103614,
        "node_name": "Winds of Al'Akir",
        "node_type": "single",
        "pos_x": 3900,
        "pos_y": 3000,
        "max_ranks": 2,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103591,
          103616
        ],
        "next": [
          103622,
          103579
        ],
        "entry_id": 127891,
        "entry_max_ranks": 2,
        "definition_id": 132700,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Winds of Al'Akir",
        "spell_id": 382215,
        "visible_spell_id": null,
        "icon": "ability_druid_galewinds",
        "icon_candidates": [
          "ability_druid_galewinds"
        ]
      },
      "pve_tooltip": "Increases your movement speed by 6% and the movement speed bonus of Ghost Wolf by an additional 10%.",
      "pvp_tooltip": "Increases your movement speed by 6% and the movement speed bonus of Ghost Wolf by an additional 10%.",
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
          "pve_tooltip": "Increases your movement speed by 3% and the movement speed bonus of Ghost Wolf by an additional 5%.",
          "pvp_tooltip": "Increases your movement speed by 3% and the movement speed bonus of Ghost Wolf by an additional 5%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Increases your movement speed by 6% and the movement speed bonus of Ghost Wolf by an additional 10%.",
          "pvp_tooltip": "Increases your movement speed by 6% and the movement speed bonus of Ghost Wolf by an additional 10%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Planes Traveler",
      "spell_id": 381647,
      "node_id": 103611,
      "entry_id": 127888,
      "definition_id": 132697,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103611,
        "node_name": "Planes Traveler / Astral Bulwark",
        "node_type": "choice",
        "pos_x": 4500,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103616
        ],
        "next": [
          103579,
          110085
        ],
        "entry_id": 127888,
        "entry_max_ranks": 1,
        "definition_id": 132697,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Planes Traveler",
        "spell_id": 381647,
        "visible_spell_id": null,
        "icon": "spell_shaman_astralshift",
        "icon_candidates": [
          "spell_shaman_astralshift"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Astral Shift by 30 sec.",
      "pvp_tooltip": "Reduces the cooldown of Astral Shift by 30 sec.",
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
      "talent_name": "Astral Bulwark",
      "spell_id": 377933,
      "node_id": 103611,
      "entry_id": 127887,
      "definition_id": 132696,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103611,
        "node_name": "Planes Traveler / Astral Bulwark",
        "node_type": "choice",
        "pos_x": 4500,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103616
        ],
        "next": [
          103579,
          110085
        ],
        "entry_id": 127887,
        "entry_max_ranks": 1,
        "definition_id": 132696,
        "entry_index": 300,
        "entry_type": "passive",
        "talent_name": "Astral Bulwark",
        "spell_id": 377933,
        "visible_spell_id": null,
        "icon": "spell_shaman_ancestralawakening",
        "icon_candidates": [
          "spell_shaman_ancestralawakening"
        ]
      },
      "pve_tooltip": "Astral Shift reduces damage taken by an additional 20%.",
      "pvp_tooltip": "Astral Shift reduces damage taken by an additional 20%.",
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
      "talent_name": "Brimming with Life",
      "spell_id": 381689,
      "node_id": 103582,
      "entry_id": 127855,
      "definition_id": 132664,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103582,
        "node_name": "Brimming with Life",
        "node_type": "single",
        "pos_x": 5100,
        "pos_y": 3000,
        "max_ranks": 2,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103613,
          103616
        ],
        "next": [
          110085,
          103606
        ],
        "entry_id": 127855,
        "entry_max_ranks": 2,
        "definition_id": 132664,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Brimming with Life",
        "spell_id": 381689,
        "visible_spell_id": null,
        "icon": "inv_jewelry_talisman_06",
        "icon_candidates": [
          "inv_jewelry_talisman_06"
        ]
      },
      "pve_tooltip": "Stamina increased by 15%.\nWhile you are at full health, Reincarnation cools down 100% faster.",
      "pvp_tooltip": "Stamina increased by 15%.\nWhile you are at full health, Reincarnation cools down 100% faster.",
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
          "pve_tooltip": "Stamina increased by 8%.\nWhile you are at full health, Reincarnation cools down 50% faster.",
          "pvp_tooltip": "Stamina increased by 8%.\nWhile you are at full health, Reincarnation cools down 50% faster.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Stamina increased by 15%.\nWhile you are at full health, Reincarnation cools down 100% faster.",
          "pvp_tooltip": "Stamina increased by 15%.\nWhile you are at full health, Reincarnation cools down 100% faster.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Wind Shear",
      "spell_id": 57994,
      "node_id": 103615,
      "entry_id": 127892,
      "definition_id": 132701,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103615,
        "node_name": "Wind Shear",
        "node_type": "single",
        "pos_x": 6300,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103613,
          109493
        ],
        "next": [
          103606,
          103628
        ],
        "entry_id": 127892,
        "entry_max_ranks": 1,
        "definition_id": 132701,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Wind Shear",
        "spell_id": 57994,
        "visible_spell_id": null,
        "icon": "spell_nature_cyclone",
        "icon_candidates": [
          "spell_nature_cyclone"
        ]
      },
      "pve_tooltip": "30 yd range\nInstant\n12 sec cooldown\nDisrupts the target's concentration with a burst of wind, interrupting spellcasting and preventing any spell in that school from being cast for 4 sec.",
      "pvp_tooltip": "30 yd range\nInstant\n12 sec cooldown\nDisrupts the target's concentration with a burst of wind, interrupting spellcasting and preventing any spell in that school from being cast for 4 sec.",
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
      "talent_name": "Elemental Resistance",
      "spell_id": 462368,
      "node_id": 103601,
      "entry_id": 127876,
      "definition_id": 132685,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103601,
        "node_name": "Elemental Resistance",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103590
        ],
        "next": [
          103594
        ],
        "entry_id": 127876,
        "entry_max_ranks": 1,
        "definition_id": 132685,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Resistance",
        "spell_id": 462368,
        "visible_spell_id": null,
        "icon": "spell_fireresistancetotem_01",
        "icon_candidates": [
          "spell_fireresistancetotem_01"
        ]
      },
      "pve_tooltip": "Healing from Healing Stream Totem reduces Fire, Frost, and Nature damage taken by 6% for 3 sec.",
      "pvp_tooltip": "Healing from Healing Stream Totem reduces Fire, Frost, and Nature damage taken by 6% for 3 sec.",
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
      "talent_name": "Earthgrab Totem",
      "spell_id": 51485,
      "node_id": 103622,
      "entry_id": 127902,
      "definition_id": 132711,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103622,
        "node_name": "Earthgrab Totem",
        "node_type": "single",
        "pos_x": 3300,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103614,
          103590
        ],
        "next": [
          103594,
          103608
        ],
        "entry_id": 127902,
        "entry_max_ranks": 1,
        "definition_id": 132711,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Earthgrab Totem",
        "spell_id": 51485,
        "visible_spell_id": null,
        "icon": "spell_nature_stranglevines",
        "icon_candidates": [
          "spell_nature_stranglevines"
        ]
      },
      "pve_tooltip": "0.5% of base mana\n35 yd range\nInstant\n30 sec cooldown\nSummons a totem at the target location for 20 sec. The totem pulses every 2 sec, rooting all enemies within 8 yards for 8 sec. Enemies previously rooted by the totem instead suffer 50% movement speed reduction.",
      "pvp_tooltip": "0.5% of base mana\n35 yd range\nInstant\n30 sec cooldown\nSummons a totem at the target location for 20 sec. The totem pulses every 2 sec, rooting all enemies within 8 yards for 8 sec. Enemies previously rooted by the totem instead suffer 30% movement speed reduction.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 235,
          "end": 237,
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
          "talent_spell_id": 51485,
          "source_spell_id": 116947,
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
            51485,
            116947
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
      "talent_name": "Capacitor Totem",
      "spell_id": 192058,
      "node_id": 103579,
      "entry_id": 127851,
      "definition_id": 132660,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103579,
        "node_name": "Capacitor Totem",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103614,
          103611
        ],
        "next": [
          103608,
          103618,
          103627
        ],
        "entry_id": 127851,
        "entry_max_ranks": 1,
        "definition_id": 132660,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Capacitor Totem",
        "spell_id": 192058,
        "visible_spell_id": null,
        "icon": "spell_nature_brilliance",
        "icon_candidates": [
          "spell_nature_brilliance"
        ]
      },
      "pve_tooltip": "2% of base mana\n40 yd range\nInstant\n1 min cooldown\nSummons a totem at the target location that gathers electrical energy from the surrounding air and explodes after 2 sec, stunning all enemies within 8 yards for 3 sec.",
      "pvp_tooltip": "2% of base mana\n40 yd range\nInstant\n1 min cooldown\nSummons a totem at the target location that gathers electrical energy from the surrounding air and explodes after 2 sec, stunning all enemies within 8 yards for 3 sec.",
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
      "talent_name": "Spiritual Awakening",
      "spell_id": 1270375,
      "node_id": 110085,
      "entry_id": 136585,
      "definition_id": 141358,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110085,
        "node_name": "Spiritual Awakening",
        "node_type": "single",
        "pos_x": 5100,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103582,
          103611
        ],
        "next": [
          103627,
          103585
        ],
        "entry_id": 136585,
        "entry_max_ranks": 1,
        "definition_id": 141358,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Spiritual Awakening",
        "spell_id": 1270375,
        "visible_spell_id": null,
        "icon": "spell_shaman_blessingoftheeternals",
        "icon_candidates": [
          "spell_shaman_blessingoftheeternals"
        ]
      },
      "pve_tooltip": "Mastery increased by 3%.",
      "pvp_tooltip": "Mastery increased by 3%.",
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
      "talent_name": "Enhanced Imbues",
      "spell_id": 462796,
      "node_id": 103606,
      "entry_id": 127881,
      "definition_id": 132690,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103606,
        "node_name": "Enhanced Imbues",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103615,
          103582
        ],
        "next": [
          103585
        ],
        "entry_id": 127881,
        "entry_max_ranks": 1,
        "definition_id": 132690,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Enhanced Imbues",
        "spell_id": 462796,
        "visible_spell_id": null,
        "icon": "spell_nature_rockbiter",
        "icon_candidates": [
          "spell_nature_rockbiter"
        ]
      },
      "pve_tooltip": "The effects of your weapon and shield imbues are increased by 30%.",
      "pvp_tooltip": "The effects of your weapon and shield imbues are increased by 30%.",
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
      "talent_name": "Windveil",
      "spell_id": 355630,
      "node_id": 103628,
      "entry_id": 127910,
      "definition_id": 132719,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103628,
        "node_name": "Windveil",
        "node_type": "single",
        "pos_x": 6300,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103615
        ],
        "next": [
          103623
        ],
        "entry_id": 127910,
        "entry_max_ranks": 1,
        "definition_id": 132719,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Windveil",
        "spell_id": 355630,
        "visible_spell_id": null,
        "icon": "inv_elemental_primal_air",
        "icon_candidates": [
          "inv_elemental_primal_air"
        ]
      },
      "pve_tooltip": "Interrupting a spell with Wind Shear reduces all spell damage taken by 15% for 12 sec.",
      "pvp_tooltip": "Interrupting a spell with Wind Shear reduces all spell damage taken by 15% for 12 sec.",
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
      "talent_name": "Refreshing Waters",
      "spell_id": 378211,
      "node_id": 103594,
      "entry_id": 127869,
      "definition_id": 132678,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103594,
        "node_name": "Refreshing Waters",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103601,
          103622
        ],
        "next": [
          103624,
          103584
        ],
        "entry_id": 127869,
        "entry_max_ranks": 1,
        "definition_id": 132678,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Refreshing Waters",
        "spell_id": 378211,
        "visible_spell_id": null,
        "icon": "ability_shaman_fortifyingwaters",
        "icon_candidates": [
          "ability_shaman_fortifyingwaters"
        ]
      },
      "pve_tooltip": "Your Healing Surge is 30% more effective on yourself.",
      "pvp_tooltip": "Your Healing Surge is 30% more effective on yourself.",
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
      "talent_name": "Cleanse Spirit",
      "spell_id": 51886,
      "node_id": 103608,
      "entry_id": 127884,
      "definition_id": 132693,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103608,
        "node_name": "Cleanse Spirit",
        "node_type": "single",
        "pos_x": 3900,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103622,
          103579
        ],
        "next": [
          103624,
          103617
        ],
        "entry_id": 127884,
        "entry_max_ranks": 1,
        "definition_id": 132693,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Cleanse Spirit",
        "spell_id": 51886,
        "visible_spell_id": null,
        "icon": "ability_shaman_cleansespirit",
        "icon_candidates": [
          "ability_shaman_cleansespirit"
        ]
      },
      "pve_tooltip": "10% of base mana\n40 yd range\nInstant\n8 sec cooldown\nRemoves all Curse effects from a friendly target.",
      "pvp_tooltip": "10% of base mana\n40 yd range\nInstant\n8 sec cooldown\nRemoves all Curse effects from a friendly target.",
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
      "talent_name": "Static Charge",
      "spell_id": 265046,
      "node_id": 103618,
      "entry_id": 127896,
      "definition_id": 132705,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103618,
        "node_name": "Static Charge",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 4200,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103579
        ],
        "next": [
          103617
        ],
        "entry_id": 127896,
        "entry_max_ranks": 2,
        "definition_id": 132705,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Static Charge",
        "spell_id": 265046,
        "visible_spell_id": null,
        "icon": "spell_nature_brilliance",
        "icon_candidates": [
          "spell_nature_brilliance"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Capacitor Totem by 20 sec.",
      "pvp_tooltip": "Reduces the cooldown of Capacitor Totem by 20 sec.",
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
          "pve_tooltip": "Reduces the cooldown of Capacitor Totem by 10 sec.",
          "pvp_tooltip": "Reduces the cooldown of Capacitor Totem by 10 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Reduces the cooldown of Capacitor Totem by 20 sec.",
          "pvp_tooltip": "Reduces the cooldown of Capacitor Totem by 20 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Wind Rush Totem",
      "spell_id": 192077,
      "node_id": 103627,
      "entry_id": 127909,
      "definition_id": 132718,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103627,
        "node_name": "Wind Rush Totem",
        "node_type": "single",
        "pos_x": 5100,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110085,
          103579
        ],
        "next": [
          103617,
          103607
        ],
        "entry_id": 127909,
        "entry_max_ranks": 1,
        "definition_id": 132718,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Wind Rush Totem",
        "spell_id": 192077,
        "visible_spell_id": null,
        "icon": "ability_shaman_windwalktotem",
        "icon_candidates": [
          "ability_shaman_windwalktotem"
        ]
      },
      "pve_tooltip": "1% of base mana\n40 yd range\nInstant\n2 min cooldown\nSummons a totem at the target location for 15 sec, continually granting all allies who pass within 10 yards 40% increased movement speed for 5 sec.",
      "pvp_tooltip": "1% of base mana\n40 yd range\nInstant\n2 min cooldown\nSummons a totem at the target location for 15 sec, continually granting all allies who pass within 10 yards 40% increased movement speed for 5 sec.",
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
      "talent_name": "Earth Elemental",
      "spell_id": 198103,
      "node_id": 103585,
      "entry_id": 127858,
      "definition_id": 132667,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103585,
        "node_name": "Earth Elemental",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103606,
          110085
        ],
        "next": [
          103612,
          103623
        ],
        "entry_id": 127858,
        "entry_max_ranks": 1,
        "definition_id": 132667,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Earth Elemental",
        "spell_id": 198103,
        "visible_spell_id": null,
        "icon": "spell_nature_earthelemental_totem",
        "icon_candidates": [
          "spell_nature_earthelemental_totem"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n3 min cooldown\nCalls forth a Greater Earth Elemental to protect you and your allies, generating high threat and taunting enemies periodically for 30 sec.",
      "pvp_tooltip": "40 yd range\nInstant\n3 min cooldown\nCalls forth a Greater Earth Elemental to protect you and your allies, generating high threat and taunting enemies periodically for 30 sec.",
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
      "talent_name": "Purge",
      "spell_id": 370,
      "node_id": 103624,
      "entry_id": 127905,
      "definition_id": 132714,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103624,
        "node_name": "Purge / Greater Purge",
        "node_type": "choice",
        "pos_x": 3300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103608,
          103594
        ],
        "next": [
          103584,
          109386
        ],
        "entry_id": 127905,
        "entry_max_ranks": 1,
        "definition_id": 132714,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Purge",
        "spell_id": 370,
        "visible_spell_id": null,
        "icon": "spell_nature_purge",
        "icon_candidates": [
          "spell_nature_purge"
        ]
      },
      "pve_tooltip": "14% of base mana\n30 yd range\nInstant\nPurges the enemy target, removing 1 beneficial Magic effect.[Successfully purging a target grants a stack of Maelstrom Weapon.]",
      "pvp_tooltip": "14% of base mana\n30 yd range\nInstant\nPurges the enemy target, removing 1 beneficial Magic effect.[Successfully purging a target grants a stack of Maelstrom Weapon.]",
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
      "talent_name": "Greater Purge",
      "spell_id": 378773,
      "node_id": 103624,
      "entry_id": 127904,
      "definition_id": 132713,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103624,
        "node_name": "Purge / Greater Purge",
        "node_type": "choice",
        "pos_x": 3300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103608,
          103594
        ],
        "next": [
          103584,
          109386
        ],
        "entry_id": 127904,
        "entry_max_ranks": 1,
        "definition_id": 132713,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Greater Purge",
        "spell_id": 378773,
        "visible_spell_id": null,
        "icon": "spell_shaman_focusedstrikes",
        "icon_candidates": [
          "spell_shaman_focusedstrikes"
        ]
      },
      "pve_tooltip": "21% of base mana\n30 yd range\nInstant\n12 sec cooldown\nPurges the enemy target, removing 2 beneficial Magic effects.",
      "pvp_tooltip": "21% of base mana\n30 yd range\nInstant\n12 sec cooldown\nPurges the enemy target, removing 2 beneficial Magic effects.",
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
      "talent_name": "Nature's Fury",
      "spell_id": 381655,
      "node_id": 103617,
      "entry_id": 127894,
      "definition_id": 132703,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103617,
        "node_name": "Nature's Fury",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 4800,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103627,
          103618,
          103608
        ],
        "next": [
          109386,
          103586
        ],
        "entry_id": 127894,
        "entry_max_ranks": 2,
        "definition_id": 132703,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Nature's Fury",
        "spell_id": 381655,
        "visible_spell_id": null,
        "icon": "spell_nature_spiritarmor",
        "icon_candidates": [
          "spell_nature_spiritarmor"
        ]
      },
      "pve_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 4%.",
      "pvp_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 4%.",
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
          "pve_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 2%.",
          "pvp_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 2%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 4%.",
          "pvp_tooltip": "Increases the critical strike chance of your Nature spells and abilities by 4%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Ascending Air",
      "spell_id": 462791,
      "node_id": 103607,
      "entry_id": 127883,
      "definition_id": 132692,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103607,
        "node_name": "Ascending Air / Jet Stream",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103627
        ],
        "next": [
          103586,
          103625
        ],
        "entry_id": 127883,
        "entry_max_ranks": 1,
        "definition_id": 132692,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Ascending Air",
        "spell_id": 462791,
        "visible_spell_id": null,
        "icon": "achievement_raidprimalist_windelemental",
        "icon_candidates": [
          "achievement_raidprimalist_windelemental"
        ]
      },
      "pve_tooltip": "Wind Rush Totem's cooldown is reduced by 30 sec and its movement speed effect lasts an additional 2 sec.",
      "pvp_tooltip": "Wind Rush Totem's cooldown is reduced by 30 sec and its movement speed effect lasts an additional 2 sec.",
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
      "talent_name": "Jet Stream",
      "spell_id": 462817,
      "node_id": 103607,
      "entry_id": 127882,
      "definition_id": 132691,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103607,
        "node_name": "Ascending Air / Jet Stream",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103627
        ],
        "next": [
          103586,
          103625
        ],
        "entry_id": 127882,
        "entry_max_ranks": 1,
        "definition_id": 132691,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Jet Stream",
        "spell_id": 462817,
        "visible_spell_id": null,
        "icon": "inv_elemental_primal_air",
        "icon_candidates": [
          "inv_elemental_primal_air"
        ]
      },
      "pve_tooltip": "Wind Rush Totem's movement speed bonus is increased by 10% and now removes snares.",
      "pvp_tooltip": "Wind Rush Totem's movement speed bonus is increased by 10% and now removes snares.",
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
      "talent_name": "Primordial Bond",
      "spell_id": 1279819,
      "node_id": 103612,
      "entry_id": 127889,
      "definition_id": 132698,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103612,
        "node_name": "Primordial Bond",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103585
        ],
        "next": [
          103625
        ],
        "entry_id": 127889,
        "entry_max_ranks": 1,
        "definition_id": 132698,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Primordial Bond",
        "spell_id": 1279819,
        "visible_spell_id": null,
        "icon": "inv_elemental_primal_earth",
        "icon_candidates": [
          "inv_elemental_primal_earth"
        ]
      },
      "pve_tooltip": "Your Earth Elemental no longer taunts nearby enemies or generates threat and instead increases your maximum health by 15% while active.",
      "pvp_tooltip": "Your Earth Elemental no longer taunts nearby enemies or generates threat and instead increases your maximum health by 15% while active.",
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
      "talent_name": "Hex",
      "spell_id": 51514,
      "node_id": 103623,
      "entry_id": 127903,
      "definition_id": 132712,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103623,
        "node_name": "Hex",
        "node_type": "single",
        "pos_x": 6300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103628,
          103585
        ],
        "next": [
          103625,
          103600
        ],
        "entry_id": 127903,
        "entry_max_ranks": 1,
        "definition_id": 132712,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Hex",
        "spell_id": 51514,
        "visible_spell_id": null,
        "icon": "spell_shaman_hex",
        "icon_candidates": [
          "spell_shaman_hex"
        ]
      },
      "pve_tooltip": "30 yd range\n1.7 sec cast\n30 sec cooldown\nTransforms the enemy into a frog for 1 min. While hexed, the victim is incapacitated, and cannot attack or cast spells. Damage may cancel the effect. Limit 1. Only works on Humanoids and Beasts.",
      "pvp_tooltip": "30 yd range\n1.7 sec cast\n30 sec cooldown\nTransforms the enemy into a frog for 1 min. While hexed, the victim is incapacitated, and cannot attack or cast spells. Damage may cancel the effect. Limit 1. Only works on Humanoids and Beasts.",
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
      "talent_name": "Spiritwalker's Grace",
      "spell_id": 79206,
      "node_id": 103584,
      "entry_id": 127857,
      "definition_id": 132666,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103584,
        "node_name": "Spiritwalker's Grace",
        "node_type": "single",
        "pos_x": 2700,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103594,
          103624
        ],
        "next": [
          103626
        ],
        "entry_id": 127857,
        "entry_max_ranks": 1,
        "definition_id": 132666,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Spiritwalker's Grace",
        "spell_id": 79206,
        "visible_spell_id": null,
        "icon": "spell_shaman_spiritwalkersgrace",
        "icon_candidates": [
          "spell_shaman_spiritwalkersgrace"
        ]
      },
      "pve_tooltip": "2.82% of base mana\nInstant\n2 min cooldown\nCalls upon the guidance of the spirits for 15 sec, permitting movement while casting Shaman spells. Castable while casting.",
      "pvp_tooltip": "2.82% of base mana\nInstant\n2 min cooldown\nCalls upon the guidance of the spirits for 15 sec, permitting movement while casting Shaman spells. Castable while casting.",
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
      "talent_name": "Totemic Projection",
      "spell_id": 108287,
      "node_id": 109386,
      "entry_id": 135590,
      "definition_id": 140346,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109386,
        "node_name": "Totemic Projection",
        "node_type": "single",
        "pos_x": 3900,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103617,
          103624
        ],
        "next": [
          103587
        ],
        "entry_id": 135590,
        "entry_max_ranks": 1,
        "definition_id": 140346,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Totemic Projection",
        "spell_id": 108287,
        "visible_spell_id": null,
        "icon": "ability_shaman_totemrelocation",
        "icon_candidates": [
          "ability_shaman_totemrelocation"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n10 sec cooldown\nRelocates your active totems to the specified location.",
      "pvp_tooltip": "40 yd range\nInstant\n10 sec cooldown\nRelocates your active totems to the specified location.",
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
      "talent_name": "Elemental Warding",
      "spell_id": 381650,
      "node_id": 103586,
      "entry_id": 127859,
      "definition_id": 132668,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103586,
        "node_name": "Elemental Warding",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103617,
          103607
        ],
        "next": [
          103587,
          103599,
          103593
        ],
        "entry_id": 127859,
        "entry_max_ranks": 1,
        "definition_id": 132668,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Warding",
        "spell_id": 381650,
        "visible_spell_id": null,
        "icon": "inv_10_elementalcombinedfoozles_primordial",
        "icon_candidates": [
          "inv_10_elementalcombinedfoozles_primordial"
        ]
      },
      "pve_tooltip": "Reduces all magic damage taken by 8%.",
      "pvp_tooltip": "Reduces all magic damage taken by 8%.",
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
      "talent_name": "Totemic Focus",
      "spell_id": 382201,
      "node_id": 103625,
      "entry_id": 127906,
      "definition_id": 132715,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103625,
        "node_name": "Totemic Focus",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103607,
          103612,
          103623
        ],
        "next": [
          103593,
          109387
        ],
        "entry_id": 127906,
        "entry_max_ranks": 1,
        "definition_id": 132715,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Totemic Focus",
        "spell_id": 382201,
        "visible_spell_id": null,
        "icon": "inv_relics_totemofrebirth",
        "icon_candidates": [
          "inv_relics_totemofrebirth"
        ]
      },
      "pve_tooltip": "Increases the radius of your totem effects by 15%.\nIncreases the duration of your Earthbind and Earthgrab Totems by 10 sec.\nIncreases the duration of your Healing Stream, Tremor, Poison Cleansing, and Wind Rush Totems by 3.0 sec.",
      "pvp_tooltip": "Increases the radius of your totem effects by 15%.\nIncreases the duration of your Earthbind and Earthgrab Totems by 10 sec.\nIncreases the duration of your Healing Stream, Tremor, Poison Cleansing, and Wind Rush Totems by 3.0 sec.",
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
      "talent_name": "Graceful Spirit",
      "spell_id": 192088,
      "node_id": 103626,
      "entry_id": 127908,
      "definition_id": 132717,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103626,
        "node_name": "Graceful Spirit / Spiritwalker's Aegis",
        "node_type": "choice",
        "pos_x": 2700,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103584
        ],
        "next": [
          103620
        ],
        "entry_id": 127908,
        "entry_max_ranks": 1,
        "definition_id": 132717,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Graceful Spirit",
        "spell_id": 192088,
        "visible_spell_id": null,
        "icon": "spell_shaman_spectraltransformation",
        "icon_candidates": [
          "spell_shaman_spectraltransformation"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Spiritwalker's Grace by 30 sec and increases your movement speed by 20% while it is active.",
      "pvp_tooltip": "Reduces the cooldown of Spiritwalker's Grace by 30 sec and increases your movement speed by 20% while it is active.",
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
      "talent_name": "Spiritwalker's Aegis",
      "spell_id": 378077,
      "node_id": 103626,
      "entry_id": 127907,
      "definition_id": 132716,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103626,
        "node_name": "Graceful Spirit / Spiritwalker's Aegis",
        "node_type": "choice",
        "pos_x": 2700,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103584
        ],
        "next": [
          103620
        ],
        "entry_id": 127907,
        "entry_max_ranks": 1,
        "definition_id": 132716,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Spiritwalker's Aegis",
        "spell_id": 378077,
        "visible_spell_id": null,
        "icon": "ability_racial_forceshield",
        "icon_candidates": [
          "ability_racial_forceshield"
        ]
      },
      "pve_tooltip": "When you cast Spiritwalker's Grace, you become immune to Silence and Interrupt effects for 5 sec.",
      "pvp_tooltip": "When you cast Spiritwalker's Grace, you become immune to Silence and Interrupt effects for 5 sec.",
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
      "talent_name": "Mana Spring",
      "spell_id": 381930,
      "node_id": 103587,
      "entry_id": 127860,
      "definition_id": 132669,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103587,
        "node_name": "Mana Spring",
        "node_type": "single",
        "pos_x": 3900,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103586,
          109386
        ],
        "next": [
          103620,
          109388
        ],
        "entry_id": 127860,
        "entry_max_ranks": 1,
        "definition_id": 132669,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Mana Spring",
        "spell_id": 381930,
        "visible_spell_id": null,
        "icon": "spell_nature_manaregentotem",
        "icon_candidates": [
          "spell_nature_manaregentotem"
        ]
      },
      "pve_tooltip": "Level 90\nYour Lava Burst casts restore 150 mana to you and 4 allies nearest to you within 40 yards.\nAllies can only benefit from one Shaman's Mana Spring effect at a time, prioritizing healers.",
      "pvp_tooltip": "Level 90\nYour Lava Burst casts restore 150 mana to you and 4 allies nearest to you within 40 yards.\nAllies can only benefit from one Shaman's Mana Spring effect at a time, prioritizing healers.",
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
      "talent_name": "Tremor Totem",
      "spell_id": 8143,
      "node_id": 103599,
      "entry_id": 127874,
      "definition_id": 132683,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103599,
        "node_name": "Tremor Totem / Poison Cleansing Totem",
        "node_type": "choice",
        "pos_x": 4500,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103586
        ],
        "next": [
          109388
        ],
        "entry_id": 127874,
        "entry_max_ranks": 1,
        "definition_id": 132683,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Tremor Totem",
        "spell_id": 8143,
        "visible_spell_id": null,
        "icon": "spell_nature_tremortotem",
        "icon_candidates": [
          "spell_nature_tremortotem"
        ]
      },
      "pve_tooltip": "0.46% of base mana\nInstant\n1 min cooldown\nSummons a totem at your feet that shakes the ground around it for 10 sec, removing Fear, Charm and Sleep effects from party and raid members within 30 yards.",
      "pvp_tooltip": "0.46% of base mana\nInstant\n1 min cooldown\nSummons a totem at your feet that shakes the ground around it for 10 sec, removing Fear, Charm and Sleep effects from party and raid members within 30 yards.",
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
      "talent_name": "Poison Cleansing Totem",
      "spell_id": 383013,
      "node_id": 103599,
      "entry_id": 136567,
      "definition_id": 141340,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103599,
        "node_name": "Tremor Totem / Poison Cleansing Totem",
        "node_type": "choice",
        "pos_x": 4500,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103586
        ],
        "next": [
          109388
        ],
        "entry_id": 136567,
        "entry_max_ranks": 1,
        "definition_id": 141340,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Poison Cleansing Totem",
        "spell_id": 383013,
        "visible_spell_id": null,
        "icon": "spell_nature_poisoncleansingtotem",
        "icon_candidates": [
          "spell_nature_poisoncleansingtotem"
        ]
      },
      "pve_tooltip": "0.5% of base mana\n40 yd range\nInstant\n2 min cooldown\nSummons a totem at your feet that removes all Poison effects from a nearby party or raid member within 30 yards every 1.5 sec for 6 sec.",
      "pvp_tooltip": "0.5% of base mana\n40 yd range\nInstant\n2 min cooldown\nSummons a totem at your feet that removes all Poison effects from a nearby party or raid member within 30 yards every 1.5 sec for 6 sec.",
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
      "talent_name": "Therazane's Resilience",
      "spell_id": 1217622,
      "node_id": 103593,
      "entry_id": 127868,
      "definition_id": 132677,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103593,
        "node_name": "Therazane's Resilience / Reactive Warding",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103586,
          103625
        ],
        "next": [
          109388,
          109387
        ],
        "entry_id": 127868,
        "entry_max_ranks": 1,
        "definition_id": 132677,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Therazane's Resilience",
        "spell_id": 1217622,
        "visible_spell_id": null,
        "icon": "shaman_pvp_rockshield",
        "icon_candidates": [
          "shaman_pvp_rockshield"
        ]
      },
      "pve_tooltip": "Earth Shield no longer loses charges and is 115% effective.",
      "pvp_tooltip": "Earth Shield no longer loses charges and is 115% effective.",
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
      "talent_name": "Reactive Warding",
      "spell_id": 462454,
      "node_id": 103593,
      "entry_id": 136584,
      "definition_id": 141357,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103593,
        "node_name": "Therazane's Resilience / Reactive Warding",
        "node_type": "choice",
        "pos_x": 5100,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103586,
          103625
        ],
        "next": [
          109388,
          109387
        ],
        "entry_id": 136584,
        "entry_max_ranks": 1,
        "definition_id": 141357,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Reactive Warding",
        "spell_id": 462454,
        "visible_spell_id": null,
        "icon": "inv_10_elementalcombinedfoozles_water",
        "icon_candidates": [
          "inv_10_elementalcombinedfoozles_water"
        ]
      },
      "pve_tooltip": "Level 90\nWhen refreshing Earth Shield, your target is healed for (273.33% of Spell Power) for each stack of Earth Shield they are missing.\nAdditionally, Earth Shield can consume charges 1.0 sec faster.",
      "pvp_tooltip": "Level 90\nWhen refreshing Earth Shield, your target is healed for (273.33% of Spell Power) for each stack of Earth Shield they are missing.\nAdditionally, Earth Shield can consume charges 1.0 sec faster.",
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
      "talent_name": "Voodoo Mastery",
      "spell_id": 204268,
      "node_id": 103600,
      "entry_id": 127875,
      "definition_id": 132684,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103600,
        "node_name": "Voodoo Mastery",
        "node_type": "single",
        "pos_x": 6300,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103623
        ],
        "next": [
          109387
        ],
        "entry_id": 127875,
        "entry_max_ranks": 1,
        "definition_id": 132684,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Voodoo Mastery",
        "spell_id": 204268,
        "visible_spell_id": null,
        "icon": "spell_shaman_hex",
        "icon_candidates": [
          "spell_shaman_hex"
        ]
      },
      "pve_tooltip": "Your Hex target is slowed by 70% during Hex and for 6 sec after it ends.\nReduces the cooldown of Hex by 15 sec.",
      "pvp_tooltip": "Your Hex target is slowed by 50% during Hex and for 6 sec after it ends.\nReduces the cooldown of Hex by 15 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 29,
          "end": 31,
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
          "talent_spell_id": 204268,
          "source_spell_id": 378080,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Decrease Movement Speed% (33)",
          "base_value": 70.0,
          "spell_pvp_multiplier": 0.714286,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": 50.00002,
          "is_final_pvp_modified": true,
          "dependency_path": [
            204268,
            378080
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
      "talent_name": "Nature's Swiftness",
      "spell_id": 378081,
      "node_id": 103620,
      "entry_id": 127899,
      "definition_id": 132708,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103620,
        "node_name": "Nature's Swiftness",
        "node_type": "single",
        "pos_x": 3300,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103587,
          103626
        ],
        "next": [],
        "entry_id": 127899,
        "entry_max_ranks": 1,
        "definition_id": 132708,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Nature's Swiftness",
        "spell_id": 378081,
        "visible_spell_id": null,
        "icon": "spell_nature_ravenform",
        "icon_candidates": [
          "spell_nature_ravenform"
        ]
      },
      "pve_tooltip": "Instant\n1 min cooldown\nYour next healing or damaging Nature spell is instant cast and costs no mana.",
      "pvp_tooltip": "Instant\n1 min cooldown\nYour next healing or damaging Nature spell is instant cast and costs no mana.",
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
      "talent_name": "Totemic Surge",
      "spell_id": 381867,
      "node_id": 109388,
      "entry_id": 135592,
      "definition_id": 140348,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109388,
        "node_name": "Totemic Surge",
        "node_type": "single",
        "pos_x": 4500,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103599,
          103587,
          103593
        ],
        "next": [],
        "entry_id": 135592,
        "entry_max_ranks": 1,
        "definition_id": 140348,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Totemic Surge",
        "spell_id": 381867,
        "visible_spell_id": null,
        "icon": "spell_nature_agitatingtotem",
        "icon_candidates": [
          "spell_nature_agitatingtotem"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of most totems by 5 sec.",
      "pvp_tooltip": "Reduces the cooldown of most totems by 5 sec.",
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
      "talent_name": "Instinctive Imbuements",
      "spell_id": 1270350,
      "node_id": 109387,
      "entry_id": 135591,
      "definition_id": 140347,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109387,
        "node_name": "Instinctive Imbuements",
        "node_type": "single",
        "pos_x": 5700,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103593,
          103625,
          103600
        ],
        "next": [],
        "entry_id": 135591,
        "entry_max_ranks": 1,
        "definition_id": 140347,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Instinctive Imbuements",
        "spell_id": 1270350,
        "visible_spell_id": null,
        "icon": "ability_shaman_ascendance",
        "icon_candidates": [
          "ability_shaman_ascendance"
        ]
      },
      "pve_tooltip": "Lightning Shield increases your Intellect by 3%.\nCasting Lightning Shield now applies your weapon imbuements. Earth Shield is also applied if you have the Elemental Orbit talent.",
      "pvp_tooltip": "Lightning Shield increases your Intellect by 3%.\nCasting Lightning Shield now applies your weapon imbuements. Earth Shield is also applied if you have the Elemental Orbit talent.",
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
      "talent_name": "Earth Shock",
      "spell_id": 8042,
      "node_id": 80984,
      "entry_id": 101854,
      "definition_id": 106811,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80984,
        "node_name": "Earth Shock / Elemental Blast",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          80985,
          80983,
          80981
        ],
        "entry_id": 101854,
        "entry_max_ranks": 1,
        "definition_id": 106811,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Earth Shock",
        "spell_id": 8042,
        "visible_spell_id": null,
        "icon": "spell_nature_earthshock",
        "icon_candidates": [
          "spell_nature_earthshock"
        ]
      },
      "pve_tooltip": "60 Maelstrom\n40 yd range\nInstant\nInstantly shocks the target with concussive force, causing (790.005% of Spell Power) Nature damage.",
      "pvp_tooltip": "60 Maelstrom\n40 yd range\nInstant\nInstantly shocks the target with concussive force, causing (694.6988% of Spell Power) Nature damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 93,
          "end": 100,
          "old_token": "790.005",
          "new_token": "694.6988",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "790.005",
          "new": "694.6988"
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
          "simc_sp_coefficient": 7.90005,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 8042,
          "source_spell_id": 8042,
          "effect_index": 1,
          "effect_text": "School Damage (Nature) (SP mod: 7.90005)",
          "base_value": null,
          "spell_pvp_multiplier": 0.916,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.87936,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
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
      "talent_name": "Elemental Blast",
      "spell_id": 117014,
      "node_id": 80984,
      "entry_id": 127924,
      "definition_id": 132733,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80984,
        "node_name": "Earth Shock / Elemental Blast",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          80985,
          80983,
          80981
        ],
        "entry_id": 127924,
        "entry_max_ranks": 1,
        "definition_id": 132733,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Elemental Blast",
        "spell_id": 117014,
        "visible_spell_id": null,
        "icon": "shaman_talent_elementalblast",
        "icon_candidates": [
          "shaman_talent_elementalblast"
        ]
      },
      "pve_tooltip": "0.55% of base mana / 90 Maelstrom\n40 yd range\n2 sec cast\n1 Charge\nHarnesses the raw power of the elements, dealing (201.25% of Spell Power) Elemental damage and increasing your Critical Strike or Haste by 8% or Mastery by (8 * 1.875)% for 10 sec.",
      "pvp_tooltip": "0.55% of base mana / 90 Maelstrom\n40 yd range\n2 sec cast\n1 Charge\nHarnesses the raw power of the elements, dealing (127.512% of Spell Power) Elemental damage and increasing your Critical Strike or Haste by 8% or Mastery by (8 * 1.875)% for 10 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 116,
          "end": 122,
          "old_token": "201.25",
          "new_token": "127.512",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "201.25",
          "new": "127.512"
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
          "simc_sp_coefficient": 2.0125,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 117014,
          "source_spell_id": 117014,
          "effect_index": 1,
          "effect_text": "School Damage (2): elemental (SP mod: 2.0125)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.6335999999999999,
          "final_pvp_multiplier": 0.6335999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266394,
              "amount_kind": "direct",
              "value_pct": -34.0,
              "factor": 0.6599999999999999,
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
      "talent_name": "Earthquake",
      "spell_id": 462620,
      "node_id": 80985,
      "entry_id": 101855,
      "definition_id": 106814,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80985,
        "node_name": "Earthquake / Earthquake",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80984
        ],
        "next": [
          80990
        ],
        "entry_id": 101855,
        "entry_max_ranks": 1,
        "definition_id": 106814,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Earthquake",
        "spell_id": 462620,
        "visible_spell_id": null,
        "icon": "spell_shaman_earthquake",
        "icon_candidates": [
          "spell_shaman_earthquake"
        ]
      },
      "pve_tooltip": "60 Maelstrom\n40 yd range\nInstant\nCauses the earth within 8 yards of your target to tremble and break, dealing [6 * (63.25% of Spell Power)] Nature damage over 6 sec and has a 5% chance to knock the enemy down. Multiple uses of Earthquake may overlap.\nThis spell is cast at your target.",
      "pvp_tooltip": "60 Maelstrom\n40 yd range\nInstant\nCauses the earth within 8 yards of your target to tremble and break, dealing [6 * (66.792% of Spell Power)] Nature damage over 6 sec and has a 5% chance to knock the enemy down. Multiple uses of Earthquake may overlap.\nThis spell is cast at your target.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 116,
          "end": 121,
          "old_token": "63.25",
          "new_token": "66.792",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "63.25",
          "new": "66.792"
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
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 462620,
          "source_spell_id": 77478,
          "effect_index": 1,
          "effect_text": "School Damage (Nature) (SP mod: 0.6325)",
          "base_value": null,
          "spell_pvp_multiplier": 1.1,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            462620,
            77478
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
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
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Earthquake",
      "spell_id": 61882,
      "node_id": 80985,
      "entry_id": 127925,
      "definition_id": 132734,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80985,
        "node_name": "Earthquake / Earthquake",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80984
        ],
        "next": [
          80990
        ],
        "entry_id": 127925,
        "entry_max_ranks": 1,
        "definition_id": 132734,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Earthquake",
        "spell_id": 61882,
        "visible_spell_id": null,
        "icon": "spell_shaman_earthquake",
        "icon_candidates": [
          "spell_shaman_earthquake"
        ]
      },
      "pve_tooltip": "60 Maelstrom\n40 yd range\nInstant\nCauses the earth within 8 yards of the target location to tremble and break, dealing [6 * (63.25% of Spell Power)] Nature damage over 6 sec and has a 5% chance to knock the enemy down. Multiple uses of Earthquake may overlap.\nThis spell is cast at a selected location.",
      "pvp_tooltip": "60 Maelstrom\n40 yd range\nInstant\nCauses the earth within 8 yards of the target location to tremble and break, dealing [6 * (66.792% of Spell Power)] Nature damage over 6 sec and has a 5% chance to knock the enemy down. Multiple uses of Earthquake may overlap.\nThis spell is cast at a selected location.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 124,
          "end": 129,
          "old_token": "63.25",
          "new_token": "66.792",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "63.25",
          "new": "66.792"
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
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 61882,
          "source_spell_id": 77478,
          "effect_index": 1,
          "effect_text": "School Damage (Nature) (SP mod: 0.6325)",
          "base_value": null,
          "spell_pvp_multiplier": 1.1,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            61882,
            77478
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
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
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Elemental Fury",
      "spell_id": 60188,
      "node_id": 80983,
      "entry_id": 101853,
      "definition_id": 106810,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80983,
        "node_name": "Elemental Fury",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80984
        ],
        "next": [
          81000
        ],
        "entry_id": 101853,
        "entry_max_ranks": 1,
        "definition_id": 106810,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Fury",
        "spell_id": 60188,
        "visible_spell_id": null,
        "icon": "spell_fire_volcano",
        "icon_candidates": [
          "spell_fire_volcano"
        ]
      },
      "pve_tooltip": "Your damaging critical strikes deal (50 / Primordial Fury: 75 / Feedback Loop: 65 + 200)% damage instead of the usual 200%.",
      "pvp_tooltip": "Your damaging critical strikes deal (50 / Primordial Fury: 75 / Feedback Loop: 65 + 200)% damage instead of the usual 200%.",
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
      "talent_name": "Echo of the Elements",
      "spell_id": 333919,
      "node_id": 80981,
      "entry_id": 101850,
      "definition_id": 106837,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80981,
        "node_name": "Echo of the Elements",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80984
        ],
        "next": [
          80999
        ],
        "entry_id": 101850,
        "entry_max_ranks": 1,
        "definition_id": 106837,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Echo of the Elements",
        "spell_id": 333919,
        "visible_spell_id": null,
        "icon": "ability_shaman_echooftheelements",
        "icon_candidates": [
          "ability_shaman_echooftheelements"
        ]
      },
      "pve_tooltip": "Lava Burst has an additional charge.",
      "pvp_tooltip": "Lava Burst has an additional charge.",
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
      "talent_name": "Flash of Lightning",
      "spell_id": 381936,
      "node_id": 80990,
      "entry_id": 101861,
      "definition_id": 106843,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80990,
        "node_name": "Flash of Lightning",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80985
        ],
        "next": [
          80997,
          103635
        ],
        "entry_id": 101861,
        "entry_max_ranks": 1,
        "definition_id": 106843,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Flash of Lightning",
        "spell_id": 381936,
        "visible_spell_id": null,
        "icon": "spell_lightning_lightningbolt01",
        "icon_candidates": [
          "spell_lightning_lightningbolt01"
        ]
      },
      "pve_tooltip": "Increases the critical strike chance of Lightning Bolt and Chain Lightning by 10%.",
      "pvp_tooltip": "Increases the critical strike chance of Lightning Bolt and Chain Lightning by 10%.",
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
      "talent_name": "Tectonic Collapse",
      "spell_id": 1258899,
      "node_id": 81000,
      "entry_id": 101874,
      "definition_id": 106831,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81000,
        "node_name": "Tectonic Collapse / Aftershock",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80983
        ],
        "next": [
          80988
        ],
        "entry_id": 101874,
        "entry_max_ranks": 1,
        "definition_id": 106831,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Tectonic Collapse",
        "spell_id": 1258899,
        "visible_spell_id": null,
        "icon": "item_earthenmight",
        "icon_candidates": [
          "item_earthenmight"
        ]
      },
      "pve_tooltip": "Earth Shock, Elemental Blast, and Earthquake deal 20% increased damage.",
      "pvp_tooltip": "Earth Shock, Elemental Blast, and Earthquake deal 20% increased damage.",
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
      "talent_name": "Aftershock",
      "spell_id": 273221,
      "node_id": 81000,
      "entry_id": 101873,
      "definition_id": 106830,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81000,
        "node_name": "Tectonic Collapse / Aftershock",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80983
        ],
        "next": [
          80988
        ],
        "entry_id": 101873,
        "entry_max_ranks": 1,
        "definition_id": 106830,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Aftershock",
        "spell_id": 273221,
        "visible_spell_id": null,
        "icon": "spell_nature_stormreach",
        "icon_candidates": [
          "spell_nature_stormreach"
        ]
      },
      "pve_tooltip": "Earth Shock, Elemental Blast, and Earthquake have a 25% chance to refund all Maelstrom spent.",
      "pvp_tooltip": "Earth Shock, Elemental Blast, and Earthquake have a 25% chance to refund all Maelstrom spent.",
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
      "talent_name": "Molten Wrath",
      "spell_id": 1258843,
      "node_id": 80999,
      "entry_id": 101872,
      "definition_id": 106832,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80999,
        "node_name": "Molten Wrath / Master of the Elements",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80981
        ],
        "next": [
          81004
        ],
        "entry_id": 101872,
        "entry_max_ranks": 1,
        "definition_id": 106832,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Molten Wrath",
        "spell_id": 1258843,
        "visible_spell_id": null,
        "icon": "spell_shaman_lavaburst",
        "icon_candidates": [
          "spell_shaman_lavaburst"
        ]
      },
      "pve_tooltip": "Lava Burst deals 10% additional damage.",
      "pvp_tooltip": "Lava Burst deals 10% additional damage.",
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
      "talent_name": "Master of the Elements",
      "spell_id": 16166,
      "node_id": 80999,
      "entry_id": 136714,
      "definition_id": 141486,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80999,
        "node_name": "Molten Wrath / Master of the Elements",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80981
        ],
        "next": [
          81004
        ],
        "entry_id": 136714,
        "entry_max_ranks": 1,
        "definition_id": 141486,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Master of the Elements",
        "spell_id": 16166,
        "visible_spell_id": null,
        "icon": "spell_nature_elementalabsorption",
        "icon_candidates": [
          "spell_nature_elementalabsorption"
        ]
      },
      "pve_tooltip": "Casting Lava Burst increases the damage or healing of your next Nature, Physical, or Frost spell by 15%.",
      "pvp_tooltip": "Casting Lava Burst increases the damage or healing of your next Nature, Physical, or Frost spell by 15%.",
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
      "talent_name": "Lightning Capacitor",
      "spell_id": 462862,
      "node_id": 80997,
      "entry_id": 101870,
      "definition_id": 106817,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80997,
        "node_name": "Lightning Capacitor",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80990
        ],
        "next": [
          103638
        ],
        "entry_id": 101870,
        "entry_max_ranks": 1,
        "definition_id": 106817,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lightning Capacitor",
        "spell_id": 462862,
        "visible_spell_id": null,
        "icon": "spell_nature_lightningshield",
        "icon_candidates": [
          "spell_nature_lightningshield"
        ]
      },
      "pve_tooltip": "While Lightning Shield is active, your Nature damage dealt is increased by 8%.",
      "pvp_tooltip": "While Lightning Shield is active, your Nature damage dealt is increased by 8%.",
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
      "talent_name": "Stormkeeper",
      "spell_id": 191634,
      "node_id": 80988,
      "entry_id": 101859,
      "definition_id": 106819,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80988,
        "node_name": "Stormkeeper",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81000
        ],
        "next": [
          81016,
          103639,
          80998
        ],
        "entry_id": 101859,
        "entry_max_ranks": 1,
        "definition_id": 106819,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Stormkeeper",
        "spell_id": 191634,
        "visible_spell_id": null,
        "icon": "ability_thunderking_lightningwhip",
        "icon_candidates": [
          "ability_thunderking_lightningwhip"
        ]
      },
      "pve_tooltip": "1.5 sec cast\n1 min cooldown\nCharge yourself with lightning, causing your next 2 Lightning Bolts to be instant cast and deal 150% more damage, or cause your next 2 Chain Lightings to be instant cast and trigger an Elemental Overload on every target.\nGenerates 10 Maelstrom.",
      "pvp_tooltip": "1.5 sec cast\n1 min cooldown\nCharge yourself with lightning, causing your next 2 Lightning Bolts to be instant cast and deal 52.5% more damage, or cause your next 2 Chain Lightings to be instant cast and trigger an Elemental Overload on every target.\nGenerates 10 Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 124,
          "end": 127,
          "old_token": "150",
          "new_token": "52.5",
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
          "old": "150",
          "new": "52.5"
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
          "talent_spell_id": 191634,
          "source_spell_id": 191634,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0) | Attributes: Suppress Points Stacking (6)",
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.35,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.35,
          "final_pvp_value": 52.5,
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
      "talent_name": "Flametongue Weapon",
      "spell_id": 318038,
      "node_id": 81004,
      "entry_id": 101879,
      "definition_id": 106829,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81004,
        "node_name": "Flametongue Weapon",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80999
        ],
        "next": [
          103630
        ],
        "entry_id": 101879,
        "entry_max_ranks": 1,
        "definition_id": 106829,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Flametongue Weapon",
        "spell_id": 318038,
        "visible_spell_id": null,
        "icon": "spell_fire_flametounge",
        "icon_candidates": [
          "spell_fire_flametounge"
        ]
      },
      "pve_tooltip": "Instant\nImbue your weapon with the element of Fire for 1 hour, increasing the damage of your Fire spells by 5.0%.",
      "pvp_tooltip": "Instant\nImbue your weapon with the element of Fire for 1 hour, increasing the damage of your Fire spells by 5.0%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "attack_power_coefficient",
          "old": 3.9600000000000004,
          "new": 3.8016,
          "full_tooltip_match_count": 1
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
          "simc_ap_coefficient": 0.0396,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 318038,
          "source_spell_id": 10444,
          "effect_index": 1,
          "effect_text": "School Damage (Fire) (AP mod: 0.0396 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            318038,
            319778,
            10444
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
      "talent_name": "Storm Frenzy",
      "spell_id": 462695,
      "node_id": 103635,
      "entry_id": 127917,
      "definition_id": 132726,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103635,
        "node_name": "Storm Frenzy",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80990
        ],
        "next": [
          103638,
          103631,
          80995
        ],
        "entry_id": 127917,
        "entry_max_ranks": 1,
        "definition_id": 132726,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Storm Frenzy",
        "spell_id": 462695,
        "visible_spell_id": null,
        "icon": "spell_nature_callstorm",
        "icon_candidates": [
          "spell_nature_callstorm"
        ]
      },
      "pve_tooltip": "Reduces the cast time of Lightning Bolt [Tempest: Tempest] and Chain Lightning by 15%.",
      "pvp_tooltip": "Reduces the cast time of Lightning Bolt [Tempest: Tempest] and Chain Lightning by 15%.",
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
      "talent_name": "Swelling Maelstrom",
      "spell_id": 381707,
      "node_id": 81016,
      "entry_id": 101893,
      "definition_id": 106815,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81016,
        "node_name": "Swelling Maelstrom",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80988
        ],
        "next": [
          103631
        ],
        "entry_id": 101893,
        "entry_max_ranks": 1,
        "definition_id": 106815,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Swelling Maelstrom",
        "spell_id": 381707,
        "visible_spell_id": null,
        "icon": "spell_shaman_maelstromweapon",
        "icon_candidates": [
          "spell_shaman_maelstromweapon"
        ]
      },
      "pve_tooltip": "Increases your maximum Maelstrom by 50.\nIncreases Earth Shock, Elemental Blast, and Earthquake damage by 5%.",
      "pvp_tooltip": "Increases your maximum Maelstrom by 50.\nIncreases Earth Shock, Elemental Blast, and Earthquake damage by 5%.",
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
      "talent_name": "Primordial Fury",
      "spell_id": 378193,
      "node_id": 103639,
      "entry_id": 127920,
      "definition_id": 132729,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103639,
        "node_name": "Primordial Fury",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80988
        ],
        "next": [
          103631,
          110066
        ],
        "entry_id": 127920,
        "entry_max_ranks": 1,
        "definition_id": 132729,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Primordial Fury",
        "spell_id": 378193,
        "visible_spell_id": null,
        "icon": "inv_10_elementalshardfoozles_primordial",
        "icon_candidates": [
          "inv_10_elementalshardfoozles_primordial"
        ]
      },
      "pve_tooltip": "Elemental Fury increases critical strike damage by an additional 25%.",
      "pvp_tooltip": "Elemental Fury increases critical strike damage by an additional 25%.",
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
      "talent_name": "Fury of the Storms",
      "spell_id": 191717,
      "node_id": 80998,
      "entry_id": 101871,
      "definition_id": 106816,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80998,
        "node_name": "Fury of the Storms / Herald of the Storms",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80988
        ],
        "next": [
          103633,
          81005
        ],
        "entry_id": 101871,
        "entry_max_ranks": 1,
        "definition_id": 106816,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Fury of the Storms",
        "spell_id": 191717,
        "visible_spell_id": null,
        "icon": "inv_stormelemental",
        "icon_candidates": [
          "inv_stormelemental"
        ]
      },
      "pve_tooltip": "Casting Stormkeeper summons a Greater Storm Elemental to hurl gusts of wind at your enemies for 10 sec.",
      "pvp_tooltip": "Casting Stormkeeper summons a Greater Storm Elemental to hurl gusts of wind at your enemies for 10 sec.",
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
      "talent_name": "Herald of the Storms",
      "spell_id": 468571,
      "node_id": 80998,
      "entry_id": 128223,
      "definition_id": 133030,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80998,
        "node_name": "Fury of the Storms / Herald of the Storms",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80988
        ],
        "next": [
          103633,
          81005
        ],
        "entry_id": 128223,
        "entry_max_ranks": 1,
        "definition_id": 133030,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Herald of the Storms",
        "spell_id": 468571,
        "visible_spell_id": null,
        "icon": "achievement_raidprimalist_windelemental",
        "icon_candidates": [
          "achievement_raidprimalist_windelemental"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Stormkeeper by 15 sec.",
      "pvp_tooltip": "Reduces the cooldown of Stormkeeper by 15 sec.",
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
      "talent_name": "Flames of the Cauldron",
      "spell_id": 378266,
      "node_id": 103630,
      "entry_id": 127912,
      "definition_id": 132721,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103630,
        "node_name": "Flames of the Cauldron",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81004
        ],
        "next": [
          81005,
          110186
        ],
        "entry_id": 127912,
        "entry_max_ranks": 1,
        "definition_id": 132721,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Flames of the Cauldron",
        "spell_id": 378266,
        "visible_spell_id": null,
        "icon": "inv_misc_cauldron_fire",
        "icon_candidates": [
          "inv_misc_cauldron_fire"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Flame Shock and Voltaic Blaze by 1.5 sec.\nFlame Shock deals damage 15% faster.",
      "pvp_tooltip": "Reduces the cooldown of Flame Shock and Voltaic Blaze by 3 sec.\nFlame Shock deals damage 15% faster.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 57,
          "end": 60,
          "old_token": "1.5",
          "new_token": "3",
          "kind": "ordinary_value",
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
          "kind": "ordinary_value",
          "old": "1.5",
          "new": "3"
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
          "talent_spell_id": 378266,
          "source_spell_id": 378266,
          "effect_index": 3,
          "effect_text": "Apply Aura (6) | Apply Flat Modifier w/ Label (219): Spell Cooldown (11)",
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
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
          "talent_spell_id": 378266,
          "source_spell_id": 378266,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Cooldown (11)",
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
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
      "talent_name": "Amped Up",
      "spell_id": 1269360,
      "node_id": 103638,
      "entry_id": 127919,
      "definition_id": 132728,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103638,
        "node_name": "Amped Up",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80997,
          103635
        ],
        "next": [
          80996,
          80995
        ],
        "entry_id": 127919,
        "entry_max_ranks": 1,
        "definition_id": 132728,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Amped Up",
        "spell_id": 1269360,
        "visible_spell_id": null,
        "icon": "inv_10_elementalcombinedfoozles_lightning",
        "icon_candidates": [
          "inv_10_elementalcombinedfoozles_lightning"
        ]
      },
      "pve_tooltip": "Increases your haste by 3%.",
      "pvp_tooltip": "Increases your haste by 3%.",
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
      "talent_name": "Elemental Resonance",
      "spell_id": 1258895,
      "node_id": 103631,
      "entry_id": 127913,
      "definition_id": 132722,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103631,
        "node_name": "Elemental Resonance / Thunderstrike Ward",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103635,
          81016,
          103639
        ],
        "next": [
          80995,
          103636,
          81015
        ],
        "entry_id": 127913,
        "entry_max_ranks": 1,
        "definition_id": 132722,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Resonance",
        "spell_id": 1258895,
        "visible_spell_id": null,
        "icon": "inv_10_elementalcombinedfoozles_primordial",
        "icon_candidates": [
          "inv_10_elementalcombinedfoozles_primordial"
        ]
      },
      "pve_tooltip": "All Elemental damage increased by 3%.",
      "pvp_tooltip": "All Elemental damage increased by 3%.",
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
      "talent_name": "Thunderstrike Ward",
      "spell_id": 462757,
      "node_id": 103631,
      "entry_id": 135716,
      "definition_id": 140471,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103631,
        "node_name": "Elemental Resonance / Thunderstrike Ward",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103635,
          81016,
          103639
        ],
        "next": [
          80995,
          103636,
          81015
        ],
        "entry_id": 135716,
        "entry_max_ranks": 1,
        "definition_id": 140471,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Thunderstrike Ward",
        "spell_id": 462757,
        "visible_spell_id": null,
        "icon": "inv_armorkit_lightning_imbued",
        "icon_candidates": [
          "inv_armorkit_lightning_imbued"
        ]
      },
      "pve_tooltip": "Instant\nImbue your shield with the element of Lightning for 1 hour, giving Lightning Bolt and Chain Lightning a chance to call down 2 Thunderstrikes on your target for (71.5% of Spell Power) Nature damage.",
      "pvp_tooltip": "Instant\nImbue your shield with the element of Lightning for 1 hour, giving Lightning Bolt and Chain Lightning a chance to call down 2 Thunderstrikes on your target for (68.64% of Spell Power) Nature damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 169,
          "end": 173,
          "old_token": "71.5",
          "new_token": "68.64",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "71.5",
          "new": "68.64"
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
          "simc_sp_coefficient": 0.715,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 462757,
          "source_spell_id": 462763,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature (SP mod: 0.715)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            462757,
            462763
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
      "talent_name": "Path of the Seer",
      "spell_id": 1269364,
      "node_id": 110066,
      "entry_id": 136561,
      "definition_id": 141334,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110066,
        "node_name": "Path of the Seer",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103639
        ],
        "next": [
          81015
        ],
        "entry_id": 136561,
        "entry_max_ranks": 1,
        "definition_id": 141334,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Path of the Seer",
        "spell_id": 1269364,
        "visible_spell_id": null,
        "icon": "spell_shaman_elementaloath",
        "icon_candidates": [
          "spell_shaman_elementaloath"
        ]
      },
      "pve_tooltip": "Increases your Intellect by 3%.",
      "pvp_tooltip": "Increases your Intellect by 3%.",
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
      "talent_name": "Elemental Unity",
      "spell_id": 462866,
      "node_id": 103633,
      "entry_id": 127915,
      "definition_id": 132724,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103633,
        "node_name": "Elemental Unity",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80998
        ],
        "next": [
          81015,
          103634,
          81010
        ],
        "entry_id": 127915,
        "entry_max_ranks": 1,
        "definition_id": 132724,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Unity",
        "spell_id": 462866,
        "visible_spell_id": null,
        "icon": "inv_10_elementalspiritfoozles_air",
        "icon_candidates": [
          "inv_10_elementalspiritfoozles_air"
        ]
      },
      "pve_tooltip": "While a Fire Elemental is active, your Fire damage dealt is increased by 6%.\nWhile a Storm Elemental is active, your Nature damage dealt is increased by 6%.",
      "pvp_tooltip": "While a Fire Elemental is active, your Fire damage dealt is increased by 6%.\nWhile a Storm Elemental is active, your Nature damage dealt is increased by 6%.",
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
      "talent_name": "Searing Flames",
      "spell_id": 381782,
      "node_id": 81005,
      "entry_id": 101880,
      "definition_id": 106847,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81005,
        "node_name": "Searing Flames",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80998,
          103630
        ],
        "next": [
          81010,
          110186
        ],
        "entry_id": 101880,
        "entry_max_ranks": 1,
        "definition_id": 106847,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Searing Flames",
        "spell_id": 381782,
        "visible_spell_id": null,
        "icon": "inv_offhand_1h_artifactdoomhammer_d_01",
        "icon_candidates": [
          "inv_offhand_1h_artifactdoomhammer_d_01"
        ]
      },
      "pve_tooltip": "Flame Shock damage has a chance to generate 2 Maelstrom.",
      "pvp_tooltip": "Flame Shock damage has a chance to generate 2 Maelstrom.",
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
      "talent_name": "Power of the Maelstrom",
      "spell_id": 191861,
      "node_id": 80996,
      "entry_id": 101869,
      "definition_id": 106823,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80996,
        "node_name": "Power of the Maelstrom",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103638
        ],
        "next": [
          80993
        ],
        "entry_id": 101869,
        "entry_max_ranks": 1,
        "definition_id": 106823,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Power of the Maelstrom",
        "spell_id": 191861,
        "visible_spell_id": null,
        "icon": "spell_fire_masterofelements",
        "icon_candidates": [
          "spell_fire_masterofelements"
        ]
      },
      "pve_tooltip": "Chain Lightning and Lightning Bolt have a 15% chance to cause your next Lava Burst deal 20% extra damage, stacking up to 2 times.",
      "pvp_tooltip": "Chain Lightning and Lightning Bolt have a 15% chance to cause your next Lava Burst deal 20% extra damage, stacking up to 2 times.",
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
      "talent_name": "Earthshatter",
      "spell_id": 468626,
      "node_id": 80995,
      "entry_id": 101867,
      "definition_id": 106821,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80995,
        "node_name": "Earthshatter",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103635,
          103631,
          103638
        ],
        "next": [
          81003
        ],
        "entry_id": 101867,
        "entry_max_ranks": 1,
        "definition_id": 106821,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Earthshatter",
        "spell_id": 468626,
        "visible_spell_id": null,
        "icon": "spell_nature_earthquake",
        "icon_candidates": [
          "spell_nature_earthquake"
        ]
      },
      "pve_tooltip": "Increases Earth Shock and Earthquake damage by 8% and the stat bonuses granted by Elemental Blast by 25%.",
      "pvp_tooltip": "Increases Earth Shock and Earthquake damage by 8% and the stat bonuses granted by Elemental Blast by 25%.",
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
      "talent_name": "Storm Infusion",
      "spell_id": 1258889,
      "node_id": 103636,
      "entry_id": 127918,
      "definition_id": 132727,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103636,
        "node_name": "Storm Infusion",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103631
        ],
        "next": [
          81003
        ],
        "entry_id": 127918,
        "entry_max_ranks": 1,
        "definition_id": 132727,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Storm Infusion",
        "spell_id": 1258889,
        "visible_spell_id": null,
        "icon": "inv_misc_stormlordsfavor",
        "icon_candidates": [
          "inv_misc_stormlordsfavor"
        ]
      },
      "pve_tooltip": "Elemental Resonance\nAll elemental damage is increased by an additional 2%.\nThunderstrike Ward\nIncreases the chance for Thunderstrikes to occur by 30% and increases Thunderstrike damage by 75%.",
      "pvp_tooltip": "Elemental Resonance\nAll elemental damage is increased by an additional 2%.\nThunderstrike Ward\nIncreases the chance for Thunderstrikes to occur by 30% and increases Thunderstrike damage by 75%.",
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
      "talent_name": "Echo Chamber",
      "spell_id": 382032,
      "node_id": 81015,
      "entry_id": 101892,
      "definition_id": 106824,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81015,
        "node_name": "Echo Chamber",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110066,
          103631,
          103633
        ],
        "next": [
          81003,
          80989,
          81008
        ],
        "entry_id": 101892,
        "entry_max_ranks": 1,
        "definition_id": 106824,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Echo Chamber",
        "spell_id": 382032,
        "visible_spell_id": null,
        "icon": "spell_nature_lightningoverload",
        "icon_candidates": [
          "spell_nature_lightningoverload"
        ]
      },
      "pve_tooltip": "Increases the damage dealt by your Elemental Overloads by 25%.",
      "pvp_tooltip": "Increases the damage dealt by your Elemental Overloads by 25%.",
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
      "talent_name": "Everlasting Elements",
      "spell_id": 462867,
      "node_id": 103634,
      "entry_id": 127916,
      "definition_id": 132725,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103634,
        "node_name": "Everlasting Elements",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103633
        ],
        "next": [
          81008
        ],
        "entry_id": 127916,
        "entry_max_ranks": 1,
        "definition_id": 132725,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Everlasting Elements",
        "spell_id": 462867,
        "visible_spell_id": null,
        "icon": "spell_nature_earthelemental_totem",
        "icon_candidates": [
          "spell_nature_earthelemental_totem"
        ]
      },
      "pve_tooltip": "Increases the duration of your Elementals by 20%.",
      "pvp_tooltip": "Increases the duration of your Elementals by 20%.",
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
      "talent_name": "Earthen Rage",
      "spell_id": 170374,
      "node_id": 81010,
      "entry_id": 101887,
      "definition_id": 106854,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81010,
        "node_name": "Earthen Rage",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81005,
          103633
        ],
        "next": [
          81008,
          103641
        ],
        "entry_id": 101887,
        "entry_max_ranks": 1,
        "definition_id": 106854,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Earthen Rage",
        "spell_id": 170374,
        "visible_spell_id": null,
        "icon": "ability_earthen_pillar",
        "icon_candidates": [
          "ability_earthen_pillar"
        ]
      },
      "pve_tooltip": "Your damaging spells incite the earth around you to come to your aid for 6 sec, repeatedly dealing (42.471% of Spell Power) Nature damage to your most recently attacked target.",
      "pvp_tooltip": "Your damaging spells incite the earth around you to come to your aid for 6 sec, repeatedly dealing (30.1714% of Spell Power) Nature damage to your most recently attacked target.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 100,
          "end": 106,
          "old_token": "42.471",
          "new_token": "30.1714",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "42.471",
          "new": "30.1714"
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
          "simc_sp_coefficient": 0.42471,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 170374,
          "source_spell_id": 170379,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature (SP mod: 0.42471)",
          "base_value": null,
          "spell_pvp_multiplier": 0.74,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.7103999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            170374,
            170379
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
      "talent_name": "Lava Flows",
      "spell_id": 1273485,
      "node_id": 110186,
      "entry_id": 136713,
      "definition_id": 141485,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110186,
        "node_name": "Lava Flows",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81005,
          103630
        ],
        "next": [
          103641
        ],
        "entry_id": 136713,
        "entry_max_ranks": 1,
        "definition_id": 141485,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lava Flows",
        "spell_id": 1273485,
        "visible_spell_id": null,
        "icon": "spell_shaman_lavaflow",
        "icon_candidates": [
          "spell_shaman_lavaflow"
        ]
      },
      "pve_tooltip": "Lava Burst damage increased by 5%.\nLava Burst and Lava Burst Overload generate 1 additional Maelstrom.",
      "pvp_tooltip": "Lava Burst damage increased by 5%.\nLava Burst and Lava Burst Overload generate 1 additional Maelstrom.",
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
      "talent_name": "Fusion of Elements",
      "spell_id": 462840,
      "node_id": 80993,
      "entry_id": 101865,
      "definition_id": 106841,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80993,
        "node_name": "Fusion of Elements",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80996
        ],
        "next": [
          81012
        ],
        "entry_id": 101865,
        "entry_max_ranks": 1,
        "definition_id": 106841,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Fusion of Elements",
        "spell_id": 462840,
        "visible_spell_id": null,
        "icon": "achievement_raidprimalist_council",
        "icon_candidates": [
          "achievement_raidprimalist_council"
        ]
      },
      "pve_tooltip": "Consuming Power of the Maelstrom additionally fires an Elemental Blast at your target at 40% effectiveness.",
      "pvp_tooltip": "Consuming Power of the Maelstrom additionally fires an Elemental Blast at your target at 40% effectiveness.",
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
      "talent_name": "Eye of the Storm",
      "spell_id": 381708,
      "node_id": 81003,
      "entry_id": 101877,
      "definition_id": 106827,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81003,
        "node_name": "Eye of the Storm",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80995,
          81015,
          103636
        ],
        "next": [
          81012,
          81002
        ],
        "entry_id": 101877,
        "entry_max_ranks": 1,
        "definition_id": 106827,
        "entry_index": 300,
        "entry_type": "passive",
        "talent_name": "Eye of the Storm",
        "spell_id": 381708,
        "visible_spell_id": null,
        "icon": "spell_shadow_soulleech_2",
        "icon_candidates": [
          "spell_shadow_soulleech_2"
        ]
      },
      "pve_tooltip": "Reduces the Maelstrom cost of Earth Shock and Earthquake by 5.\nReduces the Maelstrom cost of Elemental Blast by 10.",
      "pvp_tooltip": "Reduces the Maelstrom cost of Earth Shock and Earthquake by 5.\nReduces the Maelstrom cost of Elemental Blast by 10.",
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
      "talent_name": "Ascendance",
      "spell_id": 114050,
      "node_id": 80989,
      "entry_id": 101860,
      "definition_id": 106820,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80989,
        "node_name": "Ascendance",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81015
        ],
        "next": [
          81002,
          80992
        ],
        "entry_id": 101860,
        "entry_max_ranks": 1,
        "definition_id": 106820,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Ascendance",
        "spell_id": 114050,
        "visible_spell_id": null,
        "icon": "8026697",
        "icon_candidates": [
          "8026697",
          "inv121_ability_shaman_ascendance_fire"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n3 min cooldown\nTransform into a Flame Ascendant for 15 sec, instantly casting a Flame Shock and a 50% effectiveness Lava Burst at up to 6 nearby enemies.\nWhile ascended, Elemental Overload damage is increased by 30% and spells affected by your Mastery: Elemental Overload cause 1 additional Elemental Overload.",
      "pvp_tooltip": "40 yd range\nInstant\n3 min cooldown\nTransform into a Flame Ascendant for 15 sec, instantly casting a Flame Shock and a 0% effectiveness Lava Burst at up to 6 nearby enemies.\nWhile ascended, Elemental Overload damage is increased by 30% and spells affected by your Mastery: Elemental Overload cause 1 additional Elemental Overload.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 118,
          "end": 120,
          "old_token": "50",
          "new_token": "0",
          "kind": "ordinary_value",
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
          "kind": "ordinary_value",
          "old": "50",
          "new": "0"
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
          "talent_spell_id": 114050,
          "source_spell_id": 114050,
          "effect_index": 2,
          "effect_text": "Dummy (3)",
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.0,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.0,
          "final_pvp_value": 0.0,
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
      "talent_name": "Inferno Arc",
      "spell_id": 1259047,
      "node_id": 81008,
      "entry_id": 101885,
      "definition_id": 106852,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81008,
        "node_name": "Inferno Arc",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81015,
          81010,
          103634
        ],
        "next": [
          81007
        ],
        "entry_id": 101885,
        "entry_max_ranks": 1,
        "definition_id": 106852,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Inferno Arc",
        "spell_id": 1259047,
        "visible_spell_id": null,
        "icon": "spell_shaman_shockinglava",
        "icon_candidates": [
          "spell_shaman_shockinglava"
        ]
      },
      "pve_tooltip": "Lightning Bolt, Chain Lightning, Earth Shock, Elemental Blast, and Earthquake deal 10% increased damage to targets affected by Flame Shock.",
      "pvp_tooltip": "Lightning Bolt, Chain Lightning, Earth Shock, Elemental Blast, and Earthquake deal 10% increased damage to targets affected by Flame Shock.",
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
      "talent_name": "Flames of the Firelord",
      "spell_id": 381784,
      "node_id": 103641,
      "entry_id": 127922,
      "definition_id": 132731,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103641,
        "node_name": "Flames of the Firelord",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110186,
          81010
        ],
        "next": [
          81007
        ],
        "entry_id": 127922,
        "entry_max_ranks": 1,
        "definition_id": 132731,
        "entry_index": 300,
        "entry_type": "passive",
        "talent_name": "Flames of the Firelord",
        "spell_id": 381784,
        "visible_spell_id": null,
        "icon": "achievement_firelands-raid_ragnaros",
        "icon_candidates": [
          "achievement_firelands-raid_ragnaros",
          "achievement_firelands_raid_ragnaros"
        ]
      },
      "pve_tooltip": "Flame Shock damage increased by 100%.",
      "pvp_tooltip": "Flame Shock damage increased by 100%.",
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
      "talent_name": "Lightning Rod",
      "spell_id": 210689,
      "node_id": 81012,
      "entry_id": 101889,
      "definition_id": 106838,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81012,
        "node_name": "Lightning Rod",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81003,
          80993
        ],
        "next": [
          80991
        ],
        "entry_id": 101889,
        "entry_max_ranks": 1,
        "definition_id": 106838,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lightning Rod",
        "spell_id": 210689,
        "visible_spell_id": null,
        "icon": "inv_rod_enchantedcobalt",
        "icon_candidates": [
          "inv_rod_enchantedcobalt"
        ]
      },
      "pve_tooltip": "[Tempest: Tempest] Earth Shock, Elemental Blast, and Earthquake make your target a Lightning Rod for 8 sec.\nLightning Rods take 10% of all damage you deal with [Tempest: Tempest, Lightning Bolt / Lightning Bolt] and Chain Lightning.",
      "pvp_tooltip": "[Tempest: Tempest] Earth Shock, Elemental Blast, and Earthquake make your target a Lightning Rod for 8 sec.\nLightning Rods take 10% of all damage you deal with [Tempest: Tempest, Lightning Bolt / Lightning Bolt] and Chain Lightning.",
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
      "talent_name": "Mountains Will Fall",
      "spell_id": 381726,
      "node_id": 81002,
      "entry_id": 101876,
      "definition_id": 106826,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81002,
        "node_name": "Mountains Will Fall",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81003,
          80989
        ],
        "next": [],
        "entry_id": 101876,
        "entry_max_ranks": 1,
        "definition_id": 106826,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Mountains Will Fall",
        "spell_id": 381726,
        "visible_spell_id": null,
        "icon": "inv_elementalearth2",
        "icon_candidates": [
          "inv_elementalearth2"
        ]
      },
      "pve_tooltip": "Earth Shock, Elemental Blast, and Earthquake can trigger your Mastery: Elemental Overload at 50% effectiveness.\nOverloaded Earthquakes do not knock enemies down.",
      "pvp_tooltip": "Earth Shock, Elemental Blast, and Earthquake can trigger your Mastery: Elemental Overload at 50% effectiveness.\nOverloaded Earthquakes do not knock enemies down.",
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
      "talent_name": "Call of Fire",
      "spell_id": 378255,
      "node_id": 80992,
      "entry_id": 101864,
      "definition_id": 106846,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80992,
        "node_name": "Call of Fire",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80989
        ],
        "next": [
          103640,
          80978
        ],
        "entry_id": 101864,
        "entry_max_ranks": 1,
        "definition_id": 106846,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Call of Fire",
        "spell_id": 378255,
        "visible_spell_id": null,
        "icon": "spell_fire_elemental_totem",
        "icon_candidates": [
          "spell_fire_elemental_totem"
        ]
      },
      "pve_tooltip": "Ascendance summons a Greater Fire Elemental to rain destruction on your enemies for 20 sec.\nWhile the Fire Elemental is active, Flame Shock deals damage 33% faster, and newly applied Flame Shocks last 100% longer.",
      "pvp_tooltip": "Ascendance summons a Greater Fire Elemental to rain destruction on your enemies for 20 sec.\nWhile the Fire Elemental is active, Flame Shock deals damage 33% faster, and newly applied Flame Shocks last 100% longer.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "NOT_VISIBLE_IN_TOOLTIP",
          "kind": "percent_value",
          "old": 25.0,
          "new": 13.0,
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
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 378255,
          "source_spell_id": 188592,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Tick Time (19)",
          "base_value": -25.0,
          "spell_pvp_multiplier": 0.52,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.52,
          "final_pvp_value": -13.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            378255,
            188592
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
      "talent_name": "Voltaic Blaze",
      "spell_id": 470057,
      "node_id": 81007,
      "entry_id": 101883,
      "definition_id": 106850,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81007,
        "node_name": "Voltaic Blaze",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81008,
          103641
        ],
        "next": [
          103632,
          103637
        ],
        "entry_id": 101883,
        "entry_max_ranks": 1,
        "definition_id": 106850,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Voltaic Blaze",
        "spell_id": 470057,
        "visible_spell_id": null,
        "icon": "inv_10_dungeonjewelry_primalist_trinket_1ragingelement_fire",
        "icon_candidates": [
          "inv_10_dungeonjewelry_primalist_trinket_1ragingelement_fire"
        ]
      },
      "pve_tooltip": "0.3% of base mana\n40 yd range\nInstant\n10 sec cooldown\nInstantly shocks the target and 5 enemies within 10 yds with blazing thunder, applying Flame Shock and dealing (400% of Spell Power) Nature damage. Always critically strikes.\nGenerates 1 stack of Maelstrom Weapon.\nGenerates 6 Maelstrom.",
      "pvp_tooltip": "0.3% of base mana\n40 yd range\nInstant\n10 sec cooldown\nInstantly shocks the target and 5 enemies within 10 yds with blazing thunder, applying Flame Shock and dealing (288% of Spell Power) Nature damage. Always critically strikes.\nGenerates 1 stack of Maelstrom Weapon.\nGenerates 6 Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 166,
          "end": 169,
          "old_token": "400",
          "new_token": "288",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "400",
          "new": "288"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-22",
          "hotfix_text": "Voltaic Blaze instant damage reduced by 25% in PvP combat.",
          "reason": "RELATIVE_HOTFIX_EVIDENCE",
          "evidence": {
            "source": "aura_rule",
            "factor": 0.75,
            "expected_factor": 0.75,
            "effect_index": 1,
            "source_spell_id": 1259101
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
          "simc_sp_coefficient": 4.0,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 470057,
          "source_spell_id": 1259101,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature (SP mod: 4)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.72,
          "final_pvp_multiplier": 0.72,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            470057,
            1259101
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1357043,
              "amount_kind": "direct",
              "value_pct": -25.0,
              "factor": 0.75,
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
      "talent_name": "Charged Conduit",
      "spell_id": 468625,
      "node_id": 80991,
      "entry_id": 101862,
      "definition_id": 106844,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80991,
        "node_name": "Charged Conduit",
        "node_type": "single",
        "pos_x": 10800,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81012
        ],
        "next": [],
        "entry_id": 101862,
        "entry_max_ranks": 1,
        "definition_id": 106844,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Charged Conduit",
        "spell_id": 468625,
        "visible_spell_id": null,
        "icon": "ability_thunderking_thunderstruck",
        "icon_candidates": [
          "ability_thunderking_thunderstruck"
        ]
      },
      "pve_tooltip": "Increases the duration of Lightning Rod by 4 sec and its damage bonus by 25%.",
      "pvp_tooltip": "Increases the duration of Lightning Rod by 4 sec and its damage bonus by 50%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 73,
          "end": 75,
          "old_token": "25",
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
          "old": "25",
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
          "talent_spell_id": 468625,
          "source_spell_id": 468625,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Apply Percent Modifier w/ Label (218): Spell Effect 2 (12)",
          "base_value": 25.0,
          "spell_pvp_multiplier": 2.0,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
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
      "talent_name": "First Ascendant",
      "spell_id": 462440,
      "node_id": 103640,
      "entry_id": 127921,
      "definition_id": 132730,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103640,
        "node_name": "First Ascendant / Preeminence",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80992
        ],
        "next": [],
        "entry_id": 127921,
        "entry_max_ranks": 1,
        "definition_id": 132730,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "First Ascendant",
        "spell_id": 462440,
        "visible_spell_id": null,
        "icon": "spell_shaman_astralshift",
        "icon_candidates": [
          "spell_shaman_astralshift"
        ]
      },
      "pve_tooltip": "The cooldown of Ascendance is reduced by 60 sec.",
      "pvp_tooltip": "The cooldown of Ascendance is reduced by 60 sec.",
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
      "talent_name": "Preeminence",
      "spell_id": 462443,
      "node_id": 103640,
      "entry_id": 128224,
      "definition_id": 133031,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103640,
        "node_name": "First Ascendant / Preeminence",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80992
        ],
        "next": [],
        "entry_id": 128224,
        "entry_max_ranks": 1,
        "definition_id": 133031,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Preeminence",
        "spell_id": 462443,
        "visible_spell_id": null,
        "icon": "spell_shaman_improvedreincarnation",
        "icon_candidates": [
          "spell_shaman_improvedreincarnation"
        ]
      },
      "pve_tooltip": "Your haste is increased by 20% during Ascendance and its duration is increased by 3 sec.",
      "pvp_tooltip": "Your haste is increased by 20% during Ascendance and its duration is increased by 3 sec.",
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
      "talent_name": "Primal Elementalist",
      "spell_id": 117013,
      "node_id": 80978,
      "entry_id": 101844,
      "definition_id": 106856,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 80978,
        "node_name": "Primal Elementalist",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          80992
        ],
        "next": [],
        "entry_id": 101844,
        "entry_max_ranks": 1,
        "definition_id": 106856,
        "entry_index": 300,
        "entry_type": "passive",
        "talent_name": "Primal Elementalist",
        "spell_id": 117013,
        "visible_spell_id": null,
        "icon": "shaman_talent_primalelementalist",
        "icon_candidates": [
          "shaman_talent_primalelementalist"
        ]
      },
      "pve_tooltip": "Your Earth, Fire, and Storm Elementals are drawn from primal elementals 80% more powerful than regular elementals, with additional abilities, and you gain direct control over your Primal Fire Elemental.",
      "pvp_tooltip": "Your Earth, Fire, and Storm Elementals are drawn from primal elementals 80% more powerful than regular elementals, with additional abilities, and you gain direct control over your Primal Fire Elemental.",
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
      "talent_name": "Crackling Fury",
      "spell_id": 1269215,
      "node_id": 103632,
      "entry_id": 127914,
      "definition_id": 132723,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103632,
        "node_name": "Crackling Fury",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 6600,
        "max_ranks": 2,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81007
        ],
        "next": [],
        "entry_id": 127914,
        "entry_max_ranks": 2,
        "definition_id": 132723,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Crackling Fury",
        "spell_id": 1269215,
        "visible_spell_id": null,
        "icon": "inv_10_dungeonjewelry_primalist_trinket_1ragingelement_air",
        "icon_candidates": [
          "inv_10_dungeonjewelry_primalist_trinket_1ragingelement_air"
        ]
      },
      "pve_tooltip": "Voltaic Blaze's cooldown is reduced by 6 sec and its instant damage is increased by 100%.",
      "pvp_tooltip": "Voltaic Blaze's cooldown is reduced by 6 sec and its instant damage is increased by 100%.",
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
          "pve_tooltip": "Voltaic Blaze's cooldown is reduced by 3 sec and its instant damage is increased by 50%.",
          "pvp_tooltip": "Voltaic Blaze's cooldown is reduced by 3 sec and its instant damage is increased by 50%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Voltaic Blaze's cooldown is reduced by 6 sec and its instant damage is increased by 100%.",
          "pvp_tooltip": "Voltaic Blaze's cooldown is reduced by 6 sec and its instant damage is increased by 100%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Purging Flames",
      "spell_id": 1259471,
      "node_id": 103637,
      "entry_id": 101884,
      "definition_id": 106851,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103637,
        "node_name": "Purging Flames",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81007
        ],
        "next": [],
        "entry_id": 101884,
        "entry_max_ranks": 1,
        "definition_id": 106851,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Purging Flames",
        "spell_id": 1259471,
        "visible_spell_id": null,
        "icon": "inv12_ability_shaman_purgingflames",
        "icon_candidates": [
          "inv12_ability_shaman_purgingflames"
        ]
      },
      "pve_tooltip": "Voltaic Blaze unleashes volcanic rage, causing your next Lava Burst to also fire at 5 additional targets with your Flame Shock at 80% effectiveness with reduced Maelstrom generation.\nLava Burst damage increased by 10%.",
      "pvp_tooltip": "Voltaic Blaze unleashes volcanic rage, causing your next Lava Burst to also fire at 5 additional targets with your Flame Shock at 25% effectiveness with reduced Maelstrom generation.\nLava Burst damage increased by 10%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 130,
          "end": 132,
          "old_token": "80",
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
          "old": "80",
          "new": "25"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-22",
          "hotfix_text": "Purging Flames now causes Lava Bursts to fire at 25% effectiveness in PvP combat (was 40%).",
          "reason": "ALREADY_CURRENT"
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
          "talent_spell_id": 1259471,
          "source_spell_id": 1259491,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 80.0,
          "spell_pvp_multiplier": 0.3125,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.3125,
          "final_pvp_value": 25.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1259471,
            1259491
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
      "talent_name": "Feedback Loop",
      "spell_id": 1270061,
      "node_id": 110402,
      "entry_id": 136974,
      "definition_id": 141737,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110402,
        "node_name": "Feedback Loop / Feedback Loop / Feedback Loop",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7350,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 136974,
        "entry_max_ranks": 1,
        "definition_id": 141737,
        "entry_index": 300,
        "entry_type": "tierrank",
        "talent_name": "Feedback Loop",
        "spell_id": 1270061,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_shaman_feedbackloop",
        "icon_candidates": [
          "inv12_apextalent_shaman_feedbackloop"
        ]
      },
      "pve_tooltip": "Damage of your spells and abilities increased by 10%. Elemental Overload damage increased by 10%.",
      "pvp_tooltip": "Damage of your spells and abilities increased by 10%. Elemental Overload damage increased by 10%.",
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
      "talent_name": "Feedback Loop",
      "spell_id": 1270062,
      "node_id": 110402,
      "entry_id": 136973,
      "definition_id": 141736,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110402,
        "node_name": "Feedback Loop / Feedback Loop / Feedback Loop",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7350,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 136973,
        "entry_max_ranks": 2,
        "definition_id": 141736,
        "entry_index": 400,
        "entry_type": "tierrank",
        "talent_name": "Feedback Loop",
        "spell_id": 1270062,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_shaman_feedbackloop",
        "icon_candidates": [
          "inv12_apextalent_shaman_feedbackloop"
        ]
      },
      "pve_tooltip": "Spell critical strike chance increased by 10%. Elemental Fury increases spell critical strike damage by an additional 30%.",
      "pvp_tooltip": "Spell critical strike chance increased by 10%. Elemental Fury increases spell critical strike damage by an additional 30%.",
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
          "pve_tooltip": "Spell critical strike chance increased by 5%. Elemental Fury increases spell critical strike damage by an additional 15%.",
          "pvp_tooltip": "Spell critical strike chance increased by 5%. Elemental Fury increases spell critical strike damage by an additional 15%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Spell critical strike chance increased by 10%. Elemental Fury increases spell critical strike damage by an additional 30%.",
          "pvp_tooltip": "Spell critical strike chance increased by 10%. Elemental Fury increases spell critical strike damage by an additional 30%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Feedback Loop",
      "spell_id": 1270064,
      "node_id": 110402,
      "entry_id": 136972,
      "definition_id": 141735,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110402,
        "node_name": "Feedback Loop / Feedback Loop / Feedback Loop",
        "node_type": "tiered",
        "pos_x": 12600,
        "pos_y": 7350,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 136972,
        "entry_max_ranks": 1,
        "definition_id": 141735,
        "entry_index": 500,
        "entry_type": "tierrank",
        "talent_name": "Feedback Loop",
        "spell_id": 1270064,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_shaman_feedbackloop",
        "icon_candidates": [
          "inv12_apextalent_shaman_feedbackloop"
        ]
      },
      "pve_tooltip": "Elemental Overloads have a 25% chance to cause an additional Elemental Overload. This effect cannot chain.",
      "pvp_tooltip": "Elemental Overloads have a 25% chance to cause an additional Elemental Overload. This effect cannot chain.",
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
      "talent_name": "Call of the Ancestors",
      "spell_id": 443450,
      "node_id": 94888,
      "entry_id": 117485,
      "definition_id": 122497,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94888,
        "node_name": "Call of the Ancestors",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 1200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          94862,
          94869,
          94884,
          109732
        ],
        "entry_id": 117485,
        "entry_max_ranks": 1,
        "definition_id": 122497,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Call of the Ancestors",
        "spell_id": 443450,
        "visible_spell_id": null,
        "icon": "ability_racial_ancestralcall",
        "icon_candidates": [
          "ability_racial_ancestralcall"
        ]
      },
      "pve_tooltip": "Stormkeeper calls an Ancestor to your side for 8 sec.\nWhenever you cast a healing or damaging spell, the Ancestor will cast a similar spell.",
      "pvp_tooltip": "Stormkeeper calls an Ancestor to your side for 8 sec.\nWhenever you cast a healing or damaging spell, the Ancestor will cast a similar spell.",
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
      "talent_name": "Latent Wisdom",
      "spell_id": 443449,
      "node_id": 94862,
      "entry_id": 117459,
      "definition_id": 122471,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94862,
        "node_name": "Latent Wisdom / Ancient Fellowship",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          94887
        ],
        "entry_id": 117459,
        "entry_max_ranks": 1,
        "definition_id": 122471,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Latent Wisdom",
        "spell_id": 443449,
        "visible_spell_id": null,
        "icon": "spell_holy_spiritualguidence",
        "icon_candidates": [
          "spell_holy_spiritualguidence"
        ]
      },
      "pve_tooltip": "Your Ancestors' spells are 25% more powerful.",
      "pvp_tooltip": "Your Ancestors' spells are 25% more powerful.",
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
      "talent_name": "Ancient Fellowship",
      "spell_id": 443423,
      "node_id": 94862,
      "entry_id": 123632,
      "definition_id": 128470,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94862,
        "node_name": "Latent Wisdom / Ancient Fellowship",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          94887
        ],
        "entry_id": 123632,
        "entry_max_ranks": 1,
        "definition_id": 128470,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Ancient Fellowship",
        "spell_id": 443423,
        "visible_spell_id": null,
        "icon": "spell_shaman_astralshift",
        "icon_candidates": [
          "spell_shaman_astralshift"
        ]
      },
      "pve_tooltip": "Ancestors have a 20% chance to call another Ancestor for 8 sec when they depart.",
      "pvp_tooltip": "Ancestors have a 20% chance to call another Ancestor for 8 sec when they depart.",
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
      "talent_name": "Heed My Call",
      "spell_id": 443444,
      "node_id": 94884,
      "entry_id": 117481,
      "definition_id": 122493,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94884,
        "node_name": "Heed My Call / Routine Communication",
        "node_type": "choice",
        "pos_x": 8100,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          94860
        ],
        "entry_id": 117481,
        "entry_max_ranks": 1,
        "definition_id": 122493,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Heed My Call",
        "spell_id": 443444,
        "visible_spell_id": null,
        "icon": "spell_unused2",
        "icon_candidates": [
          "spell_unused2"
        ]
      },
      "pve_tooltip": "Ancestors last an additional 4 sec.",
      "pvp_tooltip": "Ancestors last an additional 4 sec.",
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
      "talent_name": "Routine Communication",
      "spell_id": 443445,
      "node_id": 94884,
      "entry_id": 123630,
      "definition_id": 128468,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94884,
        "node_name": "Heed My Call / Routine Communication",
        "node_type": "choice",
        "pos_x": 8100,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          94860
        ],
        "entry_id": 123630,
        "entry_max_ranks": 1,
        "definition_id": 128468,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Routine Communication",
        "spell_id": 443445,
        "visible_spell_id": null,
        "icon": "spell_nature_undyingstrength",
        "icon_candidates": [
          "spell_nature_undyingstrength"
        ]
      },
      "pve_tooltip": "Lightning Bolt, Lava Burst, Flame Shock, Voltaic Blaze, and Chain Lightning have a 8% chance to call an Ancestor to your side for 8 sec.",
      "pvp_tooltip": "Lightning Bolt, Lava Burst, Flame Shock, Voltaic Blaze, and Chain Lightning have a 8% chance to call an Ancestor to your side for 8 sec.",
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
      "talent_name": "Elemental Reverb",
      "spell_id": 443418,
      "node_id": 94869,
      "entry_id": 117466,
      "definition_id": 122478,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94869,
        "node_name": "Elemental Reverb",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          94861
        ],
        "entry_id": 117466,
        "entry_max_ranks": 1,
        "definition_id": 122478,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Elemental Reverb",
        "spell_id": 443418,
        "visible_spell_id": null,
        "icon": "ability_shaman_echooftheelements",
        "icon_candidates": [
          "ability_shaman_echooftheelements"
        ]
      },
      "pve_tooltip": "Lava Burst gains an additional charge and deals 10% increased damage.",
      "pvp_tooltip": "Lava Burst gains an additional charge and deals 10% increased damage.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            3
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "percent_value",
          "old": 20.0,
          "new": 25.0,
          "full_tooltip_match_count": 1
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
          "talent_spell_id": 443418,
          "source_spell_id": 443418,
          "effect_index": 3,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Periodic Amount (22)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
          "final_pvp_value": 25.0,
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
          "talent_spell_id": 443418,
          "source_spell_id": 443418,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
          "final_pvp_value": 25.0,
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
      "talent_name": "Ancestral Influence",
      "spell_id": 1270446,
      "node_id": 109732,
      "entry_id": 135990,
      "definition_id": 140745,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 109732,
        "node_name": "Ancestral Influence",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 1800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94888
        ],
        "next": [
          109731
        ],
        "entry_id": 135990,
        "entry_max_ranks": 1,
        "definition_id": 140745,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Ancestral Influence",
        "spell_id": 1270446,
        "visible_spell_id": null,
        "icon": "shaman_pvp_leaderclan",
        "icon_candidates": [
          "shaman_pvp_leaderclan"
        ]
      },
      "pve_tooltip": "Your Intellect is increased by 1.0% for each Ancestor active.",
      "pvp_tooltip": "Your Intellect is increased by 1.0% for each Ancestor active.",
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
      "talent_name": "Offering from Beyond",
      "spell_id": 443451,
      "node_id": 94887,
      "entry_id": 117484,
      "definition_id": 122496,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94887,
        "node_name": "Offering from Beyond",
        "node_type": "single",
        "pos_x": 7500,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94862
        ],
        "next": [
          94858
        ],
        "entry_id": 117484,
        "entry_max_ranks": 1,
        "definition_id": 122496,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Offering from Beyond",
        "spell_id": 443451,
        "visible_spell_id": null,
        "icon": "spell_shaman_blessingoftheeternals",
        "icon_candidates": [
          "spell_shaman_blessingoftheeternals"
        ]
      },
      "pve_tooltip": "When an Ancestor is called, they reduce the cooldown of Stormkeeper by 3 sec.",
      "pvp_tooltip": "When an Ancestor is called, they reduce the cooldown of Stormkeeper by 3 sec.",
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
      "talent_name": "Primordial Capacity",
      "spell_id": 443448,
      "node_id": 94860,
      "entry_id": 117457,
      "definition_id": 122469,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94860,
        "node_name": "Primordial Capacity",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94884
        ],
        "next": [
          94883
        ],
        "entry_id": 117457,
        "entry_max_ranks": 1,
        "definition_id": 122469,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Primordial Capacity",
        "spell_id": 443448,
        "visible_spell_id": null,
        "icon": "ability_monk_chiswirl",
        "icon_candidates": [
          "ability_monk_chiswirl"
        ]
      },
      "pve_tooltip": "Increases your maximum Maelstrom by 25.",
      "pvp_tooltip": "Increases your maximum Maelstrom by 25.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "percent_value",
          "old": 10.0,
          "new": 5.0,
          "full_tooltip_match_count": 1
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
          "talent_spell_id": 443448,
          "source_spell_id": 443448,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Modify Max Resource% (419)",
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
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Spiritwalker's Momentum",
      "spell_id": 443425,
      "node_id": 94861,
      "entry_id": 117458,
      "definition_id": 122470,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94861,
        "node_name": "Spiritwalker's Momentum",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94869
        ],
        "next": [
          94875
        ],
        "entry_id": 117458,
        "entry_max_ranks": 1,
        "definition_id": 122470,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Spiritwalker's Momentum",
        "spell_id": 443425,
        "visible_spell_id": null,
        "icon": "spell_shaman_spiritwalkersgrace",
        "icon_candidates": [
          "spell_shaman_spiritwalkersgrace"
        ]
      },
      "pve_tooltip": "Using spells with a cast time increases the duration of Spiritwalker's Grace and Spiritwalker's Aegis by 1 sec, up to a maximum of 4 sec.",
      "pvp_tooltip": "Using spells with a cast time increases the duration of Spiritwalker's Grace and Spiritwalker's Aegis by 1 sec, up to a maximum of 4 sec.",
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
      "talent_name": "Windspeaker",
      "spell_id": 1270447,
      "node_id": 109731,
      "entry_id": 135989,
      "definition_id": 140744,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 109731,
        "node_name": "Windspeaker",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 2400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109732
        ],
        "next": [
          109730
        ],
        "entry_id": 135989,
        "entry_max_ranks": 1,
        "definition_id": 140744,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Windspeaker",
        "spell_id": 1270447,
        "visible_spell_id": null,
        "icon": "achievement_raidprimalist_windelemental",
        "icon_candidates": [
          "achievement_raidprimalist_windelemental"
        ]
      },
      "pve_tooltip": "The cast times of Healing Surge, Chain Heal and Lava Burst are reduced by 10%.",
      "pvp_tooltip": "The cast times of Healing Surge, Chain Heal and Lava Burst are reduced by 10%.",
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
      "talent_name": "Natural Harmony",
      "spell_id": 443442,
      "node_id": 94858,
      "entry_id": 117455,
      "definition_id": 122467,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94858,
        "node_name": "Natural Harmony / Earthen Communion",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94887
        ],
        "next": [
          94894
        ],
        "entry_id": 117455,
        "entry_max_ranks": 1,
        "definition_id": 122467,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Natural Harmony",
        "spell_id": 443442,
        "visible_spell_id": null,
        "icon": "spell_nature_natureguardian",
        "icon_candidates": [
          "spell_nature_natureguardian"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Nature's Guardian by 15 sec and causes it to heal for an additional 10% of your maximum health.",
      "pvp_tooltip": "Reduces the cooldown of Nature's Guardian by 10 sec and causes it to heal for an additional 10% of your maximum health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 45,
          "end": 47,
          "old_token": "15",
          "new_token": "10",
          "kind": "duration_seconds",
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
          "kind": "duration_seconds",
          "old": "15",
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
          "talent_spell_id": 443442,
          "source_spell_id": 443442,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Apply Flat Modifier w/ Label (219): Spell Duration (1)",
          "base_value": -15000.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.6666666666666666,
          "final_pvp_multiplier": 0.6666666666666666,
          "final_pvp_value": -10000.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1353090,
              "amount_kind": "effect:1",
              "value_pct": 5000.0,
              "factor": 0.6666666666666666,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 5000.0,
              "projection_base_value": -15000.0,
              "target_label_id": 7165,
              "flat_unit": "milliseconds"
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
      "talent_name": "Earthen Communion",
      "spell_id": 443441,
      "node_id": 94858,
      "entry_id": 123631,
      "definition_id": 128469,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94858,
        "node_name": "Natural Harmony / Earthen Communion",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94887
        ],
        "next": [
          94894
        ],
        "entry_id": 123631,
        "entry_max_ranks": 1,
        "definition_id": 128469,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Earthen Communion",
        "spell_id": 443441,
        "visible_spell_id": null,
        "icon": "spell_nature_skinofearth",
        "icon_candidates": [
          "spell_nature_skinofearth"
        ]
      },
      "pve_tooltip": "Earth Shield has an additional 3 charges and heals you for 25% more.",
      "pvp_tooltip": "Earth Shield has an additional 3 charges and heals you for 25% more.",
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
      "talent_name": "Maelstrom Supremacy",
      "spell_id": 443447,
      "node_id": 94883,
      "entry_id": 117480,
      "definition_id": 122492,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94883,
        "node_name": "Maelstrom Supremacy",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94860
        ],
        "next": [
          94894
        ],
        "entry_id": 117480,
        "entry_max_ranks": 1,
        "definition_id": 122492,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Maelstrom Supremacy",
        "spell_id": 443447,
        "visible_spell_id": null,
        "icon": "spell_shadow_soulleech_2",
        "icon_candidates": [
          "spell_shadow_soulleech_2"
        ]
      },
      "pve_tooltip": "Increases the damage of Earth Shock, Elemental Blast, and Earthquake by 25%.\nIncreases the healing of Healing Surge and Chain Heal by 25%.",
      "pvp_tooltip": "Increases the damage of Earth Shock, Elemental Blast, and Earthquake by 20%.\nIncreases the healing of Healing Surge and Chain Heal by 20%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 72,
          "end": 74,
          "old_token": "25",
          "new_token": "20",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        },
        {
          "start": 134,
          "end": 136,
          "old_token": "25",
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
          "old": "25",
          "new": "20"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "25",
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
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 443447,
          "source_spell_id": 443447,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.8,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.8,
          "final_pvp_value": 20.0,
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
      "talent_name": "Final Calling",
      "spell_id": 443446,
      "node_id": 94875,
      "entry_id": 117472,
      "definition_id": 122484,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94875,
        "node_name": "Final Calling",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94861
        ],
        "next": [
          94894
        ],
        "entry_id": 117472,
        "entry_max_ranks": 1,
        "definition_id": 122484,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Final Calling",
        "spell_id": 443446,
        "visible_spell_id": null,
        "icon": "spell_shaman_ancestralawakening",
        "icon_candidates": [
          "spell_shaman_ancestralawakening"
        ]
      },
      "pve_tooltip": "When an Ancestor departs, they cast Elemental Blast at a nearby enemy.",
      "pvp_tooltip": "When an Ancestor departs, they cast Elemental Blast at a nearby enemy.",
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
      "talent_name": "Mystic Knowledge",
      "spell_id": 1270450,
      "node_id": 109730,
      "entry_id": 135988,
      "definition_id": 140743,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 109730,
        "node_name": "Mystic Knowledge",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 3000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109731
        ],
        "next": [
          94894
        ],
        "entry_id": 135988,
        "entry_max_ranks": 1,
        "definition_id": 140743,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Mystic Knowledge",
        "spell_id": 1270450,
        "visible_spell_id": null,
        "icon": "achievement_raidprimalist_council",
        "icon_candidates": [
          "achievement_raidprimalist_council"
        ]
      },
      "pve_tooltip": "Increases the chance for Lava Surge to occur by 20%.",
      "pvp_tooltip": "Increases the chance for Lava Surge to occur by 20%.",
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
      "talent_name": "Ancestral Swiftness",
      "spell_id": 448861,
      "node_id": 94894,
      "entry_id": 117491,
      "definition_id": 122503,
      "tree_type": "hero",
      "hero_tree": "Farseer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Farseer",
        "subtree_id": 56,
        "node_id": 94894,
        "node_name": "Ancestral Swiftness",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 3600,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94883,
          94858,
          94875,
          109730
        ],
        "next": [],
        "entry_id": 117491,
        "entry_max_ranks": 1,
        "definition_id": 122503,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Ancestral Swiftness",
        "spell_id": 448861,
        "visible_spell_id": 443454,
        "icon": "inv_ability_farseershaman_ancestralswiftness",
        "icon_candidates": [
          "inv_ability_farseershaman_ancestralswiftness"
        ]
      },
      "pve_tooltip": "Your next healing or damaging spell is instant, costs no mana, and deals 10% increased damage and healing.\nIf you know Nature's Swiftness, it is replaced by Ancestral Swiftness and causes Ancestral Swiftness to call an Ancestor to your side for 8 sec.",
      "pvp_tooltip": "Your next healing or damaging spell is instant, costs no mana, and deals 10% increased damage and healing.\nIf you know Nature's Swiftness, it is replaced by Ancestral Swiftness and causes Ancestral Swiftness to call an Ancestor to your side for 8 sec.",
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
      "talent_name": "Tempest",
      "spell_id": 454009,
      "node_id": 94892,
      "entry_id": 117489,
      "definition_id": 122501,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94892,
        "node_name": "Tempest",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          94886,
          94893,
          94863,
          109729
        ],
        "entry_id": 117489,
        "entry_max_ranks": 1,
        "definition_id": 122501,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Tempest",
        "spell_id": 454009,
        "visible_spell_id": null,
        "icon": "inv_ability_stormcallershaman_tempest",
        "icon_candidates": [
          "inv_ability_stormcallershaman_tempest"
        ]
      },
      "pve_tooltip": "Each Maelstrom spent has a 0.30% chance to upgrade your next Lightning Bolt to Tempest.\nTempest\n0.2% of base mana\n40 yd range\n2 sec cast\nCalls down a tremendous lightning strike that deals (388.125% of Spell Power) Nature damage to your target and [(388.125% of Spell Power) * 65 / 100] Nature damage to enemies within 8 yds of your target. Damage reduced beyond 5 targets.",
      "pvp_tooltip": "Each Maelstrom spent has a 0.30% chance to upgrade your next Lightning Bolt to Tempest.\nTempest\n0.2% of base mana\n40 yd range\n2 sec cast\nCalls down a tremendous lightning strike that deals (388.125% of Spell Power) Nature damage to your target and [(388.125% of Spell Power) * 65 / 100] Nature damage to enemies within 8 yds of your target. Damage reduced beyond 5 targets.",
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
      "talent_name": "Unlimited Power",
      "spell_id": 454391,
      "node_id": 94886,
      "entry_id": 117483,
      "definition_id": 122495,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94886,
        "node_name": "Unlimited Power",
        "node_type": "single",
        "pos_x": 7500,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94892
        ],
        "next": [
          94873
        ],
        "entry_id": 117483,
        "entry_max_ranks": 1,
        "definition_id": 122495,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Unlimited Power",
        "spell_id": 454391,
        "visible_spell_id": null,
        "icon": "spell_nature_purge",
        "icon_candidates": [
          "spell_nature_purge"
        ]
      },
      "pve_tooltip": "Spending Maelstrom grants you 1% haste for 15 sec.\nMultiple applications may overlap.",
      "pvp_tooltip": "Spending Maelstrom grants you 1% haste for 15 sec.\nMultiple applications may overlap.",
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
      "talent_name": "Stormcaller",
      "spell_id": 454021,
      "node_id": 94893,
      "entry_id": 117490,
      "definition_id": 122502,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94893,
        "node_name": "Stormcaller",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94892
        ],
        "next": [
          94885
        ],
        "entry_id": 117490,
        "entry_max_ranks": 1,
        "definition_id": 122502,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Stormcaller",
        "spell_id": 454021,
        "visible_spell_id": null,
        "icon": "ability_vehicle_electrocharge",
        "icon_candidates": [
          "ability_vehicle_electrocharge"
        ]
      },
      "pve_tooltip": "Increases the critical strike chance of your Nature damage spells by 5% and the critical strike damage of your Nature spells by 5%.",
      "pvp_tooltip": "Increases the critical strike chance of your Nature damage spells by 5% and the critical strike damage of your Nature spells by 10%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 128,
          "end": 129,
          "old_token": "5",
          "new_token": "10",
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
          "old": "5",
          "new": "10"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 5.0,
              "new": 10.0,
              "kind": "percent_value",
              "expression": "$s2",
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
          "talent_spell_id": 454021,
          "source_spell_id": 454021,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Critical Bonus Multiplier (15)",
          "base_value": 5.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1353105,
              "amount_kind": "effect:2",
              "value_pct": 5.0,
              "factor": 2.0,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 5.0,
              "projection_base_value": 5.0,
              "target_label_id": 5149,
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
      "talent_name": "Lightning Conduit",
      "spell_id": 467778,
      "node_id": 94863,
      "entry_id": 117460,
      "definition_id": 122472,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94863,
        "node_name": "Lightning Conduit / Electroshock",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94892
        ],
        "next": [
          94889
        ],
        "entry_id": 117460,
        "entry_max_ranks": 1,
        "definition_id": 122472,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lightning Conduit",
        "spell_id": 467778,
        "visible_spell_id": null,
        "icon": "spell_shaman_staticshock",
        "icon_candidates": [
          "spell_shaman_staticshock"
        ]
      },
      "pve_tooltip": "You have a chance to get struck by lightning, increasing your movement speed by 50% for 5 sec. The effectiveness is increased to 100% in outdoor areas.\nYou call down a Thunderstorm when you Reincarnate.",
      "pvp_tooltip": "You have a chance to get struck by lightning, increasing your movement speed by 50% for 5 sec. The effectiveness is increased to 100% in outdoor areas.\nYou call down a Thunderstorm when you Reincarnate.",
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
      "talent_name": "Electroshock",
      "spell_id": 454022,
      "node_id": 94863,
      "entry_id": 128226,
      "definition_id": 133033,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94863,
        "node_name": "Lightning Conduit / Electroshock",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94892
        ],
        "next": [
          94889
        ],
        "entry_id": 128226,
        "entry_max_ranks": 1,
        "definition_id": 133033,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Electroshock",
        "spell_id": 454022,
        "visible_spell_id": null,
        "icon": "ability_thunderking_overcharge",
        "icon_candidates": [
          "ability_thunderking_overcharge"
        ]
      },
      "pve_tooltip": "Tempest increases your movement speed by 20% for 5 sec.",
      "pvp_tooltip": "Tempest increases your movement speed by 20% for 5 sec.",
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
      "talent_name": "Stormwell",
      "spell_id": 1264762,
      "node_id": 109729,
      "entry_id": 135987,
      "definition_id": 140742,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 109729,
        "node_name": "Stormwell",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94892
        ],
        "next": [
          109728
        ],
        "entry_id": 135987,
        "entry_max_ranks": 1,
        "definition_id": 140742,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Stormwell",
        "spell_id": 1264762,
        "visible_spell_id": null,
        "icon": "inv_112_raidtrinkets_etherealenergystoragesphere_purple",
        "icon_candidates": [
          "inv_112_raidtrinkets_etherealenergystoragesphere_purple"
        ]
      },
      "pve_tooltip": "Storm Elemental lasts 2 sec longer, and Stormkeeper generates 10 Maelstrom.",
      "pvp_tooltip": "Storm Elemental lasts 2 sec longer, and Stormkeeper generates 10 Maelstrom.",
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
      "talent_name": "Storm Swell",
      "spell_id": 455088,
      "node_id": 94873,
      "entry_id": 117470,
      "definition_id": 122482,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94873,
        "node_name": "Storm Swell / Supercharge",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94886
        ],
        "next": [
          94870
        ],
        "entry_id": 117470,
        "entry_max_ranks": 1,
        "definition_id": 122482,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Storm Swell",
        "spell_id": 455088,
        "visible_spell_id": null,
        "icon": "spell_nature_unrelentingstorm",
        "icon_candidates": [
          "spell_nature_unrelentingstorm"
        ]
      },
      "pve_tooltip": "Tempest grants (5 * $mas)% Mastery for 6 sec.",
      "pvp_tooltip": "Tempest grants (5 * $mas)% Mastery for 6 sec.",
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
      "talent_name": "Supercharge",
      "spell_id": 455110,
      "node_id": 94873,
      "entry_id": 128225,
      "definition_id": 133032,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94873,
        "node_name": "Storm Swell / Supercharge",
        "node_type": "choice",
        "pos_x": 7500,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94886
        ],
        "next": [
          94870
        ],
        "entry_id": 128225,
        "entry_max_ranks": 1,
        "definition_id": 133032,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Supercharge",
        "spell_id": 455110,
        "visible_spell_id": null,
        "icon": "inv_misc_stormlordsfavor",
        "icon_candidates": [
          "inv_misc_stormlordsfavor"
        ]
      },
      "pve_tooltip": "Lightning Bolt, Tempest, and Chain Lightning Elemental Overloads deal 10% additional damage.",
      "pvp_tooltip": "Lightning Bolt, Tempest, and Chain Lightning Elemental Overloads deal 10% additional damage.",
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
      "talent_name": "Arc Discharge",
      "spell_id": 455096,
      "node_id": 94885,
      "entry_id": 117482,
      "definition_id": 122494,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94885,
        "node_name": "Arc Discharge",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94893
        ],
        "next": [
          94868
        ],
        "entry_id": 117482,
        "entry_max_ranks": 1,
        "definition_id": 122494,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Arc Discharge",
        "spell_id": 455096,
        "visible_spell_id": null,
        "icon": "ability_thunderking_balllightning",
        "icon_candidates": [
          "ability_thunderking_balllightning"
        ]
      },
      "pve_tooltip": "Casting Tempest grants a charge of Stormkeeper.",
      "pvp_tooltip": "Casting Tempest grants a charge of Stormkeeper.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            2
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "percent_value",
          "old": 40.0,
          "new": 20.0,
          "full_tooltip_match_count": 1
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
          "talent_spell_id": 455096,
          "source_spell_id": 455097,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0) | Attributes: Suppress Points Stacking (6)",
          "base_value": 40.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 20.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            455096,
            455097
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
      "talent_name": "Rolling Thunder",
      "spell_id": 454026,
      "node_id": 94889,
      "entry_id": 117486,
      "definition_id": 122498,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94889,
        "node_name": "Rolling Thunder",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94863
        ],
        "next": [
          94880
        ],
        "entry_id": 117486,
        "entry_max_ranks": 1,
        "definition_id": 122498,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Rolling Thunder",
        "spell_id": 454026,
        "visible_spell_id": null,
        "icon": "spell_lightning_lightningbolt01",
        "icon_candidates": [
          "spell_lightning_lightningbolt01"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Stormkeeper by 15 sec.",
      "pvp_tooltip": "Reduces the cooldown of Stormkeeper by 15 sec.",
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
      "talent_name": "Natural Gift",
      "spell_id": 1264691,
      "node_id": 109728,
      "entry_id": 135986,
      "definition_id": 140741,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 109728,
        "node_name": "Natural Gift",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109729
        ],
        "next": [
          109727
        ],
        "entry_id": 135986,
        "entry_max_ranks": 1,
        "definition_id": 140741,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Natural Gift",
        "spell_id": 1264691,
        "visible_spell_id": null,
        "icon": "spell_shaman_maelstromweapon",
        "icon_candidates": [
          "spell_shaman_maelstromweapon"
        ]
      },
      "pve_tooltip": "Nature damage is increased by 2%",
      "pvp_tooltip": "Nature damage is increased by 4%",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 30,
          "end": 31,
          "old_token": "2",
          "new_token": "4",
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
          "old": "2",
          "new": "4"
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 2.0,
              "new": 4.0,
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
          "talent_spell_id": 1264691,
          "source_spell_id": 1264691,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 2.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 4.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1353103,
              "amount_kind": "effect:1",
              "value_pct": 2.0,
              "factor": 2.0,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 2.0,
              "projection_base_value": 2.0,
              "target_label_id": 6720,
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
      "talent_name": "Voltaic Surge",
      "spell_id": 454919,
      "node_id": 94870,
      "entry_id": 117467,
      "definition_id": 122479,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94870,
        "node_name": "Voltaic Surge",
        "node_type": "single",
        "pos_x": 7500,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94873
        ],
        "next": [
          94867
        ],
        "entry_id": 117467,
        "entry_max_ranks": 1,
        "definition_id": 122479,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Voltaic Surge",
        "spell_id": 454919,
        "visible_spell_id": null,
        "icon": "spell_nature_callstorm",
        "icon_candidates": [
          "spell_nature_callstorm"
        ]
      },
      "pve_tooltip": "Earthquake and Chain Lightning damage increased by 5%.",
      "pvp_tooltip": "Earthquake and Chain Lightning damage increased by 5%.",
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
      "talent_name": "Conductive Energy",
      "spell_id": 455123,
      "node_id": 94868,
      "entry_id": 117465,
      "definition_id": 122477,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94868,
        "node_name": "Conductive Energy",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94885
        ],
        "next": [
          94867
        ],
        "entry_id": 117465,
        "entry_max_ranks": 1,
        "definition_id": 122477,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Conductive Energy",
        "spell_id": 455123,
        "visible_spell_id": null,
        "icon": "inv_rod_enchantedcobalt",
        "icon_candidates": [
          "inv_rod_enchantedcobalt"
        ]
      },
      "pve_tooltip": "Lightning Rod targets now also take 10% of the damage that Tempest deals, and Tempest also applies Lightning Rod effect.",
      "pvp_tooltip": "Lightning Rod targets now also take 10% of the damage that Tempest deals, and Tempest also applies Lightning Rod effect.",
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
      "talent_name": "Nature's Protection",
      "spell_id": 454027,
      "node_id": 94880,
      "entry_id": 117477,
      "definition_id": 122489,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94880,
        "node_name": "Nature's Protection / Surging Currents",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94889
        ],
        "next": [
          94867
        ],
        "entry_id": 117477,
        "entry_max_ranks": 1,
        "definition_id": 122489,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Nature's Protection",
        "spell_id": 454027,
        "visible_spell_id": null,
        "icon": "spell_nature_lightningshield",
        "icon_candidates": [
          "spell_nature_lightningshield"
        ]
      },
      "pve_tooltip": "Lightning Shield reduces the damage you take by 3%.",
      "pvp_tooltip": "Lightning Shield reduces the damage you take by 3%.",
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
      "talent_name": "Surging Currents",
      "spell_id": 454372,
      "node_id": 94880,
      "entry_id": 125617,
      "definition_id": 130449,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94880,
        "node_name": "Nature's Protection / Surging Currents",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94889
        ],
        "next": [
          94867
        ],
        "entry_id": 125617,
        "entry_max_ranks": 1,
        "definition_id": 130449,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Surging Currents",
        "spell_id": 454372,
        "visible_spell_id": null,
        "icon": "ability_thunderking_thunderstruck",
        "icon_candidates": [
          "ability_thunderking_thunderstruck"
        ]
      },
      "pve_tooltip": "Casting Tempest grants Surging Currents, increasing the effectiveness of your next Chain Heal or Healing Surge by 16%, up to 80%.\n(900ms cooldown)",
      "pvp_tooltip": "Casting Tempest grants Surging Currents, increasing the effectiveness of your next Chain Heal or Healing Surge by 16%, up to 80%.\n(900ms cooldown)",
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
      "talent_name": "Descending Skies",
      "spell_id": 1264688,
      "node_id": 109727,
      "entry_id": 135985,
      "definition_id": 140740,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 109727,
        "node_name": "Descending Skies",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109728
        ],
        "next": [
          94867
        ],
        "entry_id": 135985,
        "entry_max_ranks": 1,
        "definition_id": 140740,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Descending Skies",
        "spell_id": 1264688,
        "visible_spell_id": null,
        "icon": "spell_nature_wispheal",
        "icon_candidates": [
          "spell_nature_wispheal"
        ]
      },
      "pve_tooltip": "Casting Ascendance upgrades your next Lightning Bolt to Tempest.\n(100ms cooldown)",
      "pvp_tooltip": "Casting Ascendance upgrades your next Lightning Bolt to Tempest.\n(100ms cooldown)",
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
      "talent_name": "Awakening Storms",
      "spell_id": 455129,
      "node_id": 94867,
      "entry_id": 117464,
      "definition_id": 122476,
      "tree_type": "hero",
      "hero_tree": "Stormbringer",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-05T05:44:30.248Z",
        "content_hash": "2cb3d3cec1192e9af7d1f6730dac06c7",
        "class_name": "Shaman",
        "class_id": 7,
        "spec_name": "Elemental",
        "spec_id": 262,
        "trait_tree_id": 786,
        "tree_type": "hero",
        "hero_tree": "Stormbringer",
        "subtree_id": 55,
        "node_id": 94867,
        "node_name": "Awakening Storms",
        "node_type": "single",
        "pos_x": 8400,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          94868,
          94870,
          94880,
          109727
        ],
        "next": [],
        "entry_id": 117464,
        "entry_max_ranks": 1,
        "definition_id": 122476,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Awakening Storms",
        "spell_id": 455129,
        "visible_spell_id": null,
        "icon": "spell_nature_stormreach",
        "icon_candidates": [
          "spell_nature_stormreach"
        ]
      },
      "pve_tooltip": "Approximately 1.1 procs per minute\nEach Maelstrom spent has an additional 0.30% chance to upgrade your next Lightning Bolt to Tempest.",
      "pvp_tooltip": "Approximately 1.1 procs per minute\nEach Maelstrom spent has an additional 0.30% chance to upgrade your next Lightning Bolt to Tempest.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [],
      "has_pvp_mechanics": false,
      "mechanics": [],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    }
  ],
  "abilities": [
    {
      "talent_name": "Earthbind Totem",
      "spell_id": 2484,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 2484,
        "talent_name": "Earthbind Totem",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_nature_strengthofearthtotem02",
        "icon_candidates": [
          "spell_nature_strengthofearthtotem02"
        ]
      },
      "pve_tooltip": "0.5% of base mana\n40 yd range\nInstant\n30 sec cooldown\nSummons a totem at the target location for 20 sec that slows the movement speed of enemies within 10 yards by 50%.",
      "pvp_tooltip": "0.5% of base mana\n40 yd range\nInstant\n30 sec cooldown\nSummons a totem at the target location for 20 sec that slows the movement speed of enemies within 10 yards by 30%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 164,
          "end": 166,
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
          "talent_spell_id": 2484,
          "source_spell_id": 3600,
          "effect_index": 1,
          "effect_text": "Apply Aura: Decrease Run Speed %",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6,
          "final_pvp_value": -30.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            2484,
            3600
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
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Thunderstorm",
      "spell_id": 51490,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 51490,
        "talent_name": "Thunderstorm",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_shaman_thunderstorm",
        "icon_candidates": [
          "spell_shaman_thunderstorm"
        ]
      },
      "pve_tooltip": "Instant\n30 sec cooldown\nCalls down a bolt of lightning, dealing (15.1503% of Spell Power) Nature damage to all enemies within 10 yards, reducing their movement speed by 40% for 5 sec, and knocking them [Thundershock: upward / away from the Shaman]. Usable while stunned.",
      "pvp_tooltip": "Instant\n30 sec cooldown\nCalls down a bolt of lightning, dealing (14.5443% of Spell Power) Nature damage to all enemies within 10 yards, reducing their movement speed by 30% for 5 sec, and knocking them [Thundershock: upward / away from the Shaman]. Usable while stunned.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 65,
          "end": 72,
          "old_token": "15.1503",
          "new_token": "14.5443",
          "kind": "spell_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 169,
          "end": 171,
          "old_token": "40",
          "new_token": "30",
          "kind": "percent_value",
          "effect_indexes": [
            3
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "spell_power_coefficient",
          "old": "15.1503",
          "new": "14.5443"
        },
        {
          "effect_indexes": [
            3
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
          "coefficient_based": true,
          "simc_sp_coefficient": 0.151503,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 51490,
          "source_spell_id": 51490,
          "effect_index": 1,
          "effect_text": "School Damage (Nature) (SP mod: 0.151503)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
        },
        {
          "display_formulas": [
            {
              "old": 40.0,
              "new": 30.0,
              "kind": "percent_value",
              "expression": "$s3",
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
          "talent_spell_id": 51490,
          "source_spell_id": 51490,
          "effect_index": 3,
          "effect_text": "Apply Aura: Decrease Run Speed %",
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.75,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": -30.0,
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
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Mastery: Elemental Overload",
      "spell_id": 168534,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 168534,
        "talent_name": "Mastery: Elemental Overload",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": true,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_nature_lightningoverload",
        "icon_candidates": [
          "spell_nature_lightningoverload"
        ]
      },
      "pve_tooltip": "All Elemental damage increased by 5.0%.\nYour Lightning Bolt, [Tempest: Tempest] Lava Burst, and Chain Lightning casts have a 15.0% chance to trigger a second cast on the same target, dealing 25% of normal damage and generating less Maelstrom.",
      "pvp_tooltip": "All Elemental damage increased by 5.0%.\nYour Lightning Bolt, [Tempest: Tempest] Lava Burst, and Chain Lightning casts have a 15.0% chance to trigger a second cast on the same target, dealing 10% of normal damage and generating less Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 191,
          "end": 193,
          "old_token": "25",
          "new_token": "10",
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
          "old": "25",
          "new": "10"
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
              "expression": "$s2",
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
          "talent_spell_id": 168534,
          "source_spell_id": 168534,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.4,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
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
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 168534,
          "source_spell_id": 168534,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Periodic Amount (22)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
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
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 168534,
          "source_spell_id": 168534,
          "effect_index": 5,
          "effect_text": "Apply Aura (6) | Modify Pet Damage Done% (429)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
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
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 168534,
          "source_spell_id": 168534,
          "effect_index": 6,
          "effect_text": "Apply Aura (6) | Modify Guardian Damage Done% (531)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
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
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 168534,
          "source_spell_id": 168534,
          "effect_index": 3,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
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
      "talent_name": "Lightning Bolt",
      "spell_id": 188196,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 188196,
        "talent_name": "Lightning Bolt",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_nature_lightning",
        "icon_candidates": [
          "spell_nature_lightning"
        ]
      },
      "pve_tooltip": "0.2% of base mana\n40 yd range\n2.5 sec cast\nHurls a bolt of lightning at the target, dealing (170% of Spell Power) Nature damage.",
      "pvp_tooltip": "0.2% of base mana\n40 yd range\n2.5 sec cast\nHurls a bolt of lightning at the target, dealing (434.52% of Spell Power) Nature damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 93,
          "end": 96,
          "old_token": "170",
          "new_token": "434.52",
          "kind": "official_hotfix_relative",
          "effect_indexes": [
            1
          ],
          "source": "blizzard_hotfix",
          "official_hotfix_factor": 1.25
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "spell_power_coefficient",
          "old": "170",
          "new": "347.616"
        },
        {
          "status": "OFFICIAL_HOTFIX_APPLIED",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-22",
          "hotfix_text": "Lightning Bolt damage increased by 25% in PvP combat.",
          "reason": "RELATIVE_HOTFIX_OVERLAY",
          "evidence": {
            "source": "blizzard_official_overlay",
            "factor": 1.25,
            "effect_index": 1,
            "source_spell_id": 188196,
            "old_rendered_token": "347.616",
            "new_rendered_token": "434.52",
            "old_final_pvp_multiplier": 2.0448,
            "new_final_pvp_multiplier": 2.556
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
          "simc_sp_coefficient": 1.7,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 188196,
          "source_spell_id": 188196,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature (SP mod: 1.7)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 2.0448,
          "final_pvp_multiplier": 2.556,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266392,
              "amount_kind": "direct",
              "value_pct": 113.0,
              "factor": 2.13,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "simc",
            "drustvar",
            "simc_generated",
            "blizzard_hotfix"
          ],
          "source_notes": [],
          "confidence": "high",
          "official_hotfix_factor": 1.25,
          "official_hotfix_date": "2026-09-22",
          "official_hotfix_source_url": "https://news.blizzard.com/en-us/article/24296142",
          "official_hotfix_text": "Lightning Bolt damage increased by 25% in PvP combat."
        }
      ],
      "render_effect_count": 1,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Lightning Shield",
      "spell_id": 192106,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 192106,
        "talent_name": "Lightning Shield",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_nature_lightningshield",
        "icon_candidates": [
          "spell_nature_lightningshield"
        ]
      },
      "pve_tooltip": "0.3% of base mana\nInstant\nSurround yourself with a shield of lightning for 1 hour.\nMelee attackers have a 100% chance to suffer (21.75% of Spell Power) Nature damage and have a 0% chance to generate 5 Maelstrom.\nOnly one Elemental Shield can be active on the Shaman at a time.",
      "pvp_tooltip": "0.3% of base mana\nInstant\nSurround yourself with a shield of lightning for 1 hour.\nMelee attackers have a 100% chance to suffer (20.88% of Spell Power) Nature damage and have a 0% chance to generate 5 Maelstrom.\nOnly one Elemental Shield can be active on the Shaman at a time.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 129,
          "end": 134,
          "old_token": "21.75",
          "new_token": "20.88",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "21.75",
          "new": "20.88"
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
          "simc_sp_coefficient": 0.2175,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 192106,
          "source_spell_id": 192109,
          "effect_index": 1,
          "effect_text": "School Damage (2): nature | Attributes: Suppress Points Stacking (6) (SP mod: 0.2175)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            192106,
            192109
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
      "talent_name": "Flame Shock",
      "spell_id": 470411,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 470411,
        "talent_name": "Flame Shock",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 7,
        "spec_id": 262,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_fire_flameshock",
        "icon_candidates": [
          "spell_fire_flameshock"
        ]
      },
      "pve_tooltip": "0.3% of base mana\n40 yd range\nInstant\n6 sec cooldown\nSears the target with fire, causing (22.425% of Spell Power) Volcanic damage and then an additional (120.06% of Spell Power) Volcanic damage over 18 sec.\nFlame Shock can be applied to a maximum of 6 targets.\nIf Flame Shock is dispelled, a volcanic eruption wells up beneath the dispeller, exploding for (3175.2% of Spell Power) Volcanic damage and knocking them into the air\nGenerates 3 Maelstrom.",
      "pvp_tooltip": "0.3% of base mana\n40 yd range\nInstant\n6 sec cooldown\nSears the target with fire, causing (21.528% of Spell Power) Volcanic damage and then an additional (115.2576% of Spell Power) Volcanic damage over 18 sec.\nFlame Shock can be applied to a maximum of 6 targets.\nIf Flame Shock is dispelled, a volcanic eruption wells up beneath the dispeller, exploding for (3175.2% of Spell Power) Volcanic damage and knocking them into the air\nGenerates 3 Maelstrom.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 90,
          "end": 96,
          "old_token": "22.425",
          "new_token": "21.528",
          "kind": "spell_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 154,
          "end": 160,
          "old_token": "120.06",
          "new_token": "115.2576",
          "kind": "spell_power_coefficient",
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
          "kind": "spell_power_coefficient",
          "old": "22.425",
          "new": "21.528"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "spell_power_coefficient",
          "old": "120.06",
          "new": "115.2576"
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
          "simc_sp_coefficient": 0.22425,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 470411,
          "source_spell_id": 188389,
          "effect_index": 1,
          "effect_text": "School Damage (2): firestorm (SP mod: 0.22425)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            470411,
            188389
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1223929,
              "amount_kind": "direct",
              "value_pct": -4.0,
              "factor": 0.96,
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
          "simc_sp_coefficient": 0.1334,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 470411,
          "source_spell_id": 188389,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Periodic Damage (3): firestorm every 2 seconds (SP mod: 0.1334)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "periodic",
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            470411,
            188389
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1231772,
              "game_effect_id": 1266390,
              "amount_kind": "periodic",
              "value_pct": -4.0,
              "factor": 0.96,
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
    }
  ],
  "fetch_errors": [],
  "serialization": {
    "version": 2,
    "spec_id": 262,
    "node_order": [
      80938,
      80939,
      80941,
      80942,
      80943,
      80944,
      80945,
      80947,
      80948,
      80949,
      80950,
      80951,
      80953,
      80954,
      80958,
      80959,
      80960,
      80961,
      80962,
      80963,
      80964,
      80967,
      80968,
      80969,
      80973,
      80974,
      80975,
      80976,
      80978,
      80981,
      80983,
      80984,
      80985,
      80988,
      80989,
      80990,
      80991,
      80992,
      80993,
      80995,
      80996,
      80997,
      80998,
      80999,
      81000,
      81002,
      81003,
      81004,
      81005,
      81007,
      81008,
      81010,
      81012,
      81015,
      81016,
      81018,
      81021,
      81022,
      81024,
      81027,
      81031,
      81032,
      81033,
      81037,
      81038,
      81039,
      81040,
      81041,
      81042,
      81043,
      81044,
      81046,
      81047,
      81048,
      81049,
      81050,
      81051,
      81052,
      81055,
      81073,
      92219,
      92675,
      92677,
      94858,
      94859,
      94860,
      94861,
      94862,
      94863,
      94866,
      94867,
      94868,
      94869,
      94870,
      94871,
      94872,
      94873,
      94874,
      94875,
      94877,
      94879,
      94880,
      94881,
      94882,
      94883,
      94884,
      94885,
      94886,
      94887,
      94888,
      94889,
      94890,
      94891,
      94892,
      94893,
      94894,
      99845,
      99846,
      99847,
      103427,
      103428,
      103429,
      103430,
      103432,
      103433,
      103434,
      103436,
      103579,
      103581,
      103582,
      103583,
      103584,
      103585,
      103586,
      103587,
      103588,
      103590,
      103591,
      103593,
      103594,
      103596,
      103598,
      103599,
      103600,
      103601,
      103602,
      103605,
      103606,
      103607,
      103608,
      103610,
      103611,
      103612,
      103613,
      103614,
      103615,
      103616,
      103617,
      103618,
      103620,
      103622,
      103623,
      103624,
      103625,
      103626,
      103627,
      103628,
      103630,
      103631,
      103632,
      103633,
      103634,
      103635,
      103636,
      103637,
      103638,
      103639,
      103640,
      103641,
      103642,
      103871,
      103915,
      104124,
      109190,
      109191,
      109192,
      109193,
      109194,
      109301,
      109386,
      109387,
      109388,
      109389,
      109492,
      109493,
      109724,
      109725,
      109726,
      109727,
      109728,
      109729,
      109730,
      109731,
      109732,
      109909,
      110066,
      110083,
      110084,
      110085,
      110186,
      110401,
      110402,
      110403,
      113376
    ],
    "subtree_nodes": [
      {
        "id": 99845,
        "name": "Farseer / Stormbringer",
        "type": "subtree",
        "posX": 7200,
        "posY": 600,
        "entryNode": true,
        "next": [],
        "prev": [],
        "entries": [
          {
            "id": 123377,
            "type": "subtree",
            "name": "Farseer",
            "traitSubTreeId": 56,
            "traitTreeId": 786,
            "atlasMemberName": "talents-heroclass-shaman-farseer",
            "nodes": [
              94888,
              94862,
              94884,
              94869,
              109732,
              94887,
              94860,
              94861,
              109731,
              94858,
              94883,
              94875,
              109730,
              94894
            ]
          },
          {
            "id": 123376,
            "type": "subtree",
            "name": "Stormbringer",
            "traitSubTreeId": 55,
            "traitTreeId": 786,
            "atlasMemberName": "talents-heroclass-shaman-stormbringer",
            "nodes": [
              94892,
              94886,
              94893,
              94863,
              109729,
              94873,
              94885,
              94889,
              109728,
              94870,
              94868,
              94880,
              109727,
              94867
            ]
          }
        ]
      }
    ]
  },
  "source_warnings": [
    {
      "source": "wowhead",
      "spell_id": 108287,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=108287'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 114050,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=114050'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 117013,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=117013'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 117014,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=117014'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 170374,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=170374'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 188443,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=188443'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 191634,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=191634'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 191717,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=191717'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 191861,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=191861'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192058,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192058'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192063,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192063'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192077,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192077'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192088,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192088'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 196840,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=196840'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 198103,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=198103'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204268,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204268'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 210689,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=210689'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 260878,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=260878'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 265046,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=265046'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 273221,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=273221'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 318038,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=318038'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 333919,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=333919'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 355630,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=355630'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 377933,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=377933'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378075,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378075'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378077,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378077'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378081,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378081'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378193,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378193'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378211,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378211'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378255,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378255'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378266,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378266'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378773,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378773'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381647,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381647'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381650,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381650'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381655,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381655'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381689,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381689'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381707,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381707'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381708,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381708'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381726,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381726'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381782,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381782'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381784,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381784'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381867,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381867'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381930,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381930'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 381936,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=381936'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 382032,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=382032'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 382197,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=382197'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 382201,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=382201'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 382215,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=382215'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 382886,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=382886'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 383010,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=383010'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 383013,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=383013'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 392915,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=392915'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443418,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443418'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443423,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443423'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443425,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443425'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443441,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443441'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443442,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443442'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443444,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443444'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443445,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443445'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443446,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443446'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443447,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443447'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443448,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443448'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443449,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443449'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443450,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443450'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 443451,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=443451'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 448861,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=448861'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454009,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454009'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454021,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454021'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454022,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454022'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454026,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454026'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454027,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454027'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454372,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454372'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454391,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454391'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 454919,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=454919'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455088,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455088'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455096,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455096'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455110,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455110'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455123,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455123'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455129,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455129'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462368,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462368'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462440,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462440'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462443,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462443'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462454,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462454'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462620,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462620'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462695,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462695'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462757,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462757'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462762,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462762'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462764,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462764'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462791,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462791'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462796,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462796'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462817,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462817'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462840,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462840'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462862,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462862'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462866,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462866'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462867,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462867'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 467778,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=467778'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 468571,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=468571'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 468625,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=468625'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 468626,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=468626'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 470057,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=470057'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1217622,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1217622'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258843,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258843'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258889,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258889'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258895,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258895'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1258899,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1258899'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1259047,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1259047'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1259471,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1259471'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264688,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264688'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264691,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264691'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1264762,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1264762'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1269215,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1269215'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1269360,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1269360'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1269364,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1269364'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270061,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270061'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270062,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270062'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270064,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270064'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270350,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270350'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270375,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270375'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270446,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270446'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270447,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270447'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1270450,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1270450'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1273485,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1273485'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1279819,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1279819'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 116947,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=116947'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 123831,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=123831'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 137038,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=137038'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 168534,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=168534'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 170379,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=170379'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 187828,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=187828'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 188196,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=188196'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 188389,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=188389'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 188592,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=188592'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192106,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192106'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 192109,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=192109'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 285452,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=285452'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 318044,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=318044'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 343725,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=343725'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378080,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378080'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378776,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378776'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 455097,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=455097'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462106,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462106'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462763,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462763'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462765,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462765'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462854,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462854'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 470411,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=470411'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1229376,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1229376'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1259101,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1259101'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1259491,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1259491'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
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
    "applied": [
      {
        "talent_name": "Lightning Bolt",
        "spell_id": 188196,
        "text": "Lightning Bolt damage increased by 25% in PvP combat.",
        "date": "2026-09-22",
        "evidence": {
          "source": "blizzard_official_overlay",
          "factor": 1.25,
          "effect_index": 1,
          "source_spell_id": 188196,
          "old_rendered_token": "347.616",
          "new_rendered_token": "434.52",
          "old_final_pvp_multiplier": 2.0448,
          "new_final_pvp_multiplier": 2.556
        }
      }
    ],
    "already_current": [
      {
        "talent_name": "Lava Burst",
        "spell_id": 51505,
        "text": "Lava Burst damage increased by 15% in PvP combat.",
        "date": "2026-09-22",
        "evidence": {
          "source": "historical_verified_snapshot",
          "field": "effective_player_value",
          "source_spell_id": 285452,
          "effect_index": 1,
          "old_value": 1.789728,
          "new_value": 2.0503679999999997,
          "ratio": 1.145631067961165,
          "baseline_commit": "dc80a9d44b8a4b34ccbbdec61b5910e7915de290"
        }
      },
      {
        "talent_name": "Purging Flames",
        "spell_id": 1259471,
        "text": "Purging Flames now causes Lava Bursts to fire at 25% effectiveness in PvP combat (was 40%).",
        "date": "2026-09-22"
      },
      {
        "talent_name": "Voltaic Blaze",
        "spell_id": 470057,
        "text": "Voltaic Blaze instant damage reduced by 25% in PvP combat.",
        "date": "2026-09-22",
        "evidence": {
          "source": "aura_rule",
          "factor": 0.75,
          "expected_factor": 0.75,
          "effect_index": 1,
          "source_spell_id": 1259101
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
        "talent_name": "Trick Shots",
        "text": "Trick Shots now causes Aimed Shot or Rapid Fire ricochets to hit for 75% of damage (was 60%).",
        "date": "2026-09-22",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Marksmanship"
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
        "talent_name": "Consecrated Ground",
        "text": "Consecrated Ground now reduces movement speed by 20% in PvP combat (was 50%).",
        "date": "2026-09-24",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Paladin"
        ]
      },
      {
        "talent_name": "Improved Snaring",
        "text": "Improved Snaring now increases the movement speed reduction of Wing Clip by 10% in PvP combat.",
        "date": "2026-09-24",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter"
        ]
      },
      {
        "talent_name": "Wing Clip",
        "text": "Wing Clip now reduces movement speed by 40% in PvP combat.",
        "date": "2026-09-24",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter"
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
        "talent_name": "Black Arrow",
        "text": "Dark Ranger: Black Arrow damage increased by 40% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Marksmanship",
          "Dark Ranger"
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
        "talent_name": "Deathblow",
        "text": "Deathblow’s chance to be activated by Aimed Shot increased to 25% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Marksmanship"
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
        "talent_name": "Kill Shot",
        "text": "Kill Shot damage increased by 40% in PvP combat.",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Marksmanship"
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
        "talent_name": "Trick Shots",
        "text": "Trick Shots now increases the ricochet damage of Aimed Shot and Rapid Fire by 85% (was 75%).",
        "date": "2026-10-27",
        "reason": "SPEC_SCOPE_MISMATCH",
        "context_path": [
          "Hunter",
          "Marksmanship"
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
      2484,
      2645,
      6196,
      8004,
      20608,
      51490,
      73899,
      77756,
      86108,
      123831,
      137038,
      168534,
      187828,
      188196,
      192106,
      318044,
      343725,
      378776,
      462106,
      462854,
      470411,
      1229376
    ],
    "pvp_spell_ids": [
      2484,
      51490,
      168534,
      188196,
      192106,
      470411
    ],
    "unavailable": [
      {
        "spell_id": 546,
        "name": "Water Walking",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 556,
        "name": "Astral Recall",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 2008,
        "name": "Ancestral Spirit",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 2825,
        "name": "Bloodlust",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 32182,
        "name": "Heroism",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 162699,
        "name": "Stat Negation Aura - Intellect DPS",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      }
    ],
    "candidate_universe": {
      "schema": 1,
      "entries": [
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 546,
          "replaced_spell_id": 0,
          "name": "Water Walking",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 556,
          "replaced_spell_id": 0,
          "name": "Astral Recall",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 2008,
          "replaced_spell_id": 0,
          "name": "Ancestral Spirit",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 2484,
          "replaced_spell_id": 0,
          "name": "Earthbind Totem",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 3600,
              "effect_index": 1,
              "game_effect_id": 1247,
              "base_value": -50.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                2484,
                3600
              ],
              "player_text": [
                "Reduces the movement speed of all nearby enemies by $s1%.",
                "Movement speed reduced by $s1%."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 2645,
          "replaced_spell_id": 0,
          "name": "Ghost Wolf",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 2825,
          "replaced_spell_id": 0,
          "name": "Bloodlust",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 6196,
          "replaced_spell_id": 0,
          "name": "Far Sight",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 8004,
          "replaced_spell_id": 0,
          "name": "Healing Surge",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 20608,
          "replaced_spell_id": 0,
          "name": "Reincarnation",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 32182,
          "replaced_spell_id": 0,
          "name": "Heroism",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 51490,
          "replaced_spell_id": 0,
          "name": "Thunderstorm",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 51490,
              "effect_index": 1,
              "game_effect_id": 43815,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 0.151503,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                51490
              ],
              "player_text": [
                "Calls down a bolt of lightning, dealing $s1 Nature damage to all enemies within $A1 yards, reducing their movement speed by $s3% for $d, and knocking them $?s378779["
              ]
            },
            {
              "source_spell_id": 51490,
              "effect_index": 3,
              "game_effect_id": 43817,
              "base_value": -40.0,
              "pvp_coefficient": 0.75,
              "current_pvp_coefficient": 0.75,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                51490
              ],
              "player_text": [
                "Calls down a bolt of lightning, dealing $s1 Nature damage to all enemies within $A1 yards, reducing their movement speed by $s3% for $d, and knocking them $?s378779[",
                "Movement speed reduced by $s3%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": true
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 51490,
          "replaced_spell_id": 0,
          "name": "Thunderstorm",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 51490,
              "effect_index": 1,
              "game_effect_id": 43815,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 0.151503,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                51490
              ],
              "player_text": [
                "Calls down a bolt of lightning, dealing $s1 Nature damage to all enemies within $A1 yards, reducing their movement speed by $s3% for $d, and knocking them $?s378779["
              ]
            },
            {
              "source_spell_id": 51490,
              "effect_index": 3,
              "game_effect_id": 43817,
              "base_value": -40.0,
              "pvp_coefficient": 0.75,
              "current_pvp_coefficient": 0.75,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                51490
              ],
              "player_text": [
                "Calls down a bolt of lightning, dealing $s1 Nature damage to all enemies within $A1 yards, reducing their movement speed by $s3% for $d, and knocking them $?s378779[",
                "Movement speed reduced by $s3%."
              ]
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": true
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 73899,
          "replaced_spell_id": 0,
          "name": "Primal Strike",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 77756,
          "replaced_spell_id": 0,
          "name": "Lava Surge",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 86108,
          "replaced_spell_id": 0,
          "name": "Mail Specialization",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 123831,
          "replaced_spell_id": 0,
          "name": "Block",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 137038,
          "replaced_spell_id": 0,
          "name": "Shaman",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 137040,
          "replaced_spell_id": 0,
          "name": "Elemental Shaman",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 162699,
          "replaced_spell_id": 0,
          "name": "Stat Negation Aura - Intellect DPS",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 168534,
          "replaced_spell_id": 0,
          "name": "Mastery: Elemental Overload",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 168534,
              "effect_index": 2,
              "game_effect_id": 238583,
              "base_value": 25.0,
              "pvp_coefficient": 0.4,
              "current_pvp_coefficient": 0.4,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                168534
              ],
              "player_text": [
                "1% chance to trigger a second cast on the same target, dealing $s2% of normal damage and generating less Maelstrom."
              ]
            },
            {
              "source_spell_id": 168534,
              "effect_index": 3,
              "game_effect_id": 307793,
              "base_value": 0.0,
              "pvp_coefficient": 1.3,
              "current_pvp_coefficient": 1.3,
              "sp_coefficient": 0.684,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                168534
              ],
              "player_text": [
                "All Elemental damage increased by ${$s3}."
              ]
            },
            {
              "source_spell_id": 168534,
              "effect_index": 4,
              "game_effect_id": 1172987,
              "base_value": 0.0,
              "pvp_coefficient": 1.3,
              "current_pvp_coefficient": 1.3,
              "sp_coefficient": 0.684,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                168534
              ],
              "player_text": []
            },
            {
              "source_spell_id": 168534,
              "effect_index": 5,
              "game_effect_id": 1172988,
              "base_value": 0.0,
              "pvp_coefficient": 1.3,
              "current_pvp_coefficient": 1.3,
              "sp_coefficient": 0.684,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                168534
              ],
              "player_text": []
            },
            {
              "source_spell_id": 168534,
              "effect_index": 6,
              "game_effect_id": 1181697,
              "base_value": 0.0,
              "pvp_coefficient": 1.3,
              "current_pvp_coefficient": 1.3,
              "sp_coefficient": 0.684,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                168534
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 187828,
          "replaced_spell_id": 0,
          "name": "Maelstrom",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 188196,
          "replaced_spell_id": 0,
          "name": "Lightning Bolt",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 188196,
              "effect_index": 1,
              "game_effect_id": 274643,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 1.7,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                188196
              ],
              "player_text": [
                "Hurls a bolt of lightning at the target, dealing $s1 Nature damage."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 192106,
          "replaced_spell_id": 0,
          "name": "Lightning Shield",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 192109,
              "effect_index": 1,
              "game_effect_id": 281806,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 0.2175,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                192106,
                192109
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 318044,
          "replaced_spell_id": 0,
          "name": "Lightning Bolt",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 343725,
          "replaced_spell_id": 0,
          "name": "Maelstrom",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 378776,
          "replaced_spell_id": 0,
          "name": "Inundate",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 462106,
          "replaced_spell_id": 0,
          "name": "Shaman",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 462107,
          "replaced_spell_id": 0,
          "name": "Elemental Shaman",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 462854,
          "replaced_spell_id": 0,
          "name": "Skyfury",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 470411,
          "replaced_spell_id": 0,
          "name": "Flame Shock",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 188389,
              "effect_index": 1,
              "game_effect_id": 274966,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 0.22425,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                470411,
                188389
              ],
              "player_text": [
                "Sears the target with fire, causing $s1 Volcanic damage and then an additional $o2 Volcanic damage over $d."
              ]
            },
            {
              "source_spell_id": 188389,
              "effect_index": 2,
              "game_effect_id": 274967,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 0.1334,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                470411,
                188389
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 7,
          "spec_id": 262,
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
          "class_id": 7,
          "spec_id": 262,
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
          "class_id": 7,
          "spec_id": 262,
          "spell_id": 1231772,
          "replaced_spell_id": 0,
          "name": "Elemental Shaman",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 36213,
          "replaced_spell_id": 0,
          "name": "Angered Earth",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 57984,
          "replaced_spell_id": 0,
          "name": "Fire Blast",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 117588,
          "replaced_spell_id": 0,
          "name": "Meteor",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 118297,
          "replaced_spell_id": 0,
          "name": "Immolate",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 118345,
          "replaced_spell_id": 0,
          "name": "Pulverize",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 157331,
          "replaced_spell_id": 0,
          "name": "Wind Gust",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 157348,
          "replaced_spell_id": 0,
          "name": "Call Lightning",
          "passive": false,
          "scope": "pet",
          "classification": "CONDITIONAL_OWNERSHIP_UNRESOLVED",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 7,
          "spec_id": 0,
          "spell_id": 157375,
          "replaced_spell_id": 0,
          "name": "Stormfury",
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
          "spell_id": 20591,
          "replaced_spell_id": 0,
          "name": "Expansive Mind",
          "passive": false,
          "scope": "race",
          "race_mask": 64,
          "class_mask": 978,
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
          "spell_id": 33697,
          "replaced_spell_id": 0,
          "name": "Blood Fury",
          "passive": false,
          "scope": "race",
          "race_mask": 2,
          "class_mask": 576,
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
          "spell_id": 59547,
          "replaced_spell_id": 0,
          "name": "Gift of the Naaru",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 64,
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
      "conditional_modified_count": 2,
      "limitations": [
        "Pet-family/spec and race-specific ownership is not established by class/spec tables."
      ]
    }
  },
  "slug": "shaman-elemental",
  "generated_at": "2026-12-08T02:48:06.895071+00:00",
  "validation": {
    "abilities": 6,
    "abilities_with_pvp_mechanics": 6,
    "talents": 140,
    "changed_tooltips": 24,
    "talents_with_pvp_mechanics": 30,
    "unique_nodes": 116,
    "tree_build": "12.1.7.71319",
    "simc_build": "12.1.7.71319",
    "drustvar_builds": [
      "12.1.5.70783"
    ],
    "verification_status": "VERIFIED",
    "fetch_error_count": 0,
    "source_warning_count": 148,
    "unresolved_count": 0,
    "review_required_count": 0,
    "fetch_error_examples": [],
    "source_warning_examples": [
      {
        "source": "wowhead",
        "spell_id": 108287,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=108287'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 114050,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=114050'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 117013,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=117013'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 117014,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=117014'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 170374,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=170374'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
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
    "evidence_hash": "fdac9ed2203c4ce119a5594ed95a5d33d1d22a1ede0ea23484dc2ea55bad671c"
  },
  "coverage": {
    "schema": 1,
    "effect_count": 44,
    "effects": [
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          6
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          188196,
          188196,
          188196,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0448,
          "final_pvp_multiplier": 2.556,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.7,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          192106,
          192106,
          192109,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.2175,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          2484,
          2484,
          3600,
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
          "abilities",
          470411,
          470411,
          188389,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.22425,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          470411,
          470411,
          188389,
          2
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.1334,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          51490,
          51490,
          51490,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.151503,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          51490,
          51490,
          51490,
          3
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
          101854,
          8042,
          8042,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.916,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.87936,
          "final_pvp_value": null,
          "simc_sp_coefficient": 7.90005,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101855,
          462620,
          77478,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.1,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101859,
          191634,
          191634,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.35,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.35,
          "final_pvp_value": 52.5,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101860,
          114050,
          114050,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.0,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101862,
          468625,
          468625,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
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
          101864,
          378255,
          188592,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -25.0,
          "spell_pvp_multiplier": 0.52,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.52,
          "final_pvp_value": -13.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101879,
          318038,
          10444,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.0396,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101883,
          470057,
          1259101,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.72,
          "final_pvp_multiplier": 0.72,
          "final_pvp_value": null,
          "simc_sp_coefficient": 4.0,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101884,
          1259471,
          1259491,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 80.0,
          "spell_pvp_multiplier": 0.3125,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.3125,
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
          101887,
          170374,
          170379,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.74,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.7103999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.42471,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117455,
          443442,
          443442,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15000.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.6666666666666666,
          "final_pvp_multiplier": 0.6666666666666666,
          "final_pvp_value": -10000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117457,
          443448,
          443448,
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
          117466,
          443418,
          443418,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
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
          117466,
          443418,
          443418,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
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
          117480,
          443447,
          443447,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.8,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.8,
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
          117482,
          455096,
          455097,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 40.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          117490,
          454021,
          454021,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 5.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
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
          127856,
          188443,
          188443,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.5744,
          "final_pvp_multiplier": 1.5744,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.164,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127861,
          1064,
          1064,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.2,
          "final_pvp_value": null,
          "simc_sp_coefficient": 2.31,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127863,
          392915,
          52042,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.15,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.15,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6768,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127871,
          974,
          379,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.85,
          "aura_factor": 0.63,
          "final_pvp_multiplier": 0.5355,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.73,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127873,
          51505,
          285452,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.1327999999999998,
          "final_pvp_multiplier": 1.1327999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.81,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127875,
          204268,
          378080,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 70.0,
          "spell_pvp_multiplier": 0.714286,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": 50.00002,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127902,
          51485,
          116947,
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
          127912,
          378266,
          378266,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127912,
          378266,
          378266,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127924,
          117014,
          117014,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.6335999999999999,
          "final_pvp_multiplier": 0.6335999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 2.0125,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127925,
          61882,
          77478,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.1,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135716,
          462757,
          462763,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.715,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135717,
          462764,
          462765,
          1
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
          135718,
          196840,
          196840,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.768,
          "final_pvp_multiplier": 0.768,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.7245,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135986,
          1264691,
          1264691,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 2.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 4.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "semantic_hash": "040db4b847e5bcdad4ecd8d5262d42f12d982e19b44d62d010b627321cbe6d43",
    "independent_effects": [
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": 10.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          168534,
          168534,
          168534,
          6
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.3,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": 0.684,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          188196,
          188196,
          188196,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0448,
          "final_pvp_multiplier": 2.556,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.7,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          192106,
          192106,
          192109,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.2175,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          2484,
          2484,
          3600,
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
          "abilities",
          470411,
          470411,
          188389,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.22425,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          470411,
          470411,
          188389,
          2
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.1334,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          51490,
          51490,
          51490,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.151503,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          51490,
          51490,
          51490,
          3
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
          101854,
          8042,
          8042,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.916,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.87936,
          "final_pvp_value": null,
          "simc_sp_coefficient": 7.90005,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101855,
          462620,
          77478,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.1,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101859,
          191634,
          191634,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.35,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.35,
          "final_pvp_value": 52.5,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101860,
          114050,
          114050,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.0,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101862,
          468625,
          468625,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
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
          101864,
          378255,
          188592,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -25.0,
          "spell_pvp_multiplier": 0.52,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.52,
          "final_pvp_value": -13.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101879,
          318038,
          10444,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.0396,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101883,
          470057,
          1259101,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.72,
          "final_pvp_multiplier": 0.72,
          "final_pvp_value": null,
          "simc_sp_coefficient": 4.0,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          101884,
          1259471,
          1259491,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 80.0,
          "spell_pvp_multiplier": 0.3125,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.3125,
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
          101887,
          170374,
          170379,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.74,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.7103999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.42471,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117455,
          443442,
          443442,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15000.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.6666666666666666,
          "final_pvp_multiplier": 0.6666666666666666,
          "final_pvp_value": -10000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117457,
          443448,
          443448,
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
          117466,
          443418,
          443418,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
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
          117466,
          443418,
          443418,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.25,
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
          117480,
          443447,
          443447,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 0.8,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.8,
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
          117482,
          455096,
          455097,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 40.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          117490,
          454021,
          454021,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 5.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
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
          127856,
          188443,
          188443,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.5744,
          "final_pvp_multiplier": 1.5744,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.164,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127861,
          1064,
          1064,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.2,
          "final_pvp_value": null,
          "simc_sp_coefficient": 2.31,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127863,
          392915,
          52042,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.15,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.15,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6768,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127871,
          974,
          379,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.85,
          "aura_factor": 0.63,
          "final_pvp_multiplier": 0.5355,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.73,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127873,
          51505,
          285452,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 1.1327999999999998,
          "final_pvp_multiplier": 1.1327999999999998,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.81,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127875,
          204268,
          378080,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 70.0,
          "spell_pvp_multiplier": 0.714286,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.714286,
          "final_pvp_value": 50.00002,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127902,
          51485,
          116947,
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
          127912,
          378266,
          378266,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127912,
          378266,
          378266,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": -1500.0,
          "spell_pvp_multiplier": 2.0,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": -3000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127924,
          117014,
          117014,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.6335999999999999,
          "final_pvp_multiplier": 0.6335999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 2.0125,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          127925,
          61882,
          77478,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.1,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 1.056,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.6325,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135716,
          462757,
          462763,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.96,
          "final_pvp_multiplier": 0.96,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.715,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135717,
          462764,
          462765,
          1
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
          135718,
          196840,
          196840,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.768,
          "final_pvp_multiplier": 0.768,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.7245,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          135986,
          1264691,
          1264691,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 2.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 2.0,
          "final_pvp_multiplier": 2.0,
          "final_pvp_value": 4.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "independent_hash": "040db4b847e5bcdad4ecd8d5262d42f12d982e19b44d62d010b627321cbe6d43"
  }
};
