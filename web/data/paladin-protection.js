window.WOW_PVP_DATA = {
  "class_name": "Paladin",
  "spec_name": "Protection",
  "tree_build": "12.1.7.71319",
  "simc_build": "12.1.7.71319",
  "drustvar_builds": [
    "12.1.5.70783"
  ],
  "talents": [
    {
      "talent_name": "Lay on Hands",
      "spell_id": 633,
      "node_id": 81597,
      "entry_id": 102583,
      "definition_id": 107588,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81597,
        "node_name": "Lay on Hands",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          103859,
          109999,
          81507
        ],
        "entry_id": 102583,
        "entry_max_ranks": 1,
        "definition_id": 107588,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Lay on Hands",
        "spell_id": 633,
        "visible_spell_id": null,
        "icon": "spell_holy_layonhands",
        "icon_candidates": [
          "spell_holy_layonhands"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n10 min cooldown\nHeals a friendly target for an amount equal to 100% your maximum health.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.",
      "pvp_tooltip": "40 yd range\nInstant\n10 min cooldown\nHeals a friendly target for an amount equal to 75% your maximum health.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 83,
          "end": 86,
          "old_token": "100",
          "new_token": "75",
          "kind": "percent_value",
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
          "status": "NOT_VISIBLE_IN_TOOLTIP",
          "kind": "percent_value",
          "old": 30.0,
          "new": 49.8,
          "full_tooltip_match_count": 0
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "100",
          "new": "75"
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
          "talent_spell_id": 633,
          "source_spell_id": 633,
          "effect_index": 1,
          "effect_text": "Heal to Full",
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.75,
          "amount_kind": "direct",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 0.0,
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
          "talent_spell_id": 633,
          "source_spell_id": 633,
          "effect_index": 2,
          "effect_text": "Heal for % of Total Health",
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "amount_kind": "direct",
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 633,
          "source_spell_id": 387792,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Armor% (101)",
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "is_final_pvp_modified": true,
          "dependency_path": [
            633,
            387792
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
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Auras of the Resolute",
      "spell_id": 385633,
      "node_id": 81600,
      "entry_id": 102587,
      "definition_id": 107592,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81600,
        "node_name": "Auras of the Resolute",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          109999,
          81598,
          81632
        ],
        "entry_id": 102587,
        "entry_max_ranks": 1,
        "definition_id": 107592,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Auras of the Resolute",
        "spell_id": 385633,
        "visible_spell_id": null,
        "icon": "spell_holy_devotionaura",
        "icon_candidates": [
          "spell_holy_devotionaura"
        ]
      },
      "pve_tooltip": "Learn Concentration Aura, Devotion Aura, and Crusader Aura:\nConcentration Aura:\nInterrupt and Silence effects on party and raid members within 40 yds are 30% shorter.\nDevotion Aura:\nParty and raid members within 40 yds are bolstered by their devotion, reducing damage taken by 3%.\nCrusader Aura:\nIncreases mounted speed by 20% for all party and raid members within 40 yds.",
      "pvp_tooltip": "Learn Concentration Aura, Devotion Aura, and Crusader Aura:\nConcentration Aura:\nInterrupt and Silence effects on party and raid members within 40 yds are 30% shorter.\nDevotion Aura:\nParty and raid members within 40 yds are bolstered by their devotion, reducing damage taken by 3%.\nCrusader Aura:\nIncreases mounted speed by 20% for all party and raid members within 40 yds.",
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
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 385633,
          "source_spell_id": 317920,
          "effect_index": 4,
          "effect_text": "Apply Aura Raid (65) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 0.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            385633,
            317920
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 385633,
          "source_spell_id": 317920,
          "effect_index": 1,
          "effect_text": "Apply Aura Raid (65) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "is_final_pvp_modified": true,
          "dependency_path": [
            385633,
            317920
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 385633,
          "source_spell_id": 317920,
          "effect_index": 2,
          "effect_text": "Apply Aura Raid (65) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "is_final_pvp_modified": true,
          "dependency_path": [
            385633,
            317920
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 385633,
          "source_spell_id": 317920,
          "effect_index": 4,
          "effect_text": "Apply Aura Raid (65) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 0.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            385633,
            317920
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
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
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Hammer of Wrath",
      "spell_id": 1241288,
      "node_id": 81510,
      "entry_id": 133481,
      "definition_id": 138267,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81510,
        "node_name": "Hammer of Wrath",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          81598,
          93010,
          81603
        ],
        "entry_id": 133481,
        "entry_max_ranks": 1,
        "definition_id": 138267,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Hammer of Wrath",
        "spell_id": 1241288,
        "visible_spell_id": null,
        "icon": "inv12_ability_paladin_hammerofwrath",
        "icon_candidates": [
          "inv12_ability_paladin_hammerofwrath"
        ]
      },
      "pve_tooltip": "During Avenging Wrath, Judgment is empowered into Hammer of Wrath.\nHammer of Wrath\nHurls a divine hammer that strikes an enemy for [(123.75% of Attack Power) * 1] [Blades of Light: Holystrike / Holy] damage.\nGenerates 1 Holy Power.",
      "pvp_tooltip": "During Avenging Wrath, Judgment is empowered into Hammer of Wrath.\nHammer of Wrath\nHurls a divine hammer that strikes an enemy for [(122.265% of Attack Power) * 1] [Blades of Light: Holystrike / Holy] damage.\nGenerates 1 Holy Power.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 133,
          "end": 139,
          "old_token": "123.75",
          "new_token": "122.265",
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
          "old": "123.75",
          "new": "122.265"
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
          "simc_ap_coefficient": 1.2375,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 1241288,
          "source_spell_id": 1241413,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy | Attributes: Chain from Initial Target (7), Enforce Line of Sight To Chain Targets (16) (AP mod: 1.2375)",
          "base_value": null,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1241288,
            1241413
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Cleanse Toxins",
      "spell_id": 213644,
      "node_id": 81507,
      "entry_id": 102476,
      "definition_id": 107481,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81507,
        "node_name": "Cleanse Toxins",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81597
        ],
        "next": [
          103858,
          93188
        ],
        "entry_id": 102476,
        "entry_max_ranks": 1,
        "definition_id": 107481,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Cleanse Toxins",
        "spell_id": 213644,
        "visible_spell_id": null,
        "icon": "spell_holy_renew",
        "icon_candidates": [
          "spell_holy_renew"
        ]
      },
      "pve_tooltip": "10% of base mana\n40 yd range\nInstant\n8 sec cooldown\n1 Charge\nCleanses a friendly target, removing all Poison and Disease effects.",
      "pvp_tooltip": "10% of base mana\n40 yd range\nInstant\n8 sec cooldown\n1 Charge\nCleanses a friendly target, removing all Poison and Disease effects.",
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
      "talent_name": "Empyreal Ward",
      "spell_id": 387791,
      "node_id": 103859,
      "entry_id": 128255,
      "definition_id": 133062,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103859,
        "node_name": "Empyreal Ward",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81597
        ],
        "next": [
          93188
        ],
        "entry_id": 128255,
        "entry_max_ranks": 1,
        "definition_id": 133062,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Empyreal Ward",
        "spell_id": 387791,
        "visible_spell_id": null,
        "icon": "spell_holy_layonhands",
        "icon_candidates": [
          "spell_holy_layonhands"
        ]
      },
      "pve_tooltip": "Lay on Hands grants the target 30% increased armor for 8 sec and now ignores healing reduction effects.",
      "pvp_tooltip": "Lay on Hands grants the target 49.8% increased armor for 8 sec and now ignores healing reduction effects.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 31,
          "end": 33,
          "old_token": "30",
          "new_token": "49.8",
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
          "new": "49.8"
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
          "talent_spell_id": 387791,
          "source_spell_id": 387792,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Armor% (101)",
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "is_final_pvp_modified": true,
          "dependency_path": [
            387791,
            387792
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
      "talent_name": "Fist of Justice",
      "spell_id": 234299,
      "node_id": 109999,
      "entry_id": 136487,
      "definition_id": 141260,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109999,
        "node_name": "Fist of Justice",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81600,
          81597
        ],
        "next": [
          93188,
          110012,
          81632
        ],
        "entry_id": 136487,
        "entry_max_ranks": 1,
        "definition_id": 141260,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Fist of Justice",
        "spell_id": 234299,
        "visible_spell_id": null,
        "icon": "spell_holy_fistofjustice",
        "icon_candidates": [
          "spell_holy_fistofjustice"
        ]
      },
      "pve_tooltip": "Hammer of Justice's cooldown is reduced by 15 sec.",
      "pvp_tooltip": "Hammer of Justice's cooldown is reduced by 15 sec.",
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
      "talent_name": "Blinding Light",
      "spell_id": 115750,
      "node_id": 81598,
      "entry_id": 102584,
      "definition_id": 107589,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81598,
        "node_name": "Blinding Light",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81510,
          81600
        ],
        "next": [
          81632,
          103854,
          81603
        ],
        "entry_id": 102584,
        "entry_max_ranks": 1,
        "definition_id": 107589,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Blinding Light",
        "spell_id": 115750,
        "visible_spell_id": null,
        "icon": "ability_paladin_blindinglight",
        "icon_candidates": [
          "ability_paladin_blindinglight"
        ]
      },
      "pve_tooltip": "1.2% of base mana\nInstant\n1.5 min cooldown\nEmits dazzling light in all directions, blinding enemies within 10 yds, causing them to wander disoriented for 6 sec. Damage may cancel the effect.",
      "pvp_tooltip": "1.2% of base mana\nInstant\n1.5 min cooldown\nEmits dazzling light in all directions, blinding enemies within 10 yds, causing them to wander disoriented for 6 sec. Damage may cancel the effect.",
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
      "talent_name": "Turn Evil",
      "spell_id": 10326,
      "node_id": 93010,
      "entry_id": 102623,
      "definition_id": 107628,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93010,
        "node_name": "Turn Evil",
        "node_type": "single",
        "pos_x": 6600,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81510
        ],
        "next": [
          103855
        ],
        "entry_id": 102623,
        "entry_max_ranks": 1,
        "definition_id": 107628,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Turn Evil",
        "spell_id": 10326,
        "visible_spell_id": null,
        "icon": "ability_paladin_turnevil",
        "icon_candidates": [
          "ability_paladin_turnevil"
        ]
      },
      "pve_tooltip": "2.1% of base mana\n20 yd range\n1.5 sec cast\n15 sec cooldown\nThe power of the Light compels an Undead, Aberration, or Demon target to flee for up to 40 sec. Damage may break the effect. Lesser creatures have a chance to be destroyed. Only one target can be turned at a time.",
      "pvp_tooltip": "2.1% of base mana\n20 yd range\n1.5 sec cast\n15 sec cooldown\nThe power of the Light compels an Undead, Aberration, or Demon target to flee for up to 40 sec. Damage may break the effect. Lesser creatures have a chance to be destroyed. Only one target can be turned at a time.",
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
      "talent_name": "A Just Reward",
      "spell_id": 469411,
      "node_id": 103858,
      "entry_id": 128254,
      "definition_id": 133061,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103858,
        "node_name": "A Just Reward",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 2700,
        "max_ranks": 2,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81507
        ],
        "next": [
          103860
        ],
        "entry_id": 128254,
        "entry_max_ranks": 2,
        "definition_id": 133061,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "A Just Reward",
        "spell_id": 469411,
        "visible_spell_id": null,
        "icon": "spell_holy_blindingheal",
        "icon_candidates": [
          "spell_holy_blindingheal"
        ]
      },
      "pve_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (1080% of Spell Power).",
      "pvp_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (270.0022% of Spell Power).",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 87,
          "end": 91,
          "old_token": "1080",
          "new_token": "270.0022",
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
          "old": "1080",
          "new": "270.0022"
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
          "simc_sp_coefficient": 5.4,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 469411,
          "source_spell_id": 469413,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (SP mod: 5.4)",
          "base_value": null,
          "spell_pvp_multiplier": 0.27778,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.25000200000000006,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            469411,
            469413
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (540% of Spell Power).",
          "pvp_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (135.0011% of Spell Power).",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 87,
              "end": 90,
              "old_token": "540",
              "new_token": "135.0011",
              "kind": "spell_power_coefficient",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (1080% of Spell Power).",
          "pvp_tooltip": "After Cleanse Toxins successfully removes an effect from an ally, they are healed for (270.0022% of Spell Power).",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 87,
              "end": 91,
              "old_token": "1080",
              "new_token": "270.0022",
              "kind": "spell_power_coefficient",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Afterimage",
      "spell_id": 385414,
      "node_id": 93188,
      "entry_id": 115480,
      "definition_id": 120492,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93188,
        "node_name": "Afterimage",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81507,
          109999,
          103859
        ],
        "next": [
          103860,
          81630
        ],
        "entry_id": 115480,
        "entry_max_ranks": 1,
        "definition_id": 120492,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Afterimage",
        "spell_id": 385414,
        "visible_spell_id": null,
        "icon": "spell_holy_aspiration",
        "icon_candidates": [
          "spell_holy_aspiration"
        ]
      },
      "pve_tooltip": "After you spend 20 Holy Power, your next Word of Glory echoes onto a nearby ally at 30% effectiveness.",
      "pvp_tooltip": "After you spend 20 Holy Power, your next Word of Glory echoes onto a nearby ally at 30% effectiveness.",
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
      "talent_name": "Guided Prayer",
      "spell_id": 404357,
      "node_id": 110012,
      "entry_id": 136503,
      "definition_id": 141276,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110012,
        "node_name": "Guided Prayer",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109999
        ],
        "next": [],
        "entry_id": 136503,
        "entry_max_ranks": 1,
        "definition_id": 141276,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Guided Prayer",
        "spell_id": 404357,
        "visible_spell_id": null,
        "icon": "ability_crown_of_the_heavens_icon",
        "icon_candidates": [
          "ability_crown_of_the_heavens_icon"
        ]
      },
      "pve_tooltip": "When your health is brought below 25%, you instantly cast a free Word of Glory at 60% effectiveness on yourself.\nCannot occur more than once every 60 sec.\n(1m cooldown)",
      "pvp_tooltip": "When your health is brought below 25%, you instantly cast a free Word of Glory at 60% effectiveness on yourself.\nCannot occur more than once every 60 sec.\n(1m cooldown)",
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
      "talent_name": "Divine Steed",
      "spell_id": 190784,
      "node_id": 81632,
      "entry_id": 102625,
      "definition_id": 107630,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81632,
        "node_name": "Divine Steed",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": true,
        "prev": [
          81598,
          81600,
          109999
        ],
        "next": [
          103857,
          81631,
          81605
        ],
        "entry_id": 102625,
        "entry_max_ranks": 1,
        "definition_id": 107630,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Divine Steed",
        "spell_id": 190784,
        "visible_spell_id": null,
        "icon": "ability_paladin_divinesteed",
        "icon_candidates": [
          "ability_paladin_divinesteed"
        ]
      },
      "pve_tooltip": "Instant\n45 sec cooldown\n1 Charge\nLeap atop your Charger for 3 sec, increasing movement speed by 100%. Usable while indoors or in combat.",
      "pvp_tooltip": "Instant\n45 sec cooldown\n1 Charge\nLeap atop your Charger for 3 sec, increasing movement speed by 100%. Usable while indoors or in combat.",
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
      "talent_name": "Light's Countenance",
      "spell_id": 469325,
      "node_id": 103854,
      "entry_id": 128247,
      "definition_id": 133054,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103854,
        "node_name": "Light's Countenance",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81598
        ],
        "next": [],
        "entry_id": 128247,
        "entry_max_ranks": 1,
        "definition_id": 133054,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light's Countenance",
        "spell_id": 469325,
        "visible_spell_id": null,
        "icon": "inv_shoulder_raidpaladindragon_d_01",
        "icon_candidates": [
          "inv_shoulder_raidpaladindragon_d_01"
        ]
      },
      "pve_tooltip": "The cooldown of Blinding Light is reduced by 15 sec.",
      "pvp_tooltip": "The cooldown of Blinding Light is reduced by 15 sec.",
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
      "talent_name": "Greater Judgment",
      "spell_id": 231663,
      "node_id": 81603,
      "entry_id": 102590,
      "definition_id": 107595,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81603,
        "node_name": "Greater Judgment",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81510,
          81598
        ],
        "next": [
          81604,
          93009
        ],
        "entry_id": 102590,
        "entry_max_ranks": 1,
        "definition_id": 107595,
        "entry_index": 0,
        "entry_type": "passive",
        "talent_name": "Greater Judgment",
        "spell_id": 231663,
        "visible_spell_id": null,
        "icon": "spell_holy_righteousfury",
        "icon_candidates": [
          "spell_holy_righteousfury"
        ]
      },
      "pve_tooltip": "Judgment causes the target to take 50% increased damage from your next Holy Power ability.\nMultiple applications may overlap.",
      "pvp_tooltip": "Judgment causes the target to take 50% increased damage from your next Holy Power ability.\nMultiple applications may overlap.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "percent_value",
          "old": 20.0,
          "new": 10.0,
          "full_tooltip_match_count": 1
        }
      ],
      "has_pvp_mechanics": true,
      "mechanics": [
        {
          "display_formulas": [
            {
              "old": 20.0,
              "new": 10.0,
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
          "talent_spell_id": 231663,
          "source_spell_id": 231663,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1317414,
              "amount_kind": "effect:1",
              "value_pct": -10.0,
              "factor": 0.5,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": -10.0,
              "projection_base_value": 20.0,
              "target_label_id": 2589,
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
      "talent_name": "Wrench Evil",
      "spell_id": 460720,
      "node_id": 103855,
      "entry_id": 128250,
      "definition_id": 133057,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103855,
        "node_name": "Wrench Evil / Stand Against Evil",
        "node_type": "choice",
        "pos_x": 6600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93010
        ],
        "next": [
          81604
        ],
        "entry_id": 128250,
        "entry_max_ranks": 1,
        "definition_id": 133057,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Wrench Evil",
        "spell_id": 460720,
        "visible_spell_id": null,
        "icon": "ability_paladin_turnevil",
        "icon_candidates": [
          "ability_paladin_turnevil"
        ]
      },
      "pve_tooltip": "Turn Evil's cast time is reduced by 100%.",
      "pvp_tooltip": "Turn Evil's cast time is reduced by 100%.",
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
      "talent_name": "Stand Against Evil",
      "spell_id": 469317,
      "node_id": 103855,
      "entry_id": 128249,
      "definition_id": 133056,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103855,
        "node_name": "Wrench Evil / Stand Against Evil",
        "node_type": "choice",
        "pos_x": 6600,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93010
        ],
        "next": [
          81604
        ],
        "entry_id": 128249,
        "entry_max_ranks": 1,
        "definition_id": 133056,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Stand Against Evil",
        "spell_id": 469317,
        "visible_spell_id": null,
        "icon": "spell_holy_excorcism",
        "icon_candidates": [
          "spell_holy_excorcism"
        ]
      },
      "pve_tooltip": "Turn Evil now affects 5 additional enemies.",
      "pvp_tooltip": "Turn Evil now affects 5 additional enemies.",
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
      "talent_name": "Holy Reprieve",
      "spell_id": 469445,
      "node_id": 103860,
      "entry_id": 128256,
      "definition_id": 133063,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103860,
        "node_name": "Holy Reprieve",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93188,
          103858
        ],
        "next": [
          81630,
          93168
        ],
        "entry_id": 128256,
        "entry_max_ranks": 1,
        "definition_id": 133063,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Holy Reprieve",
        "spell_id": 469445,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofsalvation",
        "icon_candidates": [
          "spell_holy_sealofsalvation"
        ]
      },
      "pve_tooltip": "Your Forbearance's duration is reduced by 10 sec.",
      "pvp_tooltip": "Your Forbearance's duration is reduced by 10 sec.",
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
      "talent_name": "Cavalier",
      "spell_id": 230332,
      "node_id": 81605,
      "entry_id": 102592,
      "definition_id": 107597,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81605,
        "node_name": "Cavalier",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81632
        ],
        "next": [
          81630,
          110006,
          81614
        ],
        "entry_id": 102592,
        "entry_max_ranks": 1,
        "definition_id": 107597,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Cavalier",
        "spell_id": 230332,
        "visible_spell_id": null,
        "icon": "ability_paladin_divinesteed",
        "icon_candidates": [
          "ability_paladin_divinesteed"
        ]
      },
      "pve_tooltip": "Divine Steed now has 2 charges.",
      "pvp_tooltip": "Divine Steed now has 2 charges.",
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
      "talent_name": "Divine Spurs",
      "spell_id": 469409,
      "node_id": 103857,
      "entry_id": 128253,
      "definition_id": 133060,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103857,
        "node_name": "Divine Spurs",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81632
        ],
        "next": [],
        "entry_id": 128253,
        "entry_max_ranks": 1,
        "definition_id": 133060,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Spurs",
        "spell_id": 469409,
        "visible_spell_id": null,
        "icon": "ability_mount_charger",
        "icon_candidates": [
          "ability_mount_charger"
        ]
      },
      "pve_tooltip": "Divine Steed's cooldown is reduced by 20%, but its duration is reduced by 40%.",
      "pvp_tooltip": "Divine Steed's cooldown is reduced by 20%, but its duration is reduced by 40%.",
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
      "talent_name": "Steed of Liberty",
      "spell_id": 469304,
      "node_id": 81631,
      "entry_id": 102624,
      "definition_id": 107629,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81631,
        "node_name": "Steed of Liberty / Blessing of Freedom",
        "node_type": "choice",
        "pos_x": 5400,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81632
        ],
        "next": [
          110006,
          93187,
          93009
        ],
        "entry_id": 102624,
        "entry_max_ranks": 1,
        "definition_id": 107629,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Steed of Liberty",
        "spell_id": 469304,
        "visible_spell_id": null,
        "icon": "spell_holy_crusaderaura",
        "icon_candidates": [
          "spell_holy_crusaderaura"
        ]
      },
      "pve_tooltip": "Divine Steed also grants Blessing of Freedom for 3.0 sec.\nBlessing of Freedom:\nBlesses a party or raid member, granting immunity to movement impairing effects [Unbound Freedom: and increasing movement speed by 30%]for 8 sec.\n(100ms cooldown)",
      "pvp_tooltip": "Divine Steed also grants Blessing of Freedom for 3.0 sec.\nBlessing of Freedom:\nBlesses a party or raid member, granting immunity to movement impairing effects [Unbound Freedom: and increasing movement speed by 30%]for 8 sec.\n(100ms cooldown)",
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
      "talent_name": "Blessing of Freedom",
      "spell_id": 1044,
      "node_id": 81631,
      "entry_id": 128251,
      "definition_id": 133058,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81631,
        "node_name": "Steed of Liberty / Blessing of Freedom",
        "node_type": "choice",
        "pos_x": 5400,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81632
        ],
        "next": [
          110006,
          93187,
          93009
        ],
        "entry_id": 128251,
        "entry_max_ranks": 1,
        "definition_id": 133058,
        "entry_index": 300,
        "entry_type": "active",
        "talent_name": "Blessing of Freedom",
        "spell_id": 1044,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofvalor",
        "icon_candidates": [
          "spell_holy_sealofvalor"
        ]
      },
      "pve_tooltip": "1.4% of base mana\n40 yd range\nInstant\n25 sec cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to movement impairing effects [Unbound Freedom: and increasing movement speed by 30%]for 8 sec.",
      "pvp_tooltip": "1.4% of base mana\n40 yd range\nInstant\n25 sec cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to movement impairing effects [Unbound Freedom: and increasing movement speed by 30%]for 8 sec.",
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
      "talent_name": "Rebuke",
      "spell_id": 96231,
      "node_id": 81604,
      "entry_id": 102591,
      "definition_id": 107596,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81604,
        "node_name": "Rebuke",
        "node_type": "single",
        "pos_x": 6600,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81603,
          103855
        ],
        "next": [
          93009,
          93165
        ],
        "entry_id": 102591,
        "entry_max_ranks": 1,
        "definition_id": 107596,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Rebuke",
        "spell_id": 96231,
        "visible_spell_id": null,
        "icon": "spell_holy_rebuke",
        "icon_candidates": [
          "spell_holy_rebuke"
        ]
      },
      "pve_tooltip": "Melee Range\nInstant\n15 sec cooldown\nInterrupts spellcasting and prevents any spell in that school from being cast for 5 sec.",
      "pvp_tooltip": "Melee Range\nInstant\n15 sec cooldown\nInterrupts spellcasting and prevents any spell in that school from being cast for 5 sec.",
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
      "talent_name": "Obduracy",
      "spell_id": 385427,
      "node_id": 81630,
      "entry_id": 102622,
      "definition_id": 107627,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81630,
        "node_name": "Obduracy",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 3900,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81605,
          103860,
          93188
        ],
        "next": [
          93168,
          109998,
          81614
        ],
        "entry_id": 102622,
        "entry_max_ranks": 2,
        "definition_id": 107627,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Obduracy",
        "spell_id": 385427,
        "visible_spell_id": null,
        "icon": "ability_paladin_speedoflight",
        "icon_candidates": [
          "ability_paladin_speedoflight"
        ]
      },
      "pve_tooltip": "Speed increased by 4% and damage taken from area of effect attacks reduced by 4%.",
      "pvp_tooltip": "Speed increased by 4% and damage taken from area of effect attacks reduced by 4%.",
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
          "pve_tooltip": "Speed increased by 2% and damage taken from area of effect attacks reduced by 2%.",
          "pvp_tooltip": "Speed increased by 2% and damage taken from area of effect attacks reduced by 2%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Speed increased by 4% and damage taken from area of effect attacks reduced by 4%.",
          "pvp_tooltip": "Speed increased by 4% and damage taken from area of effect attacks reduced by 4%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Divine Toll",
      "spell_id": 375576,
      "node_id": 110006,
      "entry_id": 136496,
      "definition_id": 141269,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110006,
        "node_name": "Divine Toll",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81631,
          81605
        ],
        "next": [
          81479,
          81614,
          81616
        ],
        "entry_id": 136496,
        "entry_max_ranks": 1,
        "definition_id": 141269,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Divine Toll",
        "spell_id": 375576,
        "visible_spell_id": null,
        "icon": "inv_ability_paladin_divinetoll",
        "icon_candidates": [
          "inv_ability_paladin_divinetoll"
        ]
      },
      "pve_tooltip": "3% of base mana\n30 yd range\nInstant\n1 min cooldown\nInstantly cast Holy Shock, Avenger's Shield, or Judgment on up to 5 targets within 30 yds.",
      "pvp_tooltip": "3% of base mana\n30 yd range\nInstant\n1 min cooldown\nInstantly cast Holy Shock, Avenger's Shield, or Judgment on up to 5 targets within 30 yds.",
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
      "talent_name": "Unbound Freedom",
      "spell_id": 305394,
      "node_id": 93187,
      "entry_id": 115479,
      "definition_id": 120491,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93187,
        "node_name": "Unbound Freedom",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81631
        ],
        "next": [
          81616
        ],
        "entry_id": 115479,
        "entry_max_ranks": 1,
        "definition_id": 120491,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Unbound Freedom",
        "spell_id": 305394,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofvalor",
        "icon_candidates": [
          "spell_holy_sealofvalor"
        ]
      },
      "pve_tooltip": "Blessing of Freedom increases movement speed by 30%, and you gain Blessing of Freedom when cast on a friendly target.",
      "pvp_tooltip": "Blessing of Freedom increases movement speed by 30%, and you gain Blessing of Freedom when cast on a friendly target.",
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
      "talent_name": "Sanctified Plates",
      "spell_id": 402964,
      "node_id": 93009,
      "entry_id": 115034,
      "definition_id": 120041,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93009,
        "node_name": "Sanctified Plates",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 3900,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81604,
          81631,
          81603
        ],
        "next": [
          109997,
          81543,
          81616
        ],
        "entry_id": 115034,
        "entry_max_ranks": 2,
        "definition_id": 120041,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sanctified Plates",
        "spell_id": 402964,
        "visible_spell_id": null,
        "icon": "inv_chest_plate_raidpaladin_s_01",
        "icon_candidates": [
          "inv_chest_plate_raidpaladin_s_01"
        ]
      },
      "pve_tooltip": "Armor increased by 10%, Stamina increased by 16% and damage taken from area of effect attacks reduced by 6%.",
      "pvp_tooltip": "Armor increased by 10%, Stamina increased by 16% and damage taken from area of effect attacks reduced by 6%.",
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
          "pve_tooltip": "Armor increased by 5%, Stamina increased by 8% and damage taken from area of effect attacks reduced by 3%.",
          "pvp_tooltip": "Armor increased by 5%, Stamina increased by 8% and damage taken from area of effect attacks reduced by 3%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Armor increased by 10%, Stamina increased by 16% and damage taken from area of effect attacks reduced by 6%.",
          "pvp_tooltip": "Armor increased by 10%, Stamina increased by 16% and damage taken from area of effect attacks reduced by 6%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Punishment",
      "spell_id": 403530,
      "node_id": 93165,
      "entry_id": 115444,
      "definition_id": 120456,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93165,
        "node_name": "Punishment",
        "node_type": "single",
        "pos_x": 6600,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81604
        ],
        "next": [
          81543
        ],
        "entry_id": 115444,
        "entry_max_ranks": 1,
        "definition_id": 120456,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Punishment",
        "spell_id": 403530,
        "visible_spell_id": null,
        "icon": "spell_holy_rebuke",
        "icon_candidates": [
          "spell_holy_rebuke"
        ]
      },
      "pve_tooltip": "Successfully interrupting an enemy with Rebuke casts an extra Crusader Strike.",
      "pvp_tooltip": "Successfully interrupting an enemy with Rebuke casts an extra Crusader Strike.",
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
      "talent_name": "Divine Reach",
      "spell_id": 469476,
      "node_id": 93168,
      "entry_id": 115447,
      "definition_id": 120459,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93168,
        "node_name": "Divine Reach",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103860,
          81630
        ],
        "next": [
          81609,
          103850
        ],
        "entry_id": 115447,
        "entry_max_ranks": 1,
        "definition_id": 120459,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Reach",
        "spell_id": 469476,
        "visible_spell_id": null,
        "icon": "spell_holy_mindvision",
        "icon_candidates": [
          "spell_holy_mindvision"
        ]
      },
      "pve_tooltip": "The radius of your auras is increased by 20 yds.",
      "pvp_tooltip": "The radius of your auras is increased by 20 yds.",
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
      "talent_name": "Brought to Light",
      "spell_id": 1265549,
      "node_id": 109998,
      "entry_id": 136486,
      "definition_id": 141259,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109998,
        "node_name": "Brought to Light",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81630
        ],
        "next": [
          81609
        ],
        "entry_id": 136486,
        "entry_max_ranks": 1,
        "definition_id": 141259,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Brought to Light",
        "spell_id": 1265549,
        "visible_spell_id": null,
        "icon": "paladin_holy",
        "icon_candidates": [
          "paladin_holy"
        ]
      },
      "pve_tooltip": "Killing an enemy that yields experience or honor causes you to explode with holy energy, healing up to 5 nearby allies and yourself for (625% of Attack Power), split evenly among them.",
      "pvp_tooltip": "Killing an enemy that yields experience or honor causes you to explode with holy energy, healing up to 5 nearby allies and yourself for (625% of Attack Power), split evenly among them.",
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
      "talent_name": "Blessing of Sacrifice",
      "spell_id": 6940,
      "node_id": 81614,
      "entry_id": 102602,
      "definition_id": 107607,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81614,
        "node_name": "Blessing of Sacrifice",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81605,
          81630,
          110006
        ],
        "next": [
          81607,
          81609,
          93192
        ],
        "entry_id": 102602,
        "entry_max_ranks": 1,
        "definition_id": 107607,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Blessing of Sacrifice",
        "spell_id": 6940,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofsacrifice",
        "icon_candidates": [
          "spell_holy_sealofsacrifice"
        ]
      },
      "pve_tooltip": "1.4% of base mana\n40 yd range\nInstant\n2 min cooldown\nBlesses a party or raid member, reducing their damage taken by 30%, but you suffer 100% of damage prevented.\nLast 12 sec, or until transferred damage would cause you to fall below 20% health.",
      "pvp_tooltip": "1.4% of base mana\n40 yd range\nInstant\n2 min cooldown\nBlesses a party or raid member, reducing their damage taken by 30%, but you suffer 100% of damage prevented.\nLast 12 sec, or until transferred damage would cause you to fall below 20% health.",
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
      "talent_name": "Divine Resonance",
      "spell_id": 386738,
      "node_id": 81479,
      "entry_id": 102443,
      "definition_id": 107448,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81479,
        "node_name": "Divine Resonance / Quickened Invocation",
        "node_type": "choice",
        "pos_x": 4800,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110006
        ],
        "next": [],
        "entry_id": 102443,
        "entry_max_ranks": 1,
        "definition_id": 107448,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Resonance",
        "spell_id": 386738,
        "visible_spell_id": null,
        "icon": "ability_mount_goatmountwhite",
        "icon_candidates": [
          "ability_mount_goatmountwhite"
        ]
      },
      "pve_tooltip": "After casting Divine Toll, you instantly cast Avenger's Shield every 5 sec for 15 sec.",
      "pvp_tooltip": "After casting Divine Toll, you instantly cast Avenger's Shield every 5 sec for 15 sec.",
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
      "talent_name": "Quickened Invocation",
      "spell_id": 379391,
      "node_id": 81479,
      "entry_id": 115168,
      "definition_id": 120175,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81479,
        "node_name": "Divine Resonance / Quickened Invocation",
        "node_type": "choice",
        "pos_x": 4800,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110006
        ],
        "next": [],
        "entry_id": 115168,
        "entry_max_ranks": 1,
        "definition_id": 120175,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Quickened Invocation",
        "spell_id": 379391,
        "visible_spell_id": null,
        "icon": "spell_holy_pureofheart",
        "icon_candidates": [
          "spell_holy_pureofheart"
        ]
      },
      "pve_tooltip": "Divine Toll's cooldown is reduced by 15 sec.",
      "pvp_tooltip": "Divine Toll's cooldown is reduced by 15 sec.",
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
      "talent_name": "Blessing of Protection",
      "spell_id": 1022,
      "node_id": 81616,
      "entry_id": 102604,
      "definition_id": 107609,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81616,
        "node_name": "Blessing of Protection",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93187,
          93009,
          110006
        ],
        "next": [
          81617,
          93192,
          81615
        ],
        "entry_id": 102604,
        "entry_max_ranks": 1,
        "definition_id": 107609,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Blessing of Protection",
        "spell_id": 1022,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofprotection",
        "icon_candidates": [
          "spell_holy_sealofprotection"
        ]
      },
      "pve_tooltip": "3% of base mana\n40 yd range\nInstant\n5 min cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to Physical damage and harmful effects for 10 sec.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.\nShares a cooldown with Blessing of Spellwarding.",
      "pvp_tooltip": "3% of base mana\n40 yd range\nInstant\n5 min cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to Physical damage and harmful effects for 10 sec.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.\nShares a cooldown with Blessing of Spellwarding.",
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
      "talent_name": "Fear No Evil",
      "spell_id": 1265541,
      "node_id": 109997,
      "entry_id": 136485,
      "definition_id": 141258,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 109997,
        "node_name": "Fear No Evil",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93009
        ],
        "next": [
          81615
        ],
        "entry_id": 136485,
        "entry_max_ranks": 1,
        "definition_id": 141258,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Fear No Evil",
        "spell_id": 1265541,
        "visible_spell_id": null,
        "icon": "inv_bracer_plate_raidpaladin_r_01mythic",
        "icon_candidates": [
          "inv_bracer_plate_raidpaladin_r_01mythic"
        ]
      },
      "pve_tooltip": "Fear duration on you reduced by 20%. This effect is increased to 60% during Avenging Wrath.",
      "pvp_tooltip": "Fear duration on you reduced by 5%. This effect is increased to 15% during Avenging Wrath.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 65,
          "end": 67,
          "old_token": "60",
          "new_token": "15",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        },
        {
          "start": 32,
          "end": 34,
          "old_token": "20",
          "new_token": "5",
          "kind": "percent_value",
          "effect_indexes": [
            3
          ]
        }
      ],
      "diagnostics": [
        {
          "effect_indexes": [
            1,
            1
          ],
          "status": "NOT_VISIBLE_IN_TOOLTIP",
          "kind": "duration_seconds",
          "old": 20.0,
          "new": 5.0,
          "full_tooltip_match_count": 0
        },
        {
          "effect_indexes": [
            3
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "20",
          "new": "5"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "60",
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
          "talent_spell_id": 1265541,
          "source_spell_id": 1265541,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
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
          "talent_spell_id": 1265541,
          "source_spell_id": 1265541,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": -60.0,
          "spell_pvp_multiplier": 0.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -15.0,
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
          "talent_spell_id": 1265541,
          "source_spell_id": 1265541,
          "effect_index": 3,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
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
          "talent_spell_id": 1265541,
          "source_spell_id": 1265541,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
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
      "render_effect_count": 4,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Consecrated Ground",
      "spell_id": 204054,
      "node_id": 81543,
      "entry_id": 102518,
      "definition_id": 107523,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81543,
        "node_name": "Consecrated Ground",
        "node_type": "single",
        "pos_x": 6600,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93165,
          93009
        ],
        "next": [
          81615,
          81608
        ],
        "entry_id": 102518,
        "entry_max_ranks": 1,
        "definition_id": 107523,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Consecrated Ground",
        "spell_id": 204054,
        "visible_spell_id": null,
        "icon": "ability_paladin_righteousvengeance",
        "icon_candidates": [
          "ability_paladin_righteousvengeance"
        ]
      },
      "pve_tooltip": "Your Consecration is 15% larger, and enemies within it have 50% reduced movement speed.",
      "pvp_tooltip": "Your Consecration is 15% larger, and enemies within it have 20% reduced movement speed.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 60,
          "end": 62,
          "old_token": "50",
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
          "old": "50",
          "new": "20"
        },
        {
          "status": "OFFICIAL_HOTFIX_CURRENT",
          "source": "blizzard_hotfix",
          "source_url": "https://news.blizzard.com/en-us/article/24296142",
          "hotfix_date": "2026-09-24",
          "hotfix_text": "Consecrated Ground now reduces movement speed by 20% in PvP combat (was 50%).",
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
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 204054,
          "source_spell_id": 204054,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Effect 2 (12)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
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
      "talent_name": "Holy Aegis",
      "spell_id": 385515,
      "node_id": 81609,
      "entry_id": 102597,
      "definition_id": 107602,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81609,
        "node_name": "Holy Aegis",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93168,
          81614,
          109998
        ],
        "next": [
          103850,
          103867
        ],
        "entry_id": 102597,
        "entry_max_ranks": 1,
        "definition_id": 107602,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Holy Aegis",
        "spell_id": 385515,
        "visible_spell_id": null,
        "icon": "ability_paladin_touchedbylight",
        "icon_candidates": [
          "ability_paladin_touchedbylight"
        ]
      },
      "pve_tooltip": "Armor and critical strike chance increased by 4%.",
      "pvp_tooltip": "Armor and critical strike chance increased by 4%.",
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
      "talent_name": "Sacrifice of the Just",
      "spell_id": 384820,
      "node_id": 81607,
      "entry_id": 102595,
      "definition_id": 107600,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81607,
        "node_name": "Sacrifice of the Just / Recompense",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81614
        ],
        "next": [
          103867,
          103865,
          103866
        ],
        "entry_id": 102595,
        "entry_max_ranks": 1,
        "definition_id": 107600,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sacrifice of the Just",
        "spell_id": 384820,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofsacrifice",
        "icon_candidates": [
          "spell_holy_sealofsacrifice"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Blessing of Sacrifice by 60 sec.",
      "pvp_tooltip": "Reduces the cooldown of Blessing of Sacrifice by 30 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 49,
          "end": 51,
          "old_token": "60",
          "new_token": "30",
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
          "old": "60",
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
          "talent_spell_id": 384820,
          "source_spell_id": 384820,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Cooldown (11)",
          "base_value": -60000.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": -30000.0,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1351585,
              "amount_kind": "effect:1",
              "value_pct": 30000.0,
              "factor": 0.5,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": 30000.0,
              "projection_base_value": -60000.0,
              "target_label_id": 2651,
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
      "talent_name": "Recompense",
      "spell_id": 384914,
      "node_id": 81607,
      "entry_id": 102594,
      "definition_id": 107599,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81607,
        "node_name": "Sacrifice of the Just / Recompense",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81614
        ],
        "next": [
          103867,
          103865,
          103866
        ],
        "entry_id": 102594,
        "entry_max_ranks": 1,
        "definition_id": 107599,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Recompense",
        "spell_id": 384914,
        "visible_spell_id": null,
        "icon": "ability_racial_foregedinflames",
        "icon_candidates": [
          "ability_racial_foregedinflames"
        ]
      },
      "pve_tooltip": "After your Blessing of Sacrifice ends, 50% of the total damage it diverted is added to your next Judgment as bonus damage, or your next Word of Glory as bonus healing.\nThis effect's bonus damage cannot exceed 30% of your maximum health and its bonus healing cannot exceed 100% of your maximum health.",
      "pvp_tooltip": "After your Blessing of Sacrifice ends, 50% of the total damage it diverted is added to your next Judgment as bonus damage, or your next Word of Glory as bonus healing.\nThis effect's bonus damage cannot exceed 30% of your maximum health and its bonus healing cannot exceed 100% of your maximum health.",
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
      "talent_name": "Sacred Strength",
      "spell_id": 469337,
      "node_id": 93192,
      "entry_id": 115490,
      "definition_id": 120502,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93192,
        "node_name": "Sacred Strength / Divine Purpose",
        "node_type": "choice",
        "pos_x": 4800,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81614,
          81616
        ],
        "next": [
          103866,
          103868
        ],
        "entry_id": 115490,
        "entry_max_ranks": 1,
        "definition_id": 120502,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sacred Strength",
        "spell_id": 469337,
        "visible_spell_id": null,
        "icon": "spell_holy_righteousnessaura",
        "icon_candidates": [
          "spell_holy_righteousnessaura"
        ]
      },
      "pve_tooltip": "Holy Power spending abilities have 2% increased damage and healing.",
      "pvp_tooltip": "Holy Power spending abilities have 2% increased damage and healing.",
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
      "talent_name": "Divine Purpose",
      "spell_id": 223817,
      "node_id": 93192,
      "entry_id": 128244,
      "definition_id": 133051,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93192,
        "node_name": "Sacred Strength / Divine Purpose",
        "node_type": "choice",
        "pos_x": 4800,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81614,
          81616
        ],
        "next": [
          103866,
          103868
        ],
        "entry_id": 128244,
        "entry_max_ranks": 1,
        "definition_id": 133051,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Divine Purpose",
        "spell_id": 223817,
        "visible_spell_id": null,
        "icon": "spell_holy_divinepurpose",
        "icon_candidates": [
          "spell_holy_divinepurpose"
        ]
      },
      "pve_tooltip": "Holy Power spending abilities have a 15% chance to make your next Holy Power spending ability free and deal 15% increased damage and healing.\n(100ms cooldown)",
      "pvp_tooltip": "Holy Power spending abilities have a 15% chance to make your next Holy Power spending ability free and deal 10% increased damage and healing.\n(100ms cooldown)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 108,
          "end": 110,
          "old_token": "15",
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 223817,
          "source_spell_id": 223819,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 15.0,
          "spell_pvp_multiplier": 0.666667,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": 10.000005,
          "is_final_pvp_modified": true,
          "dependency_path": [
            223817,
            223819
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
      "talent_name": "Improved Blessing of Protection",
      "spell_id": 384909,
      "node_id": 81617,
      "entry_id": 102606,
      "definition_id": 107611,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81617,
        "node_name": "Improved Blessing of Protection",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81616
        ],
        "next": [
          103868,
          103864
        ],
        "entry_id": 102606,
        "entry_max_ranks": 1,
        "definition_id": 107611,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Blessing of Protection",
        "spell_id": 384909,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofprotection",
        "icon_candidates": [
          "spell_holy_sealofprotection"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of Blessing of Protection and Blessing of Spellwarding by 60 sec.",
      "pvp_tooltip": "Reduces the cooldown of Blessing of Protection and Blessing of Spellwarding by 60 sec.",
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
      "talent_name": "Unbreakable Spirit",
      "spell_id": 114154,
      "node_id": 81615,
      "entry_id": 102603,
      "definition_id": 107608,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81615,
        "node_name": "Unbreakable Spirit",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81543,
          81616,
          109997
        ],
        "next": [
          103864,
          81608
        ],
        "entry_id": 102603,
        "entry_max_ranks": 1,
        "definition_id": 107608,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Unbreakable Spirit",
        "spell_id": 114154,
        "visible_spell_id": null,
        "icon": "spell_holy_holyguidance",
        "icon_candidates": [
          "spell_holy_holyguidance"
        ]
      },
      "pve_tooltip": "Reduces the cooldown of your Divine Shield, [Shield of Vengeance: Shield of Vengeance] [Ardent Defender / Divine Protection], and Lay on Hands by 30%.",
      "pvp_tooltip": "Reduces the cooldown of your Divine Shield, [Shield of Vengeance: Shield of Vengeance] [Ardent Defender / Divine Protection], and Lay on Hands by 30%.",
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
      "talent_name": "Lightforged Blessing",
      "spell_id": 406468,
      "node_id": 103850,
      "entry_id": 128240,
      "definition_id": 133047,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103850,
        "node_name": "Lightforged Blessing",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81609,
          93168
        ],
        "next": [
          81495
        ],
        "entry_id": 128240,
        "entry_max_ranks": 1,
        "definition_id": 133047,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lightforged Blessing",
        "spell_id": 406468,
        "visible_spell_id": null,
        "icon": "spell_holy_circleofrenewal",
        "icon_candidates": [
          "spell_holy_circleofrenewal"
        ]
      },
      "pve_tooltip": "[Denounce / Shield of the Righteous] heals you and up to 2 nearby allies for (125% of Attack Power).",
      "pvp_tooltip": "[Denounce / Shield of the Righteous] heals you and up to 2 nearby allies for (112.5% of Attack Power).",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 78,
          "end": 81,
          "old_token": "125",
          "new_token": "112.5",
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
          "old": "125",
          "new": "112.5"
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
          "simc_ap_coefficient": 1.25,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 406468,
          "source_spell_id": 403460,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (AP mod: 1.25)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            406468,
            403460
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "talent_name": "Lead the Charge",
      "spell_id": 469780,
      "node_id": 103867,
      "entry_id": 128263,
      "definition_id": 133070,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103867,
        "node_name": "Lead the Charge",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81609,
          81607
        ],
        "next": [
          81495,
          103862,
          81621
        ],
        "entry_id": 128263,
        "entry_max_ranks": 1,
        "definition_id": 133070,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lead the Charge",
        "spell_id": 469780,
        "visible_spell_id": null,
        "icon": "inv_helm_plate_raidpaladin_r_01mythic",
        "icon_candidates": [
          "inv_helm_plate_raidpaladin_r_01mythic"
        ]
      },
      "pve_tooltip": "Divine Steed reduces the cooldown of 4 nearby ally's major movement ability by 3.0 sec.\nYour movement speed is increased by 3%.\n(300ms cooldown)",
      "pvp_tooltip": "Divine Steed reduces the cooldown of 4 nearby ally's major movement ability by 3.0 sec.\nYour movement speed is increased by 3%.\n(300ms cooldown)",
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
      "talent_name": "Worthy Sacrifice",
      "spell_id": 469279,
      "node_id": 103865,
      "entry_id": 128261,
      "definition_id": 133068,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103865,
        "node_name": "Worthy Sacrifice / Righteous Protection",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81607
        ],
        "next": [
          81621
        ],
        "entry_id": 128261,
        "entry_max_ranks": 1,
        "definition_id": 133068,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Worthy Sacrifice",
        "spell_id": 469279,
        "visible_spell_id": null,
        "icon": "ability_paladin_handoflight",
        "icon_candidates": [
          "ability_paladin_handoflight"
        ]
      },
      "pve_tooltip": "You automatically cast Blessing of Sacrifice onto an ally within 40 yds when they are below 35% health and you are not in a loss of control effect.\nThis effect activates 100% of Blessing of Sacrifice's cooldown.",
      "pvp_tooltip": "You automatically cast Blessing of Sacrifice onto an ally within 40 yds when they are below 35% health and you are not in a loss of control effect.\nThis effect activates 100% of Blessing of Sacrifice's cooldown.",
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
      "talent_name": "Righteous Protection",
      "spell_id": 469321,
      "node_id": 103865,
      "entry_id": 128248,
      "definition_id": 133055,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103865,
        "node_name": "Worthy Sacrifice / Righteous Protection",
        "node_type": "choice",
        "pos_x": 4200,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81607
        ],
        "next": [
          81621
        ],
        "entry_id": 128248,
        "entry_max_ranks": 1,
        "definition_id": 133055,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Righteous Protection",
        "spell_id": 469321,
        "visible_spell_id": null,
        "icon": "spell_holy_blessingofprotection",
        "icon_candidates": [
          "spell_holy_blessingofprotection"
        ]
      },
      "pve_tooltip": "Blessing of Sacrifice now removes and prevents all Poison and Disease effects.",
      "pvp_tooltip": "Blessing of Sacrifice now removes and prevents all Poison and Disease effects.",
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
      "talent_name": "Holy Ritual",
      "spell_id": 199422,
      "node_id": 103866,
      "entry_id": 128262,
      "definition_id": 133069,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103866,
        "node_name": "Holy Ritual",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          93192,
          81607
        ],
        "next": [
          81621,
          103851
        ],
        "entry_id": 128262,
        "entry_max_ranks": 1,
        "definition_id": 133069,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Holy Ritual",
        "spell_id": 199422,
        "visible_spell_id": null,
        "icon": "inv_relics_libramoftruth",
        "icon_candidates": [
          "inv_relics_libramoftruth"
        ]
      },
      "pve_tooltip": "Allies are healed for (2000% of Spell Power) when you cast Blessing of Protection or Blessing of Sacrifice on them.",
      "pvp_tooltip": "Allies are healed for (1800% of Spell Power) when you cast Blessing of Protection or Blessing of Sacrifice on them.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 23,
          "end": 27,
          "old_token": "2000",
          "new_token": "1800",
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
          "old": "2000",
          "new": "1800"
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
          "simc_sp_coefficient": 20.0,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 199422,
          "source_spell_id": 199423,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (SP mod: 20)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            199422,
            199423
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "talent_name": "Blessed Calling",
      "spell_id": 469770,
      "node_id": 103868,
      "entry_id": 128264,
      "definition_id": 133071,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103868,
        "node_name": "Blessed Calling",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81617,
          93192
        ],
        "next": [
          103851
        ],
        "entry_id": 128264,
        "entry_max_ranks": 1,
        "definition_id": 133071,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Blessed Calling",
        "spell_id": 469770,
        "visible_spell_id": null,
        "icon": "ability_paladin_judgementofthepure",
        "icon_candidates": [
          "ability_paladin_judgementofthepure"
        ]
      },
      "pve_tooltip": "Allies affected by your Blessings have 15% increased movement speed.",
      "pvp_tooltip": "Allies affected by your Blessings have 15% increased movement speed.",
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
      "talent_name": "Inspired Guard",
      "spell_id": 469439,
      "node_id": 103864,
      "entry_id": 128260,
      "definition_id": 133067,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103864,
        "node_name": "Inspired Guard",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81617,
          81615
        ],
        "next": [
          103851,
          81628,
          103856
        ],
        "entry_id": 128260,
        "entry_max_ranks": 1,
        "definition_id": 133067,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Inspired Guard",
        "spell_id": 469439,
        "visible_spell_id": null,
        "icon": "spell_holy_divineprotection",
        "icon_candidates": [
          "spell_holy_divineprotection"
        ]
      },
      "pve_tooltip": "Ardent Defender increases healing taken by 15% for its duration.",
      "pvp_tooltip": "Ardent Defender increases healing taken by 15% for its duration.",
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
      "talent_name": "Light's Revocation",
      "spell_id": 146956,
      "node_id": 81608,
      "entry_id": 102596,
      "definition_id": 107601,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81608,
        "node_name": "Light's Revocation",
        "node_type": "single",
        "pos_x": 6600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81615,
          81543
        ],
        "next": [
          103856
        ],
        "entry_id": 102596,
        "entry_max_ranks": 1,
        "definition_id": 107601,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light's Revocation",
        "spell_id": 146956,
        "visible_spell_id": null,
        "icon": "spell_holy_divineshield",
        "icon_candidates": [
          "spell_holy_divineshield"
        ]
      },
      "pve_tooltip": "Removing harmful effects with Divine Shield heals you for 10% for each effect removed. This heal cannot exceed 30% of your maximum health.\nDivine Shield may now be cast while Forbearance is active.",
      "pvp_tooltip": "Removing harmful effects with Divine Shield heals you for 10% for each effect removed. This heal cannot exceed 30% of your maximum health.\nDivine Shield may now be cast while Forbearance is active.",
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
      "talent_name": "Faith's Armor",
      "spell_id": 406101,
      "node_id": 81495,
      "entry_id": 102464,
      "definition_id": 107469,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81495,
        "node_name": "Faith's Armor",
        "node_type": "single",
        "pos_x": 3000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103850,
          103867
        ],
        "next": [
          93357
        ],
        "entry_id": 102464,
        "entry_max_ranks": 1,
        "definition_id": 107469,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Faith's Armor",
        "spell_id": 406101,
        "visible_spell_id": null,
        "icon": "inv_shield_1h_newplayer_a_01",
        "icon_candidates": [
          "inv_shield_1h_newplayer_a_01"
        ]
      },
      "pve_tooltip": "Shield of the Righteous grants 5% bonus armor for 4.5 sec.",
      "pvp_tooltip": "Shield of the Righteous grants 5% bonus armor for 4.5 sec.",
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
      "talent_name": "Stoicism",
      "spell_id": 469316,
      "node_id": 103862,
      "entry_id": 128258,
      "definition_id": 133065,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103862,
        "node_name": "Stoicism",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103867
        ],
        "next": [
          93357
        ],
        "entry_id": 128258,
        "entry_max_ranks": 1,
        "definition_id": 133065,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Stoicism",
        "spell_id": 469316,
        "visible_spell_id": null,
        "icon": "spell_magic_magearmor",
        "icon_candidates": [
          "spell_magic_magearmor"
        ]
      },
      "pve_tooltip": "The duration of stun effects on you is reduced by 20%.",
      "pvp_tooltip": "The duration of stun effects on you is reduced by 10%.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 50,
          "end": 52,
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
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 469316,
          "source_spell_id": 469316,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Mechanic Duration% (Stacking) (232)",
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": -10.0,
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
      "talent_name": "Seal of Might",
      "spell_id": 385450,
      "node_id": 81621,
      "entry_id": 102612,
      "definition_id": 107617,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81621,
        "node_name": "Seal of Might",
        "node_type": "single",
        "pos_x": 4200,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103866,
          103865,
          103867
        ],
        "next": [
          93357,
          103861
        ],
        "entry_id": 102612,
        "entry_max_ranks": 2,
        "definition_id": 107617,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Seal of Might",
        "spell_id": 385450,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofwrath",
        "icon_candidates": [
          "spell_holy_sealofwrath"
        ]
      },
      "pve_tooltip": "Mastery increased by 4% and Strength increased by 4%.",
      "pvp_tooltip": "Mastery increased by 4% and Strength increased by 4%.",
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
          "pve_tooltip": "Mastery increased by 2% and Strength increased by 2%.",
          "pvp_tooltip": "Mastery increased by 2% and Strength increased by 2%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Mastery increased by 4% and Strength increased by 4%.",
          "pvp_tooltip": "Mastery increased by 4% and Strength increased by 4%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Vengeful Wrath",
      "spell_id": 1241958,
      "node_id": 103851,
      "entry_id": 128241,
      "definition_id": 133048,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103851,
        "node_name": "Vengeful Wrath",
        "node_type": "single",
        "pos_x": 5400,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103866,
          103864,
          103868
        ],
        "next": [
          103861,
          103863
        ],
        "entry_id": 128241,
        "entry_max_ranks": 2,
        "definition_id": 133048,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Vengeful Wrath",
        "spell_id": 1241958,
        "visible_spell_id": null,
        "icon": "spell_paladin_hammerofwrath",
        "icon_candidates": [
          "spell_paladin_hammerofwrath"
        ]
      },
      "pve_tooltip": "Hammer of Wrath deals up to 50% additional damage based on its target's health. Lower health targets receive more damage.",
      "pvp_tooltip": "Hammer of Wrath deals up to 20% additional damage based on its target's health. Lower health targets receive more damage.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 28,
          "end": 30,
          "old_token": "50",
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
          "old": "50",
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
          "talent_spell_id": 1241958,
          "source_spell_id": 1241958,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.4,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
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
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Hammer of Wrath deals up to 25% additional damage based on its target's health. Lower health targets receive more damage.",
          "pvp_tooltip": "Hammer of Wrath deals up to 10% additional damage based on its target's health. Lower health targets receive more damage.",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 28,
              "end": 30,
              "old_token": "25",
              "new_token": "10",
              "kind": "percent_value",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Hammer of Wrath deals up to 50% additional damage based on its target's health. Lower health targets receive more damage.",
          "pvp_tooltip": "Hammer of Wrath deals up to 20% additional damage based on its target's health. Lower health targets receive more damage.",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 28,
              "end": 30,
              "old_token": "50",
              "new_token": "20",
              "kind": "percent_value",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Eye for an Eye",
      "spell_id": 469309,
      "node_id": 81628,
      "entry_id": 102620,
      "definition_id": 107625,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81628,
        "node_name": "Eye for an Eye",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103864
        ],
        "next": [
          103863
        ],
        "entry_id": 102620,
        "entry_max_ranks": 1,
        "definition_id": 107625,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Eye for an Eye",
        "spell_id": 469309,
        "visible_spell_id": null,
        "icon": "spell_holy_eyeforaneye",
        "icon_candidates": [
          "spell_holy_eyeforaneye"
        ]
      },
      "pve_tooltip": "Melee and ranged attackers receive (35% of Spell Power) Holy damage each time they strike you during Ardent Defender and Divine Shield.",
      "pvp_tooltip": "Melee and ranged attackers receive (99.75% of Spell Power) Holy damage each time they strike you during Ardent Defender and Divine Shield.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 36,
          "end": 38,
          "old_token": "35",
          "new_token": "99.75",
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
          "old": "35",
          "new": "99.75"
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
          "simc_sp_coefficient": 0.35,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 469309,
          "source_spell_id": 469311,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (SP mod: 0.35)",
          "base_value": null,
          "spell_pvp_multiplier": 3.75,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 2.85,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            469309,
            469311
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Golden Path",
      "spell_id": 377128,
      "node_id": 103856,
      "entry_id": 128252,
      "definition_id": 133059,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103856,
        "node_name": "Golden Path / Selfless Healer",
        "node_type": "choice",
        "pos_x": 6600,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103864,
          81608
        ],
        "next": [
          103863
        ],
        "entry_id": 128252,
        "entry_max_ranks": 1,
        "definition_id": 133059,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Golden Path",
        "spell_id": 377128,
        "visible_spell_id": null,
        "icon": "ability_priest_cascade",
        "icon_candidates": [
          "ability_priest_cascade"
        ]
      },
      "pve_tooltip": "Consecration heals you and 5 allies within it for (6.25% of Attack Power) every 1 sec.",
      "pvp_tooltip": "Consecration heals you and 5 allies within it for (5.625% of Attack Power) every 1 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 51,
          "end": 55,
          "old_token": "6.25",
          "new_token": "5.625",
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
          "status": "NESTED_DEPENDENCY_NOT_VISIBLE",
          "kind": "attack_power_coefficient",
          "old": 5.0,
          "new": 5.700000000000001,
          "full_tooltip_match_count": 0
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "6.25",
          "new": "5.625"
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
          "simc_ap_coefficient": 0.0625,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 377128,
          "source_spell_id": 377129,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (AP mod: 0.0625)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            377128,
            377129
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
          "simc_ap_coefficient": 0.05,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 377128,
          "source_spell_id": 81297,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (AP mod: 0.05 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.5,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            377128,
            26573,
            81297
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Selfless Healer",
      "spell_id": 469434,
      "node_id": 103856,
      "entry_id": 128309,
      "definition_id": 133116,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103856,
        "node_name": "Golden Path / Selfless Healer",
        "node_type": "choice",
        "pos_x": 6600,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103864,
          81608
        ],
        "next": [
          103863
        ],
        "entry_id": 128309,
        "entry_max_ranks": 1,
        "definition_id": 133116,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Selfless Healer",
        "spell_id": 469434,
        "visible_spell_id": null,
        "icon": "ability_paladin_gaurdedbythelight",
        "icon_candidates": [
          "ability_paladin_gaurdedbythelight"
        ]
      },
      "pve_tooltip": "Flash of Light is 30% more effective on your allies and 40% of the healing done also heals you.",
      "pvp_tooltip": "Flash of Light is 30% more effective on your allies and 40% of the healing done also heals you.",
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
      "talent_name": "Blessing of Dawn",
      "spell_id": 183416,
      "node_id": 93357,
      "entry_id": 115673,
      "definition_id": 120685,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 93357,
        "node_name": "Blessing of Dawn",
        "node_type": "single",
        "pos_x": 3600,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81495,
          81621,
          103862
        ],
        "next": [],
        "entry_id": 115673,
        "entry_max_ranks": 1,
        "definition_id": 120685,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Blessing of Dawn",
        "spell_id": 183416,
        "visible_spell_id": null,
        "icon": "achievement_zone_valeofeternalblossoms",
        "icon_candidates": [
          "achievement_zone_valeofeternalblossoms"
        ]
      },
      "pve_tooltip": "While you are above 85% health, 5% of all damage taken by allies within 20 yds is redirected to you, up to a maximum of (5 * Total Health / 100) every 5 sec.",
      "pvp_tooltip": "While you are above 85% health, 5% of all damage taken by allies within 20 yds is redirected to you, up to a maximum of (5 * Total Health / 100) every 5 sec.",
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
      "talent_name": "Lightbearer",
      "spell_id": 469416,
      "node_id": 103861,
      "entry_id": 128257,
      "definition_id": 133064,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103861,
        "node_name": "Lightbearer",
        "node_type": "single",
        "pos_x": 4800,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103851,
          81621
        ],
        "next": [],
        "entry_id": 128257,
        "entry_max_ranks": 1,
        "definition_id": 133064,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Lightbearer",
        "spell_id": 469416,
        "visible_spell_id": null,
        "icon": "spell_paladin_clarityofpurpose",
        "icon_candidates": [
          "spell_paladin_clarityofpurpose"
        ]
      },
      "pve_tooltip": "10% of all healing done to you from other sources heals up to 4 nearby allies, divided evenly among them.",
      "pvp_tooltip": "10% of all healing done to you from other sources heals up to 4 nearby allies, divided evenly among them.",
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
      "talent_name": "Blessing of Dusk",
      "spell_id": 1241945,
      "node_id": 103863,
      "entry_id": 128259,
      "definition_id": 133066,
      "tree_type": "class",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "class",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103863,
        "node_name": "Blessing of Dusk",
        "node_type": "single",
        "pos_x": 6000,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 23,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103851,
          103856,
          81628
        ],
        "next": [],
        "entry_id": 128259,
        "entry_max_ranks": 1,
        "definition_id": 133066,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Blessing of Dusk",
        "spell_id": 1241945,
        "visible_spell_id": null,
        "icon": "achievement_zone_newshadowmoonvalley",
        "icon_candidates": [
          "achievement_zone_newshadowmoonvalley"
        ]
      },
      "pve_tooltip": "Damage taken reduced by up to 20%, increasing as your health decreases.",
      "pvp_tooltip": "Damage taken reduced by up to 20%, increasing as your health decreases.",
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
      "talent_name": "Avenger's Shield",
      "spell_id": 31935,
      "node_id": 81502,
      "entry_id": 102471,
      "definition_id": 107476,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81502,
        "node_name": "Avenger's Shield",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [
          81489,
          81469
        ],
        "entry_id": 102471,
        "entry_max_ranks": 1,
        "definition_id": 107476,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Avenger's Shield",
        "spell_id": 31935,
        "visible_spell_id": null,
        "icon": "spell_holy_avengersshield",
        "icon_candidates": [
          "spell_holy_avengersshield"
        ]
      },
      "pve_tooltip": "30 yd range\nInstant\n15 sec cooldown\nHurls your shield at an enemy target, dealing (200% of Attack Power) Holy damage, interrupting and silencing the non-Player target for 3 sec, and then jumping to 2 additional nearby enemies.\nShields you for 8 sec, absorbing 75% as much damage as it dealt.\nDeals ((12% of Attack Power)) additional damage to all enemies within 5 yds of each target hit.",
      "pvp_tooltip": "30 yd range\nInstant\n15 sec cooldown\nHurls your shield at an enemy target, dealing (152% of Attack Power) Holy damage, interrupting and silencing the non-Player target for 3 sec, and then jumping to 2 additional nearby enemies.\nShields you for 8 sec, absorbing 75% as much damage as it dealt.\nDeals ((9.12% of Attack Power)) additional damage to all enemies within 5 yds of each target hit.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 83,
          "end": 86,
          "old_token": "200",
          "new_token": "152",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 300,
          "end": 302,
          "old_token": "12",
          "new_token": "9.12",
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
          "new": "152"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "12",
          "new": "9.12"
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
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 31935,
          "source_spell_id": 31935,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (AP mod: 2 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
          "simc_ap_coefficient": 0.12,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 31935,
          "source_spell_id": 378286,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.12)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            31935,
            378286
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Shining Light",
      "spell_id": 321136,
      "node_id": 81489,
      "entry_id": 102455,
      "definition_id": 107460,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81489,
        "node_name": "Shining Light",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81502
        ],
        "next": [
          81487,
          81476
        ],
        "entry_id": 102455,
        "entry_max_ranks": 1,
        "definition_id": 107460,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Shining Light",
        "spell_id": 321136,
        "visible_spell_id": null,
        "icon": "ability_paladin_toweroflight",
        "icon_candidates": [
          "ability_paladin_toweroflight"
        ]
      },
      "pve_tooltip": "Every 3 Shields of the Righteous make your next Word of Glory cost no Holy Power. Maximum 2 stacks.",
      "pvp_tooltip": "Every 3 Shields of the Righteous make your next Word of Glory cost no Holy Power. Maximum 2 stacks.",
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
      "talent_name": "Hammer of the Righteous",
      "spell_id": 53595,
      "node_id": 81469,
      "entry_id": 102431,
      "definition_id": 107436,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81469,
        "node_name": "Hammer of the Righteous / Blessed Hammer",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81502
        ],
        "next": [
          81487,
          81494
        ],
        "entry_id": 102431,
        "entry_max_ranks": 1,
        "definition_id": 107436,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Hammer of the Righteous",
        "spell_id": 53595,
        "visible_spell_id": null,
        "icon": "ability_paladin_hammeroftherighteous",
        "icon_candidates": [
          "ability_paladin_hammeroftherighteous"
        ]
      },
      "pve_tooltip": "0.32% of base mana\nMelee Range\nInstant\n5 sec recharge\n2 Charges\nHammers the current target for (200% of Attack Power)% Physical damage. [Consecration: Hammer of the Righteous also causes a wave of light that hits all other targets within 8 yds for (21% of Attack Power)% Holy damage] [While you are standing in your Consecration, Hammer of the Righteous also causes a wave of light that hits all other targets within 8 yds for (21% of Attack Power)% Holy damage]\nGenerates 1 Holy Power.",
      "pvp_tooltip": "0.32% of base mana\nMelee Range\nInstant\n5 sec recharge\n2 Charges\nHammers the current target for (152% of Attack Power)% Physical damage. [Consecration: Hammer of the Righteous also causes a wave of light that hits all other targets within 8 yds for (21% of Attack Power)% Holy damage] [While you are standing in your Consecration, Hammer of the Righteous also causes a wave of light that hits all other targets within 8 yds for (21% of Attack Power)% Holy damage]\nGenerates 1 Holy Power.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 96,
          "end": 99,
          "old_token": "200",
          "new_token": "152",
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
          "new": "152"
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
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 53595,
          "source_spell_id": 53595,
          "effect_index": 1,
          "effect_text": "School Damage (Physical) (AP mod: 2 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Blessed Hammer",
      "spell_id": 204019,
      "node_id": 81469,
      "entry_id": 102430,
      "definition_id": 107435,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81469,
        "node_name": "Hammer of the Righteous / Blessed Hammer",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81502
        ],
        "next": [
          81487,
          81494
        ],
        "entry_id": 102430,
        "entry_max_ranks": 1,
        "definition_id": 107435,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Blessed Hammer",
        "spell_id": 204019,
        "visible_spell_id": null,
        "icon": "paladin_retribution",
        "icon_candidates": [
          "paladin_retribution"
        ]
      },
      "pve_tooltip": "Replaces Crusader Strike\n0.32% of base mana\nInstant\n5 sec recharge\n3 Charges\nThrows a Blessed Hammer that spirals outward, dealing (32.5% of Attack Power) Holy damage to enemies and reducing the next damage they deal to you by (Attack Power * 30 / 100).\nGenerates 1 Holy Power.",
      "pvp_tooltip": "Replaces Crusader Strike\n0.32% of base mana\nInstant\n5 sec recharge\n3 Charges\nThrows a Blessed Hammer that spirals outward, dealing (24.7% of Attack Power) Holy damage to enemies and reducing the next damage they deal to you by (Attack Power * 30 / 100).\nGenerates 1 Holy Power.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 132,
          "end": 136,
          "old_token": "32.5",
          "new_token": "24.7",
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
          "old": "32.5",
          "new": "24.7"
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
          "simc_ap_coefficient": 0.325,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 204019,
          "source_spell_id": 204301,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.325)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            204019,
            204301
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Valiant Crusade",
      "spell_id": 1245979,
      "node_id": 81476,
      "entry_id": 102439,
      "definition_id": 107444,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81476,
        "node_name": "Valiant Crusade / Blessed Word",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81489
        ],
        "next": [
          110862,
          81486
        ],
        "entry_id": 102439,
        "entry_max_ranks": 1,
        "definition_id": 107444,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Valiant Crusade",
        "spell_id": 1245979,
        "visible_spell_id": null,
        "icon": "ability_mount_alliancepvpmount",
        "icon_candidates": [
          "ability_mount_alliancepvpmount"
        ]
      },
      "pve_tooltip": "Unlimited range\nWhile out of combat, Divine Steed grants Shield of the Righteous for its duration and an additional 4.0 sec after it fades.",
      "pvp_tooltip": "Unlimited range\nWhile out of combat, Divine Steed grants Shield of the Righteous for its duration and an additional 4.0 sec after it fades.",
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
      "talent_name": "Blessed Word",
      "spell_id": 1301732,
      "node_id": 81476,
      "entry_id": 137505,
      "definition_id": 142265,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81476,
        "node_name": "Valiant Crusade / Blessed Word",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81489
        ],
        "next": [
          110862,
          81486
        ],
        "entry_id": 137505,
        "entry_max_ranks": 1,
        "definition_id": 142265,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Blessed Word",
        "spell_id": 1301732,
        "visible_spell_id": null,
        "icon": "spell_paladin_divinecircle",
        "icon_candidates": [
          "spell_paladin_divinecircle"
        ]
      },
      "pve_tooltip": "Word of Glory can no longer critically strike, but its healing is increased by your critical strike chance and 80% of its overhealing done to instead shrouds its target in Light, granting an absorb shield.",
      "pvp_tooltip": "Word of Glory can no longer critically strike, but its healing is increased by your critical strike chance and 80% of its overhealing done to instead shrouds its target in Light, granting an absorb shield.",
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
      "talent_name": "Grand Crusader",
      "spell_id": 85043,
      "node_id": 81487,
      "entry_id": 102453,
      "definition_id": 107458,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81487,
        "node_name": "Grand Crusader",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81489,
          81469
        ],
        "next": [
          110862,
          81501,
          81481
        ],
        "entry_id": 102453,
        "entry_max_ranks": 1,
        "definition_id": 107458,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Grand Crusader",
        "spell_id": 85043,
        "visible_spell_id": null,
        "icon": "inv_helmet_74",
        "icon_candidates": [
          "inv_helmet_74"
        ]
      },
      "pve_tooltip": "When you avoid a melee attack or use [Hammer of the Righteous] [Blessed Hammer / Crusader Strike], you have a 15% chance to reset the remaining cooldown on Avenger's Shield [Inspiring Vanguard: and increase your Strength by 2% for 8 sec / .]\n(1s cooldown)",
      "pvp_tooltip": "When you avoid a melee attack or use [Hammer of the Righteous] [Blessed Hammer / Crusader Strike], you have a 15% chance to reset the remaining cooldown on Avenger's Shield [Inspiring Vanguard: and increase your Strength by 2% for 8 sec / .]\n(1s cooldown)",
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
      "talent_name": "Imbued Shield",
      "spell_id": 1276945,
      "node_id": 81494,
      "entry_id": 102463,
      "definition_id": 107468,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81494,
        "node_name": "Imbued Shield / Redoubt",
        "node_type": "choice",
        "pos_x": 14400,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81469
        ],
        "next": [
          81501,
          101927
        ],
        "entry_id": 102463,
        "entry_max_ranks": 1,
        "definition_id": 107468,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Imbued Shield",
        "spell_id": 1276945,
        "visible_spell_id": null,
        "icon": "inv_artifact_bulwarkoforder",
        "icon_candidates": [
          "inv_artifact_bulwarkoforder"
        ]
      },
      "pve_tooltip": "Shield of the Righteous reduces magical damage taken by 12%.",
      "pvp_tooltip": "Shield of the Righteous reduces magical damage taken by 12%.",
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
      "talent_name": "Redoubt",
      "spell_id": 280373,
      "node_id": 81494,
      "entry_id": 102462,
      "definition_id": 107467,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81494,
        "node_name": "Imbued Shield / Redoubt",
        "node_type": "choice",
        "pos_x": 14400,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81469
        ],
        "next": [
          81501,
          101927
        ],
        "entry_id": 102462,
        "entry_max_ranks": 1,
        "definition_id": 107467,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Redoubt",
        "spell_id": 280373,
        "visible_spell_id": null,
        "icon": "ability_warrior_shieldguard",
        "icon_candidates": [
          "ability_warrior_shieldguard"
        ]
      },
      "pve_tooltip": "Armor granted by Shield of the Righteous is increased by up to 60%, based on your missing health.",
      "pvp_tooltip": "Armor granted by Shield of the Righteous is increased by up to 60%, based on your missing health.",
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
      "talent_name": "Blessing of Spellwarding",
      "spell_id": 204018,
      "node_id": 110862,
      "entry_id": 111886,
      "definition_id": 116891,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110862,
        "node_name": "Blessing of Spellwarding / Uther's Counsel",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81487,
          81476
        ],
        "next": [
          81486,
          81499
        ],
        "entry_id": 111886,
        "entry_max_ranks": 1,
        "definition_id": 116891,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Blessing of Spellwarding",
        "spell_id": 204018,
        "visible_spell_id": null,
        "icon": "spell_holy_blessingofprotection",
        "icon_candidates": [
          "spell_holy_blessingofprotection"
        ]
      },
      "pve_tooltip": "3% of base mana\n40 yd range\nInstant\n5 min cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to magical damage and harmful effects for 10 sec.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.\nShares a cooldown with Blessing of Protection.",
      "pvp_tooltip": "3% of base mana\n40 yd range\nInstant\n5 min cooldown\n1 Charge\nBlesses a party or raid member, granting immunity to magical damage and harmful effects for 10 sec.\nCannot be used on a target with Forbearance. Causes Forbearance for 30 sec.\nShares a cooldown with Blessing of Protection.",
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
      "talent_name": "Uther's Counsel",
      "spell_id": 378425,
      "node_id": 110862,
      "entry_id": 137857,
      "definition_id": 142611,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110862,
        "node_name": "Blessing of Spellwarding / Uther's Counsel",
        "node_type": "choice",
        "pos_x": 12600,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81487,
          81476
        ],
        "next": [
          81486,
          81499
        ],
        "entry_id": 137857,
        "entry_max_ranks": 1,
        "definition_id": 142611,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Uther's Counsel",
        "spell_id": 378425,
        "visible_spell_id": null,
        "icon": "spell_holy_greaterblessingofsalvation",
        "icon_candidates": [
          "spell_holy_greaterblessingofsalvation"
        ]
      },
      "pve_tooltip": "Your Lay on Hands, Divine Shield, and Blessing of Protection have 15% reduced cooldown.",
      "pvp_tooltip": "Your Lay on Hands, Divine Shield, and Blessing of Protection have 10% reduced cooldown.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 66,
          "end": 68,
          "old_token": "15",
          "new_token": "10",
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
          "talent_spell_id": 378425,
          "source_spell_id": 378425,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Cooldown (11)",
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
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
          "talent_spell_id": 378425,
          "source_spell_id": 378425,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Modify Recharge Time% (Category) (454)",
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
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
      "talent_name": "Ardent Defender",
      "spell_id": 31850,
      "node_id": 81481,
      "entry_id": 102445,
      "definition_id": 107450,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81481,
        "node_name": "Ardent Defender",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81487
        ],
        "next": [
          81499,
          81483,
          81503
        ],
        "entry_id": 102445,
        "entry_max_ranks": 1,
        "definition_id": 107450,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Ardent Defender",
        "spell_id": 31850,
        "visible_spell_id": null,
        "icon": "spell_holy_ardentdefender",
        "icon_candidates": [
          "spell_holy_ardentdefender"
        ]
      },
      "pve_tooltip": "Instant\n1.5 min cooldown\nReduces all damage you take by 30% for 12 sec.\nWhile Ardent Defender is active, the next attack that would otherwise kill you will instead bring you to 20% of your maximum health.",
      "pvp_tooltip": "Instant\n1.5 min cooldown\nReduces all damage you take by 45% for 12 sec.\nWhile Ardent Defender is active, the next attack that would otherwise kill you will instead bring you to 20% of your maximum health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 56,
          "end": 58,
          "old_token": "30",
          "new_token": "45",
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
          "new": "45"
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
          "talent_spell_id": 31850,
          "source_spell_id": 31850,
          "effect_index": 1,
          "effect_text": "Apply Aura: Mod % Damage Taken (Arcane, Fire, Frost, Holy, Nature, Physical, Shadow)",
          "base_value": -30.0,
          "spell_pvp_multiplier": 1.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.5,
          "final_pvp_value": -45.0,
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
      "talent_name": "Searing Sunlight",
      "spell_id": 1244070,
      "node_id": 81501,
      "entry_id": 102470,
      "definition_id": 107475,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81501,
        "node_name": "Searing Sunlight / Hand of the Protector",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81494,
          81487
        ],
        "next": [
          81503,
          101927
        ],
        "entry_id": 102470,
        "entry_max_ranks": 1,
        "definition_id": 107475,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Searing Sunlight",
        "spell_id": 1244070,
        "visible_spell_id": null,
        "icon": "ability_essence_reapingflames",
        "icon_candidates": [
          "ability_essence_reapingflames"
        ]
      },
      "pve_tooltip": "Unlimited range\nCasting Avenger's Shield causes Consecration to deal its damage and healing again immediately at 100% effectiveness.",
      "pvp_tooltip": "Unlimited range\nCasting Avenger's Shield causes Consecration to deal its damage and healing again immediately at 100% effectiveness.",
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
      "talent_name": "Hand of the Protector",
      "spell_id": 315924,
      "node_id": 81501,
      "entry_id": 137854,
      "definition_id": 142608,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81501,
        "node_name": "Searing Sunlight / Hand of the Protector",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81494,
          81487
        ],
        "next": [
          81503,
          101927
        ],
        "entry_id": 137854,
        "entry_max_ranks": 1,
        "definition_id": 142608,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Hand of the Protector",
        "spell_id": 315924,
        "visible_spell_id": null,
        "icon": "ability_paladin_blessedhands",
        "icon_candidates": [
          "ability_paladin_blessedhands"
        ]
      },
      "pve_tooltip": "When you cast Word of Glory on someone other than yourself, its healing is increased by up to 100% based on the target's missing health.",
      "pvp_tooltip": "When you cast Word of Glory on someone other than yourself, its healing is increased by up to 100% based on the target's missing health.",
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
      "talent_name": "Refining Fire",
      "spell_id": 469883,
      "node_id": 81486,
      "entry_id": 102452,
      "definition_id": 107457,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81486,
        "node_name": "Refining Fire",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          110862,
          81476
        ],
        "next": [
          81474,
          81492
        ],
        "entry_id": 102452,
        "entry_max_ranks": 1,
        "definition_id": 107457,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Refining Fire",
        "spell_id": 469883,
        "visible_spell_id": null,
        "icon": "inv_everburningignition_yellow",
        "icon_candidates": [
          "inv_everburningignition_yellow"
        ]
      },
      "pve_tooltip": "Unlimited range\nEnemies struck by Avenger's Shield burn with holy fire, suffering 100% additional Radiant damage over 5 sec.",
      "pvp_tooltip": "Unlimited range\nEnemies struck by Avenger's Shield burn with holy fire, suffering 100% additional Radiant damage over 5 sec.",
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
      "talent_name": "Bulwark of Order",
      "spell_id": 209389,
      "node_id": 81499,
      "entry_id": 102468,
      "definition_id": 107473,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81499,
        "node_name": "Bulwark of Order",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81481,
          110862
        ],
        "next": [
          81506
        ],
        "entry_id": 102468,
        "entry_max_ranks": 1,
        "definition_id": 107473,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Bulwark of Order",
        "spell_id": 209389,
        "visible_spell_id": null,
        "icon": "spell_holy_pureofheart",
        "icon_candidates": [
          "spell_holy_pureofheart"
        ]
      },
      "pve_tooltip": "Avenger's Shield also shields you for 8 sec, absorbing 75% as much damage as it dealt, up to 50% of your maximum health.",
      "pvp_tooltip": "Avenger's Shield also shields you for 8 sec, absorbing 75% as much damage as it dealt, up to 50% of your maximum health.",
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
      "talent_name": "Avenging Wrath",
      "spell_id": 31884,
      "node_id": 81483,
      "entry_id": 102448,
      "definition_id": 107453,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81483,
        "node_name": "Avenging Wrath",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81481
        ],
        "next": [
          81506,
          90062,
          81612
        ],
        "entry_id": 102448,
        "entry_max_ranks": 1,
        "definition_id": 107453,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Avenging Wrath",
        "spell_id": 31884,
        "visible_spell_id": 31884,
        "icon": "spell_holy_avenginewrath",
        "icon_candidates": [
          "spell_holy_avenginewrath"
        ]
      },
      "pve_tooltip": "Instant\n2 min cooldown\nCall upon the Light to become an avatar of retribution, [causing Judgment to generate 1 additional Holy Power,][each Holy Power spent causing you to explode with Holy light for (13.5% of Attack Power) damage to nearby enemies,]increasing your damage, healing, and critical strike chance by 20% for 20 sec / Divine Wrath: 24 sec / Call of the Righteous: 15 sec.",
      "pvp_tooltip": "Instant\n2 min cooldown\nCall upon the Light to become an avatar of retribution, [causing Judgment to generate 1 additional Holy Power,][each Holy Power spent causing you to explode with Holy light for (10.26% of Attack Power) damage to nearby enemies,]increasing your damage, healing, and critical strike chance by 20% for 20 sec / Divine Wrath: 24 sec / Call of the Righteous: 15 sec.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 201,
          "end": 205,
          "old_token": "13.5",
          "new_token": "10.26",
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
          "old": "13.5",
          "new": "10.26"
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
          "simc_ap_coefficient": 0.135,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 31884,
          "source_spell_id": 326731,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.135)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            31884,
            326731
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Light of the Titans",
      "spell_id": 378405,
      "node_id": 81503,
      "entry_id": 102472,
      "definition_id": 107477,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81503,
        "node_name": "Light of the Titans / Tirion's Devotion",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81501,
          81481
        ],
        "next": [
          81612,
          81470
        ],
        "entry_id": 102472,
        "entry_max_ranks": 1,
        "definition_id": 107477,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light of the Titans",
        "spell_id": 378405,
        "visible_spell_id": null,
        "icon": "spell_paladin_lightofdawn",
        "icon_candidates": [
          "spell_paladin_lightofdawn"
        ]
      },
      "pve_tooltip": "Word of Glory heals for an additional 40% over 10 sec.\nIncreased by 200% if cast on yourself while you are afflicted by a harmful damage over time effect.",
      "pvp_tooltip": "Word of Glory heals for an additional 40% over 10 sec.\nIncreased by 200% if cast on yourself while you are afflicted by a harmful damage over time effect.",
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
          "talent_spell_id": 378405,
          "source_spell_id": 378412,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Periodic Heal (8): every 2 seconds",
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "amount_kind": "periodic",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 0.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            378405,
            378412
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266346,
              "amount_kind": "periodic",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Tirion's Devotion",
      "spell_id": 392928,
      "node_id": 81503,
      "entry_id": 125873,
      "definition_id": 130704,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81503,
        "node_name": "Light of the Titans / Tirion's Devotion",
        "node_type": "choice",
        "pos_x": 13800,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81501,
          81481
        ],
        "next": [
          81612,
          81470
        ],
        "entry_id": 125873,
        "entry_max_ranks": 1,
        "definition_id": 130704,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Tirion's Devotion",
        "spell_id": 392928,
        "visible_spell_id": null,
        "icon": "spell_holy_revivechampion",
        "icon_candidates": [
          "spell_holy_revivechampion"
        ]
      },
      "pve_tooltip": "Lay on Hands' cooldown is reduced by 1.0 sec per Holy Power spent.\n(1s cooldown)",
      "pvp_tooltip": "Lay on Hands' cooldown is reduced by 1.0 sec per Holy Power spent.\n(1s cooldown)",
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
      "talent_name": "Solace",
      "spell_id": 1245891,
      "node_id": 101927,
      "entry_id": 102451,
      "definition_id": 107456,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 101927,
        "node_name": "Solace / Instrument of the Divine",
        "node_type": "choice",
        "pos_x": 14400,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81494,
          81501
        ],
        "next": [
          81470,
          81485
        ],
        "entry_id": 102451,
        "entry_max_ranks": 1,
        "definition_id": 107456,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Solace",
        "spell_id": 1245891,
        "visible_spell_id": null,
        "icon": "spell_holy_prayerofmendingtga",
        "icon_candidates": [
          "spell_holy_prayerofmendingtga"
        ]
      },
      "pve_tooltip": "Unlimited range\nConsecration heals you for 375% of the damage it deals.",
      "pvp_tooltip": "Unlimited range\nConsecration heals you for 375% of the damage it deals.",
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
      "talent_name": "Instrument of the Divine",
      "spell_id": 1277162,
      "node_id": 101927,
      "entry_id": 102454,
      "definition_id": 107459,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 101927,
        "node_name": "Solace / Instrument of the Divine",
        "node_type": "choice",
        "pos_x": 14400,
        "pos_y": 3900,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81494,
          81501
        ],
        "next": [
          81470,
          81485
        ],
        "entry_id": 102454,
        "entry_max_ranks": 1,
        "definition_id": 107459,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Instrument of the Divine",
        "spell_id": 1277162,
        "visible_spell_id": null,
        "icon": "ability_priest_archangel",
        "icon_candidates": [
          "ability_priest_archangel"
        ]
      },
      "pve_tooltip": "Shield of the Righteous consumes up to 2 more Holy Power and deals 50% increased damage for each additional Holy Power consumed.",
      "pvp_tooltip": "Shield of the Righteous consumes up to 2 more Holy Power and deals 50% increased damage for each additional Holy Power consumed.",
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
      "talent_name": "Tyr's Enforcer",
      "spell_id": 378285,
      "node_id": 81474,
      "entry_id": 102437,
      "definition_id": 107442,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81474,
        "node_name": "Tyr's Enforcer",
        "node_type": "single",
        "pos_x": 11400,
        "pos_y": 4500,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81486
        ],
        "next": [
          101928,
          81493
        ],
        "entry_id": 102437,
        "entry_max_ranks": 2,
        "definition_id": 107442,
        "entry_index": 0,
        "entry_type": "passive",
        "talent_name": "Tyr's Enforcer",
        "spell_id": 378285,
        "visible_spell_id": null,
        "icon": "spell_holy_persecution",
        "icon_candidates": [
          "spell_holy_persecution"
        ]
      },
      "pve_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (24% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
      "pvp_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (18.24% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 68,
          "end": 70,
          "old_token": "24",
          "new_token": "18.24",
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
          "old": "24",
          "new": "18.24"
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
          "simc_ap_coefficient": 0.12,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 378285,
          "source_spell_id": 378286,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.12)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            378285,
            378286
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "rank_tooltips": [
        {
          "rank": 1,
          "pve_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (12% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
          "pvp_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (9.12% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 68,
              "end": 70,
              "old_token": "12",
              "new_token": "9.12",
              "kind": "attack_power_coefficient",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (24% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
          "pvp_tooltip": "Your Avenger's Shield is imbued with holy fire, causing it to deal (18.24% of Attack Power) Holy damage to all enemies within 5 yards of each target hit.",
          "tooltip_changed": true,
          "changes": [
            {
              "start": 68,
              "end": 70,
              "old_token": "24",
              "new_token": "18.24",
              "kind": "attack_power_coefficient",
              "effect_indexes": [
                1
              ]
            }
          ],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Undying Embers",
      "spell_id": 1244019,
      "node_id": 81492,
      "entry_id": 102459,
      "definition_id": 107464,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81492,
        "node_name": "Undying Embers",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81486
        ],
        "next": [
          101928
        ],
        "entry_id": 102459,
        "entry_max_ranks": 1,
        "definition_id": 107464,
        "entry_index": 0,
        "entry_type": "passive",
        "talent_name": "Undying Embers",
        "spell_id": 1244019,
        "visible_spell_id": null,
        "icon": "inv_achievement_dungeon_darkflamecleft",
        "icon_candidates": [
          "inv_achievement_dungeon_darkflamecleft"
        ]
      },
      "pve_tooltip": "Unlimited range\nYou are healed for at least 125% of the damage dealt by Refining Fire, increasing to a maximum of 300% as your health decreases.",
      "pvp_tooltip": "Unlimited range\nYou are healed for at least 125% of the damage dealt by Refining Fire, increasing to a maximum of 300% as your health decreases.",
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
      "talent_name": "Relentless Inquisitor",
      "spell_id": 383388,
      "node_id": 81506,
      "entry_id": 102475,
      "definition_id": 107480,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81506,
        "node_name": "Relentless Inquisitor",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81499,
          81483
        ],
        "next": [
          81490,
          101928
        ],
        "entry_id": 102475,
        "entry_max_ranks": 1,
        "definition_id": 107480,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Relentless Inquisitor",
        "spell_id": 383388,
        "visible_spell_id": null,
        "icon": "spell_holy_mindvision",
        "icon_candidates": [
          "spell_holy_mindvision"
        ]
      },
      "pve_tooltip": "Your haste is increased by 5%.",
      "pvp_tooltip": "Your haste is increased by 5%.",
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
      "talent_name": "Improved Ardent Defender",
      "spell_id": 393114,
      "node_id": 90062,
      "entry_id": 111887,
      "definition_id": 116892,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 90062,
        "node_name": "Improved Ardent Defender / Seal of Reprisal",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81483
        ],
        "next": [
          81490
        ],
        "entry_id": 111887,
        "entry_max_ranks": 1,
        "definition_id": 116892,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Improved Ardent Defender",
        "spell_id": 393114,
        "visible_spell_id": null,
        "icon": "spell_holy_ardentdefender",
        "icon_candidates": [
          "spell_holy_ardentdefender"
        ]
      },
      "pve_tooltip": "Ardent Defender increases your maximum health by 20% for its duration, and its effect is no longer canceled when you take fatal damage.",
      "pvp_tooltip": "Ardent Defender increases your maximum health by 20% for its duration, and its effect is no longer canceled when you take fatal damage.",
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
      "talent_name": "Seal of Reprisal",
      "spell_id": 377053,
      "node_id": 90062,
      "entry_id": 137855,
      "definition_id": 142609,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 90062,
        "node_name": "Improved Ardent Defender / Seal of Reprisal",
        "node_type": "choice",
        "pos_x": 13200,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81483
        ],
        "next": [
          81490
        ],
        "entry_id": 137855,
        "entry_max_ranks": 1,
        "definition_id": 142609,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Seal of Reprisal",
        "spell_id": 377053,
        "visible_spell_id": null,
        "icon": "spell_holy_sealoffury",
        "icon_candidates": [
          "spell_holy_sealoffury"
        ]
      },
      "pve_tooltip": "Your [Blessed Hammer] [Hammer of the Righteous / Crusader Strike] causes enemies struck to deal 10% reduced damage to you for 8 sec.",
      "pvp_tooltip": "Your [Blessed Hammer] [Hammer of the Righteous / Crusader Strike] causes enemies struck to deal 10% reduced damage to you for 8 sec.",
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
      "talent_name": "Crusader's Judgment",
      "spell_id": 204023,
      "node_id": 81612,
      "entry_id": 102600,
      "definition_id": 107605,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81612,
        "node_name": "Crusader's Judgment",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81483,
          81503
        ],
        "next": [
          81490,
          81488
        ],
        "entry_id": 102600,
        "entry_max_ranks": 1,
        "definition_id": 107605,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Crusader's Judgment",
        "spell_id": 204023,
        "visible_spell_id": null,
        "icon": "ability_paladin_enlightenedjudgements",
        "icon_candidates": [
          "ability_paladin_enlightenedjudgements"
        ]
      },
      "pve_tooltip": "Judgment now has 2 charges, and Grand Crusader now also reduces the cooldown of Judgment by 3 sec.",
      "pvp_tooltip": "Judgment now has 2 charges, and Grand Crusader now also reduces the cooldown of Judgment by 3 sec.",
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
      "talent_name": "Vision of Sanctity",
      "spell_id": 1245354,
      "node_id": 81470,
      "entry_id": 102432,
      "definition_id": 107437,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81470,
        "node_name": "Vision of Sanctity",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 4500,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          101927,
          81503
        ],
        "next": [
          81488
        ],
        "entry_id": 102432,
        "entry_max_ranks": 1,
        "definition_id": 107437,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Vision of Sanctity",
        "spell_id": 1245354,
        "visible_spell_id": null,
        "icon": "ability_racial_orbitalstrike",
        "icon_candidates": [
          "ability_racial_orbitalstrike"
        ]
      },
      "pve_tooltip": "Unlimited range\nConsecration deals 100% increased damage when it strikes a single target.",
      "pvp_tooltip": "Unlimited range\nConsecration deals 100% increased damage when it strikes a single target.",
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
      "talent_name": "Consecration in Flame",
      "spell_id": 379022,
      "node_id": 81485,
      "entry_id": 102450,
      "definition_id": 107449,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81485,
        "node_name": "Consecration in Flame",
        "node_type": "single",
        "pos_x": 15000,
        "pos_y": 4500,
        "max_ranks": 2,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          101927
        ],
        "next": [
          81488,
          81498
        ],
        "entry_id": 102450,
        "entry_max_ranks": 2,
        "definition_id": 107449,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Consecration in Flame",
        "spell_id": 379022,
        "visible_spell_id": null,
        "icon": "spell_fire_sealoffire",
        "icon_candidates": [
          "spell_fire_sealoffire"
        ]
      },
      "pve_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
      "pvp_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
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
          "pve_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
          "pvp_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
          "pvp_tooltip": "Consecration lasts 2 sec longer and its damage is increased by 15%.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Soaring Shield",
      "spell_id": 378457,
      "node_id": 101928,
      "entry_id": 102434,
      "definition_id": 107439,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 101928,
        "node_name": "Soaring Shield / Focused Enmity",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81492,
          81506,
          81474
        ],
        "next": [
          81493,
          81482
        ],
        "entry_id": 102434,
        "entry_max_ranks": 1,
        "definition_id": 107439,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Soaring Shield",
        "spell_id": 378457,
        "visible_spell_id": null,
        "icon": "spell_burningbladeshaman_lavaslash",
        "icon_candidates": [
          "spell_burningbladeshaman_lavaslash"
        ]
      },
      "pve_tooltip": "Avenger's Shield jumps to 2 additional targets.",
      "pvp_tooltip": "Avenger's Shield jumps to 2 additional targets.",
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
      "talent_name": "Focused Enmity",
      "spell_id": 378845,
      "node_id": 101928,
      "entry_id": 137856,
      "definition_id": 142610,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 101928,
        "node_name": "Soaring Shield / Focused Enmity",
        "node_type": "choice",
        "pos_x": 12000,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81492,
          81506,
          81474
        ],
        "next": [
          81493,
          81482
        ],
        "entry_id": 137856,
        "entry_max_ranks": 1,
        "definition_id": 142610,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Focused Enmity",
        "spell_id": 378845,
        "visible_spell_id": null,
        "icon": "ability_priest_flashoflight",
        "icon_candidates": [
          "ability_priest_flashoflight"
        ]
      },
      "pve_tooltip": "When Avenger's Shield strikes a single enemy, it deals 100% additional Holy damage.",
      "pvp_tooltip": "When Avenger's Shield strikes a single enemy, it deals 100% additional Holy damage.",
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
      "talent_name": "Guardian of Ancient Kings",
      "spell_id": 86659,
      "node_id": 81490,
      "entry_id": 102456,
      "definition_id": 107461,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81490,
        "node_name": "Guardian of Ancient Kings",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          90062,
          81612,
          81506
        ],
        "next": [
          81484,
          103877,
          81497
        ],
        "entry_id": 102456,
        "entry_max_ranks": 1,
        "definition_id": 107461,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Guardian of Ancient Kings",
        "spell_id": 86659,
        "visible_spell_id": null,
        "icon": "spell_holy_heroism",
        "icon_candidates": [
          "spell_holy_heroism"
        ]
      },
      "pve_tooltip": "30 yd range\nInstant\n3 min cooldown\n1 Charge\nEmpowers you with the spirit of ancient kings, reducing all damage you take by 50% for 8 sec.",
      "pvp_tooltip": "30 yd range\nInstant\n3 min cooldown\n1 Charge\nEmpowers you with the spirit of ancient kings, reducing all damage you take by 50% for 8 sec.",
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
      "talent_name": "Sanctuary",
      "spell_id": 379021,
      "node_id": 81488,
      "entry_id": 137858,
      "definition_id": 142612,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81488,
        "node_name": "Sanctuary",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 5100,
        "max_ranks": 1,
        "required_points": 8,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81485,
          81470,
          81612
        ],
        "next": [
          81498,
          81471
        ],
        "entry_id": 137858,
        "entry_max_ranks": 1,
        "definition_id": 142612,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sanctuary",
        "spell_id": 379021,
        "visible_spell_id": null,
        "icon": "spell_holy_innerfire",
        "icon_candidates": [
          "spell_holy_innerfire"
        ]
      },
      "pve_tooltip": "While in your Consecration and for 4.0 sec after leaving it, your damage taken is reduced by 5%.",
      "pvp_tooltip": "While in your Consecration and for 4.0 sec after leaving it, your damage taken is reduced by 5%.",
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
      "talent_name": "Strength in Adversity",
      "spell_id": 393071,
      "node_id": 81493,
      "entry_id": 102461,
      "definition_id": 107466,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81493,
        "node_name": "Strength in Adversity / Crusader's Resolve",
        "node_type": "choice",
        "pos_x": 11400,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          101928,
          81474
        ],
        "next": [
          81482,
          81505
        ],
        "entry_id": 102461,
        "entry_max_ranks": 1,
        "definition_id": 107466,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Strength in Adversity",
        "spell_id": 393071,
        "visible_spell_id": null,
        "icon": "spell_holy_weaponmastery",
        "icon_candidates": [
          "spell_holy_weaponmastery"
        ]
      },
      "pve_tooltip": "For each target hit by Avenger's Shield, gain 3% parry for 15 sec.",
      "pvp_tooltip": "For each target hit by Avenger's Shield, gain 3% parry for 15 sec.",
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
      "talent_name": "Crusader's Resolve",
      "spell_id": 380188,
      "node_id": 81493,
      "entry_id": 102460,
      "definition_id": 107465,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81493,
        "node_name": "Strength in Adversity / Crusader's Resolve",
        "node_type": "choice",
        "pos_x": 11400,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          101928,
          81474
        ],
        "next": [
          81482,
          81505
        ],
        "entry_id": 102460,
        "entry_max_ranks": 1,
        "definition_id": 107465,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Crusader's Resolve",
        "spell_id": 380188,
        "visible_spell_id": null,
        "icon": "ability_priest_angelicbulwark",
        "icon_candidates": [
          "ability_priest_angelicbulwark"
        ]
      },
      "pve_tooltip": "Enemies hit by Avenger's Shield deal 10% reduced melee damage to you for 10 sec.",
      "pvp_tooltip": "Enemies hit by Avenger's Shield deal 10% reduced melee damage to you for 10 sec.",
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
      "talent_name": "Gift of the Golden Val'kyr",
      "spell_id": 378279,
      "node_id": 81484,
      "entry_id": 102449,
      "definition_id": 107454,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81484,
        "node_name": "Gift of the Golden Val'kyr",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81490
        ],
        "next": [
          81482,
          81497,
          81491
        ],
        "entry_id": 102449,
        "entry_max_ranks": 1,
        "definition_id": 107454,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Gift of the Golden Val'kyr",
        "spell_id": 378279,
        "visible_spell_id": null,
        "icon": "inv_valkiergoldpet",
        "icon_candidates": [
          "inv_valkiergoldpet"
        ]
      },
      "pve_tooltip": "Each enemy hit by Avenger's Shield reduces the remaining cooldown on Guardian of Ancient Kings by 1.0 sec.\nWhen you drop below 30% health, you become infused with Guardian of Ancient Kings for 4 sec. This cannot occur again for 45 sec.",
      "pvp_tooltip": "Each enemy hit by Avenger's Shield reduces the remaining cooldown on Guardian of Ancient Kings by 1.0 sec.\nWhen you drop below 30% health, you become infused with Guardian of Ancient Kings for 4 sec. This cannot occur again for 45 sec.",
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
      "talent_name": "Empyrean Authority",
      "spell_id": 1246481,
      "node_id": 103877,
      "entry_id": 128278,
      "definition_id": 133085,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 103877,
        "node_name": "Empyrean Authority",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81490
        ],
        "next": [
          81497,
          81471,
          81504
        ],
        "entry_id": 128278,
        "entry_max_ranks": 1,
        "definition_id": 133085,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Empyrean Authority",
        "spell_id": 1246481,
        "visible_spell_id": null,
        "icon": "ability_paladin_empoweredsealsrighteous",
        "icon_candidates": [
          "ability_paladin_empoweredsealsrighteous"
        ]
      },
      "pve_tooltip": "Guardian of Ancient Kings has 1 additional charge.",
      "pvp_tooltip": "Guardian of Ancient Kings has 1 additional charge.",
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
      "talent_name": "Seal of Charity",
      "spell_id": 384815,
      "node_id": 81498,
      "entry_id": 102467,
      "definition_id": 107472,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81498,
        "node_name": "Seal of Charity",
        "node_type": "single",
        "pos_x": 15000,
        "pos_y": 5700,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81488,
          81485
        ],
        "next": [
          81471,
          81477
        ],
        "entry_id": 102467,
        "entry_max_ranks": 1,
        "definition_id": 107472,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Seal of Charity",
        "spell_id": 384815,
        "visible_spell_id": null,
        "icon": "spell_priest_power-word",
        "icon_candidates": [
          "spell_priest_power-word",
          "spell_priest_power_word"
        ]
      },
      "pve_tooltip": "When you cast Word of Glory on someone other than yourself, you are also healed for 100% of the amount healed.",
      "pvp_tooltip": "When you cast Word of Glory on someone other than yourself, you are also healed for 100% of the amount healed.",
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
      "talent_name": "Ferren Marcus's Fervor",
      "spell_id": 378762,
      "node_id": 81482,
      "entry_id": 102446,
      "definition_id": 107451,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81482,
        "node_name": "Ferren Marcus's Fervor",
        "node_type": "single",
        "pos_x": 12000,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81484,
          101928,
          81493
        ],
        "next": [
          81505,
          81491
        ],
        "entry_id": 102446,
        "entry_max_ranks": 2,
        "definition_id": 107451,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Ferren Marcus's Fervor",
        "spell_id": 378762,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofwrath",
        "icon_candidates": [
          "spell_holy_sealofwrath"
        ]
      },
      "pve_tooltip": "Avenger's Shield deals 20% increased damage to its primary target.",
      "pvp_tooltip": "Avenger's Shield deals 20% increased damage to its primary target.",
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
          "pve_tooltip": "Avenger's Shield deals 10% increased damage to its primary target.",
          "pvp_tooltip": "Avenger's Shield deals 10% increased damage to its primary target.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Avenger's Shield deals 20% increased damage to its primary target.",
          "pvp_tooltip": "Avenger's Shield deals 20% increased damage to its primary target.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Sentinel",
      "spell_id": 389539,
      "node_id": 81497,
      "entry_id": 102466,
      "definition_id": 107471,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81497,
        "node_name": "Sentinel",
        "node_type": "single",
        "pos_x": 13200,
        "pos_y": 6300,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81490,
          103877,
          81484
        ],
        "next": [
          81491,
          81504
        ],
        "entry_id": 102466,
        "entry_max_ranks": 1,
        "definition_id": 107471,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Sentinel",
        "spell_id": 389539,
        "visible_spell_id": null,
        "icon": "spell_holy_holynova",
        "icon_candidates": [
          "spell_holy_holynova"
        ]
      },
      "pve_tooltip": "Instant\n2 min cooldown\nCall upon the Light and gain 15 stacks of Divine Resolve, increasing your maximum health by 1% and reducing your damage taken by 2% per stack for 20 sec. After 5.0 sec, you will begin to lose 1 stack per second, but each 3 Holy Power spent will delay the loss of your next stack by 1 sec.\nWhile active, your damage and healing are increased by 10%, and critical strike chance is increased by 10%.",
      "pvp_tooltip": "Instant\n2 min cooldown\nCall upon the Light and gain 15 stacks of Divine Resolve, increasing your maximum health by 1% and reducing your damage taken by 2% per stack for 20 sec. After 5.0 sec, you will begin to lose 1 stack per second, but each 3 Holy Power spent will delay the loss of your next stack by 1 sec.\nWhile active, your damage and healing are increased by 10%, and critical strike chance is increased by 10%.",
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
          "old": 13.5,
          "new": 10.26,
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
          "simc_ap_coefficient": 0.135,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 389539,
          "source_spell_id": 326731,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.135)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            389539,
            53376,
            31884,
            326731
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Zealot's Paragon",
      "spell_id": 391142,
      "node_id": 81471,
      "entry_id": 102433,
      "definition_id": 107438,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81471,
        "node_name": "Zealot's Paragon",
        "node_type": "single",
        "pos_x": 14400,
        "pos_y": 6300,
        "max_ranks": 2,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          103877,
          81498,
          81488
        ],
        "next": [
          81504,
          81477
        ],
        "entry_id": 102433,
        "entry_max_ranks": 2,
        "definition_id": 107438,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Zealot's Paragon",
        "spell_id": 391142,
        "visible_spell_id": null,
        "icon": "ability_paladin_conviction",
        "icon_candidates": [
          "ability_paladin_conviction"
        ]
      },
      "pve_tooltip": "Hammer of Wrath and Judgment deal 10% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 1 sec.",
      "pvp_tooltip": "Hammer of Wrath and Judgment deal 10% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 1 sec.",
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
          "pve_tooltip": "Hammer of Wrath and Judgment deal 5% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 0.5 sec.",
          "pvp_tooltip": "Hammer of Wrath and Judgment deal 5% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 0.5 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Hammer of Wrath and Judgment deal 10% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 1 sec.",
          "pvp_tooltip": "Hammer of Wrath and Judgment deal 10% additional damage and extend the duration of [Echo: Crusade] [Avenging Crusader] [Sentinel / Avenging Wrath] by 1 sec.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Sweeping Verdict",
      "spell_id": 1246488,
      "node_id": 81505,
      "entry_id": 102474,
      "definition_id": 107479,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81505,
        "node_name": "Sweeping Verdict / Adjudication",
        "node_type": "choice",
        "pos_x": 11400,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81482,
          81493
        ],
        "next": [],
        "entry_id": 102474,
        "entry_max_ranks": 1,
        "definition_id": 107479,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sweeping Verdict",
        "spell_id": 1246488,
        "visible_spell_id": null,
        "icon": "spell_paladin_lightshammer",
        "icon_candidates": [
          "spell_paladin_lightshammer"
        ]
      },
      "pve_tooltip": "Judgment chains to 2 additional targets at 50% effectiveness.",
      "pvp_tooltip": "Judgment chains to 2 additional targets at 50% effectiveness.",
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
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.2375,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "RUNTIME",
          "talent_spell_id": 1246488,
          "source_spell_id": 1241413,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy | Attributes: Chain from Initial Target (7), Enforce Line of Sight To Chain Targets (16) (AP mod: 1.2375)",
          "base_value": null,
          "spell_pvp_multiplier": 1.3,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1246488,
            1241413
          ],
          "dependency_relations": [
            "triggered_by_reverse"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Adjudication",
      "spell_id": 1277005,
      "node_id": 81505,
      "entry_id": 136732,
      "definition_id": 141504,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81505,
        "node_name": "Sweeping Verdict / Adjudication",
        "node_type": "choice",
        "pos_x": 11400,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81482,
          81493
        ],
        "next": [],
        "entry_id": 136732,
        "entry_max_ranks": 1,
        "definition_id": 141504,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Adjudication",
        "spell_id": 1277005,
        "visible_spell_id": null,
        "icon": "inv_mace_2h_draenorraid_d_03",
        "icon_candidates": [
          "inv_mace_2h_draenorraid_d_03"
        ]
      },
      "pve_tooltip": "Judgment causes its primary target's successful melee attacks against you to grant a Physical absorb shield for 20% of the damage dealt. Limit 1.",
      "pvp_tooltip": "Judgment causes its primary target's successful melee attacks against you to grant a Physical absorb shield for 20% of the damage dealt. Limit 1.",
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
      "talent_name": "Bulwark of Righteous Fury",
      "spell_id": 386653,
      "node_id": 81491,
      "entry_id": 102457,
      "definition_id": 107462,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81491,
        "node_name": "Bulwark of Righteous Fury",
        "node_type": "single",
        "pos_x": 12600,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81497,
          81484,
          81482
        ],
        "next": [],
        "entry_id": 102457,
        "entry_max_ranks": 1,
        "definition_id": 107462,
        "entry_index": 0,
        "entry_type": "passive",
        "talent_name": "Bulwark of Righteous Fury",
        "spell_id": 386653,
        "visible_spell_id": null,
        "icon": "spell_holy_sealofrighteousness",
        "icon_candidates": [
          "spell_holy_sealofrighteousness"
        ]
      },
      "pve_tooltip": "Avenger's Shield increases the damage of your next Shield of the Righteous by 10% for each target hit by Avenger's Shield, stacking up to 5 times, and increases its radius by 6 yds.",
      "pvp_tooltip": "Avenger's Shield increases the damage of your next Shield of the Righteous by 10% for each target hit by Avenger's Shield, stacking up to 5 times, and increases its radius by 6 yds.",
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
      "talent_name": "Final Stand",
      "spell_id": 204077,
      "node_id": 81504,
      "entry_id": 102473,
      "definition_id": 107478,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81504,
        "node_name": "Final Stand",
        "node_type": "single",
        "pos_x": 13800,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81471,
          81497,
          103877
        ],
        "next": [],
        "entry_id": 102473,
        "entry_max_ranks": 1,
        "definition_id": 107478,
        "entry_index": 400,
        "entry_type": "passive",
        "talent_name": "Final Stand",
        "spell_id": 204077,
        "visible_spell_id": null,
        "icon": "spell_holy_crusade",
        "icon_candidates": [
          "spell_holy_crusade"
        ]
      },
      "pve_tooltip": "During Divine Shield, all targets within 15 yds are taunted.",
      "pvp_tooltip": "During Divine Shield, all targets within 15 yds are taunted.",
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
      "talent_name": "Righteous Protector",
      "spell_id": 204074,
      "node_id": 81477,
      "entry_id": 102440,
      "definition_id": 107445,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 81477,
        "node_name": "Righteous Protector",
        "node_type": "single",
        "pos_x": 15000,
        "pos_y": 6900,
        "max_ranks": 1,
        "required_points": 20,
        "entry_node": false,
        "free_node": false,
        "prev": [
          81471,
          81498
        ],
        "next": [],
        "entry_id": 102440,
        "entry_max_ranks": 1,
        "definition_id": 107445,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Righteous Protector",
        "spell_id": 204074,
        "visible_spell_id": null,
        "icon": "ability_paladin_shieldofthetemplar",
        "icon_candidates": [
          "ability_paladin_shieldofthetemplar"
        ]
      },
      "pve_tooltip": "Avenging Wrath and Sentinel have 50% reduced cooldown and 40% reduced duration.",
      "pvp_tooltip": "Avenging Wrath and Sentinel have 33.33% reduced cooldown and 26.664% reduced duration.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 58,
          "end": 60,
          "old_token": "40",
          "new_token": "26.664",
          "kind": "percent_value",
          "effect_indexes": [
            2
          ]
        },
        {
          "start": 33,
          "end": 35,
          "old_token": "50",
          "new_token": "33.33",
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
          "new": "33.33"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "40",
          "new": "26.664"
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
          "talent_spell_id": 204074,
          "source_spell_id": 204074,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Duration (1)",
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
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
          "talent_spell_id": 204074,
          "source_spell_id": 204074,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Cooldown (11)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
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
      "talent_name": "Glory of the Vanguard",
      "spell_id": 1267203,
      "node_id": 110418,
      "entry_id": 137022,
      "definition_id": 141785,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110418,
        "node_name": "Glory of the Vanguard / Glory of the Vanguard / Glory of the Vanguard",
        "node_type": "tiered",
        "pos_x": 13200,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137022,
        "entry_max_ranks": 1,
        "definition_id": 141785,
        "entry_index": 0,
        "entry_type": "tierrank",
        "talent_name": "Glory of the Vanguard",
        "spell_id": 1267203,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_paladin_gloryofthevanguard",
        "icon_candidates": [
          "inv12_apextalent_paladin_gloryofthevanguard"
        ]
      },
      "pve_tooltip": "Judgment has a chance to grant you Vanguard, causing your next Avenger's Shield to leave an echoing bolt of light in a line between you and the initial target, piercing any enemies for up to 150% of the initial damage dealt.\nDamage reduced against secondary targets.",
      "pvp_tooltip": "Judgment has a chance to grant you Vanguard, causing your next Avenger's Shield to leave an echoing bolt of light in a line between you and the initial target, piercing any enemies for up to 150% of the initial damage dealt.\nDamage reduced against secondary targets.",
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
      "talent_name": "Glory of the Vanguard",
      "spell_id": 1267211,
      "node_id": 110418,
      "entry_id": 137021,
      "definition_id": 141784,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110418,
        "node_name": "Glory of the Vanguard / Glory of the Vanguard / Glory of the Vanguard",
        "node_type": "tiered",
        "pos_x": 13200,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137021,
        "entry_max_ranks": 2,
        "definition_id": 141784,
        "entry_index": 100,
        "entry_type": "tierrank",
        "talent_name": "Glory of the Vanguard",
        "spell_id": 1267211,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_paladin_gloryofthevanguard",
        "icon_candidates": [
          "inv12_apextalent_paladin_gloryofthevanguard"
        ]
      },
      "pve_tooltip": "Judgment deals 40% increased damage. When you consume Vanguard you gain 3 Holy Power.",
      "pvp_tooltip": "Judgment deals 40% increased damage. When you consume Vanguard you gain 3 Holy Power.",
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
          "pve_tooltip": "Judgment deals 20% increased damage. When you consume Vanguard you gain 1 Holy Power.",
          "pvp_tooltip": "Judgment deals 20% increased damage. When you consume Vanguard you gain 1 Holy Power.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        },
        {
          "rank": 2,
          "pve_tooltip": "Judgment deals 40% increased damage. When you consume Vanguard you gain 3 Holy Power.",
          "pvp_tooltip": "Judgment deals 40% increased damage. When you consume Vanguard you gain 3 Holy Power.",
          "tooltip_changed": false,
          "changes": [],
          "source": "simc_exact_build_trait_rank",
          "build": "12.1.7.71319"
        }
      ],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Glory of the Vanguard",
      "spell_id": 1267215,
      "node_id": 110418,
      "entry_id": 137020,
      "definition_id": 141783,
      "tree_type": "spec",
      "hero_tree": null,
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "spec",
        "hero_tree": null,
        "subtree_id": null,
        "node_id": 110418,
        "node_name": "Glory of the Vanguard / Glory of the Vanguard / Glory of the Vanguard",
        "node_type": "tiered",
        "pos_x": 13200,
        "pos_y": 7650,
        "max_ranks": 4,
        "required_points": 20,
        "entry_node": true,
        "free_node": false,
        "prev": [],
        "next": [],
        "entry_id": 137020,
        "entry_max_ranks": 1,
        "definition_id": 141783,
        "entry_index": 200,
        "entry_type": "tierrank",
        "talent_name": "Glory of the Vanguard",
        "spell_id": 1267215,
        "visible_spell_id": null,
        "icon": "inv12_apextalent_paladin_gloryofthevanguard",
        "icon_candidates": [
          "inv12_apextalent_paladin_gloryofthevanguard"
        ]
      },
      "pve_tooltip": "Your next cast of Shield of the Righteous after Vanguard deals 100% additional damage to your primary target and causes light to refract onto 4 other targets for (500% of Attack Power) Holy damage.\nDuring Avenging Wrath your Avenger's Shield always benefits from Vanguard.",
      "pvp_tooltip": "Your next cast of Shield of the Righteous after Vanguard deals 50% additional damage to your primary target and causes light to refract onto 4 other targets for (380% of Attack Power) Holy damage.\nDuring Avenging Wrath your Avenger's Shield always benefits from Vanguard.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 63,
          "end": 66,
          "old_token": "100",
          "new_token": "50",
          "kind": "percent_value",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 163,
          "end": 166,
          "old_token": "500",
          "new_token": "380",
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
          "kind": "percent_value",
          "old": "100",
          "new": "50"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "500",
          "new": "380"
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
          "talent_spell_id": 1267215,
          "source_spell_id": 1269179,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 50.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1267215,
            1269179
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
          "simc_ap_coefficient": 5.0,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1267215,
          "source_spell_id": 1269224,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 5)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1267215,
            1269224
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Light's Guidance",
      "spell_id": 427445,
      "node_id": 95180,
      "entry_id": 117813,
      "definition_id": 122825,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95180,
        "node_name": "Light's Guidance",
        "node_type": "single",
        "pos_x": 16200,
        "pos_y": 900,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          95187,
          109747,
          95183,
          95177
        ],
        "entry_id": 117813,
        "entry_max_ranks": 1,
        "definition_id": 122825,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light's Guidance",
        "spell_id": 427445,
        "visible_spell_id": null,
        "icon": "ability_paladin_longarmofthelaw",
        "icon_candidates": [
          "ability_paladin_longarmofthelaw"
        ]
      },
      "pve_tooltip": "Divine Toll is replaced with Hammer of Light for 20 sec after it is cast.\nHammer of Light:\nHammer down your enemy with the power of the Light, dealing (1045.16% of Attack Power) Holy damage and (522% of Attack Power) Holy damage up to 7 nearby enemies.\nAdditionally, calls down Empyrean Hammers from the sky to strike 3 nearby enemies for (52.136% of Attack Power) Holy damage each.\nCosts 5 Holy Power.",
      "pvp_tooltip": "Divine Toll is replaced with Hammer of Light for 20 sec after it is cast.\nHammer of Light:\nHammer down your enemy with the power of the Light, dealing (302.4777% of Attack Power) Holy damage and (188.8387% of Attack Power) Holy damage up to 7 nearby enemies.\nAdditionally, calls down Empyrean Hammers from the sky to strike 3 nearby enemies for (39.6234% of Attack Power) Holy damage each.\nCosts 5 Holy Power.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 152,
          "end": 159,
          "old_token": "1045.16",
          "new_token": "302.4777",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 195,
          "end": 198,
          "old_token": "522",
          "new_token": "188.8387",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 340,
          "end": 346,
          "old_token": "52.136",
          "new_token": "39.6234",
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
          "old": "1045.16",
          "new": "302.4777"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "522",
          "new": "188.8387"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "52.136",
          "new": "39.6234"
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
          "simc_ap_coefficient": 10.4516,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 427445,
          "source_spell_id": 427453,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 10.4516)",
          "base_value": null,
          "spell_pvp_multiplier": 0.544,
          "amount_kind": "direct",
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.289408,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            427445,
            427453
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1339340,
              "amount_kind": "direct",
              "value_pct": -30.0,
              "factor": 0.7,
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
          "simc_ap_coefficient": 5.22,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 427445,
          "source_spell_id": 429826,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 5.22)",
          "base_value": null,
          "spell_pvp_multiplier": 0.68,
          "amount_kind": "direct",
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.36175999999999997,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            427445,
            427453,
            429826
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            },
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1339340,
              "amount_kind": "direct",
              "value_pct": -30.0,
              "factor": 0.7,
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
          "simc_ap_coefficient": 0.52136,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 427445,
          "source_spell_id": 431398,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.52136)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            427445,
            427453,
            431398
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "render_effect_count": 3,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Zealous Vindication",
      "spell_id": 431463,
      "node_id": 95183,
      "entry_id": 117816,
      "definition_id": 122828,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95183,
        "node_name": "Zealous Vindication",
        "node_type": "single",
        "pos_x": 15300,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95180
        ],
        "next": [
          95179
        ],
        "entry_id": 117816,
        "entry_max_ranks": 1,
        "definition_id": 122828,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Zealous Vindication",
        "spell_id": 431463,
        "visible_spell_id": null,
        "icon": "spell_holy_surgeoflight",
        "icon_candidates": [
          "spell_holy_surgeoflight"
        ]
      },
      "pve_tooltip": "Hammer of Light instantly calls down 2 Empyrean Hammers on your target when it is cast.",
      "pvp_tooltip": "Hammer of Light instantly calls down 2 Empyrean Hammers on your target when it is cast.",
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
      "talent_name": "Shake the Heavens",
      "spell_id": 431533,
      "node_id": 95187,
      "entry_id": 117823,
      "definition_id": 122835,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95187,
        "node_name": "Shake the Heavens",
        "node_type": "single",
        "pos_x": 15900,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95180
        ],
        "next": [
          95178
        ],
        "entry_id": 117823,
        "entry_max_ranks": 1,
        "definition_id": 122835,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Shake the Heavens",
        "spell_id": 431533,
        "visible_spell_id": null,
        "icon": "ability_priest_holybolts01",
        "icon_candidates": [
          "ability_priest_holybolts01"
        ]
      },
      "pve_tooltip": "After casting Hammer of Light, you call down an Empyrean Hammer on a nearby target every 2 sec, for 8 sec.",
      "pvp_tooltip": "After casting Hammer of Light, you call down an Empyrean Hammer on a nearby target every 2 sec, for 8 sec.",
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
      "talent_name": "Wrathful Descent",
      "spell_id": 431551,
      "node_id": 95177,
      "entry_id": 117810,
      "definition_id": 122822,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95177,
        "node_name": "Wrathful Descent",
        "node_type": "single",
        "pos_x": 16500,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95180
        ],
        "next": [
          95181
        ],
        "entry_id": 117810,
        "entry_max_ranks": 1,
        "definition_id": 122822,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Wrathful Descent",
        "spell_id": 431551,
        "visible_spell_id": null,
        "icon": "ability_paladin_intercession",
        "icon_candidates": [
          "ability_paladin_intercession"
        ]
      },
      "pve_tooltip": "When Empyrean Hammer critically strikes, 50% of its damage is dealt to nearby enemies.\nEnemies hit by this effect deal 5% reduced damage to you for 8 sec.",
      "pvp_tooltip": "When Empyrean Hammer critically strikes, 50% of its damage is dealt to nearby enemies.\nEnemies hit by this effect deal 5% reduced damage to you for 8 sec.",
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
      "talent_name": "Divine Hammer",
      "spell_id": 432929,
      "node_id": 109747,
      "entry_id": 136005,
      "definition_id": 140760,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 109747,
        "node_name": "Divine Hammer",
        "node_type": "single",
        "pos_x": 17100,
        "pos_y": 1500,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95180
        ],
        "next": [
          109746
        ],
        "entry_id": 136005,
        "entry_max_ranks": 1,
        "definition_id": 140760,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Hammer",
        "spell_id": 432929,
        "visible_spell_id": null,
        "icon": "classicon_paladin",
        "icon_candidates": [
          "classicon_paladin"
        ]
      },
      "pve_tooltip": "Divine Toll summons Divine Hammers that spin around you for 8 sec.\nDivine Hammer\nStrikes all enemies nearby for [Burning Crusade: [(144% of Attack Power)% * 1.05] Radiant / (144% of Attack Power)% Holy] damage every 2 sec. Deals reduced damage beyond 8 targets.",
      "pvp_tooltip": "Divine Toll summons Divine Hammers that spin around you for 8 sec.\nDivine Hammer\nStrikes all enemies nearby for [Burning Crusade: [(144% of Attack Power)% * 1.05] Radiant / (144% of Attack Power)% Holy] damage every 2 sec. Deals reduced damage beyond 8 targets.",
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
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 432929,
          "source_spell_id": 198137,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 1.44)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            432929,
            198034,
            198137
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "trigger_spell"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Sacrosanct Crusade",
      "spell_id": 431730,
      "node_id": 95179,
      "entry_id": 117812,
      "definition_id": 122824,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95179,
        "node_name": "Sacrosanct Crusade",
        "node_type": "single",
        "pos_x": 15300,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95183
        ],
        "next": [
          95185
        ],
        "entry_id": 117812,
        "entry_max_ranks": 1,
        "definition_id": 122824,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Sacrosanct Crusade",
        "spell_id": 431730,
        "visible_spell_id": null,
        "icon": "inv_plate_raidpaladinprimalist_d_01_cape",
        "icon_candidates": [
          "inv_plate_raidpaladinprimalist_d_01_cape"
        ]
      },
      "pve_tooltip": "Divine Toll surrounds you with a Holy barrier for 15% of your maximum health.\nHammer of Light heals you for 15% of your maximum health, increased by 2% for each additional target hit. Any overhealing done with this effect gets converted into a Holy barrier instead.",
      "pvp_tooltip": "Divine Toll surrounds you with a Holy barrier for 15% of your maximum health.\nHammer of Light heals you for 15% of your maximum health, increased by 2% for each additional target hit. Any overhealing done with this effect gets converted into a Holy barrier instead.",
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
      "talent_name": "Higher Calling",
      "spell_id": 431687,
      "node_id": 95178,
      "entry_id": 117811,
      "definition_id": 122823,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95178,
        "node_name": "Higher Calling",
        "node_type": "single",
        "pos_x": 15900,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95187
        ],
        "next": [
          95184
        ],
        "entry_id": 117811,
        "entry_max_ranks": 1,
        "definition_id": 122823,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Higher Calling",
        "spell_id": 431687,
        "visible_spell_id": null,
        "icon": "ability_paladin_toweroflight",
        "icon_candidates": [
          "ability_paladin_toweroflight"
        ]
      },
      "pve_tooltip": "Crusader Strike, Hammer of Wrath and Judgment extend the duration of Shake the Heavens by 1 sec.",
      "pvp_tooltip": "Crusader Strike, Hammer of Wrath and Judgment extend the duration of Shake the Heavens by 1 sec.",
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
      "talent_name": "Bonds of Fellowship",
      "spell_id": 432992,
      "node_id": 95181,
      "entry_id": 117814,
      "definition_id": 122826,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95181,
        "node_name": "Bonds of Fellowship / Unrelenting Charger",
        "node_type": "choice",
        "pos_x": 16500,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95177
        ],
        "next": [
          95186
        ],
        "entry_id": 117814,
        "entry_max_ranks": 1,
        "definition_id": 122826,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Bonds of Fellowship",
        "spell_id": 432992,
        "visible_spell_id": null,
        "icon": "spell_holy_crusade",
        "icon_candidates": [
          "spell_holy_crusade"
        ]
      },
      "pve_tooltip": "You receive 20% less damage from Blessing of Sacrifice and each time its target takes damage, you gain 4% movement speed up to a maximum of 40%.",
      "pvp_tooltip": "You receive 20% less damage from Blessing of Sacrifice and each time its target takes damage, you gain 4% movement speed up to a maximum of 40%.",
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
      "talent_name": "Unrelenting Charger",
      "spell_id": 432990,
      "node_id": 95181,
      "entry_id": 117858,
      "definition_id": 122870,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95181,
        "node_name": "Bonds of Fellowship / Unrelenting Charger",
        "node_type": "choice",
        "pos_x": 16500,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95177
        ],
        "next": [
          95186
        ],
        "entry_id": 117858,
        "entry_max_ranks": 1,
        "definition_id": 122870,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Unrelenting Charger",
        "spell_id": 432990,
        "visible_spell_id": null,
        "icon": "ability_mount_mawhorsespikes_yellow",
        "icon_candidates": [
          "ability_mount_mawhorsespikes_yellow"
        ]
      },
      "pve_tooltip": "Divine Steed lasts 2 sec longer and increases your movement speed by an additional 30% for the first 3 sec.",
      "pvp_tooltip": "Divine Steed lasts 2 sec longer and increases your movement speed by an additional 30% for the first 3 sec.",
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
      "talent_name": "Light's Judicator",
      "spell_id": 1261525,
      "node_id": 109746,
      "entry_id": 136004,
      "definition_id": 140759,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 109746,
        "node_name": "Light's Judicator",
        "node_type": "single",
        "pos_x": 17100,
        "pos_y": 2100,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109747
        ],
        "next": [
          109745
        ],
        "entry_id": 136004,
        "entry_max_ranks": 1,
        "definition_id": 140759,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light's Judicator",
        "spell_id": 1261525,
        "visible_spell_id": null,
        "icon": "ability_paladin_judgementofthepure",
        "icon_candidates": [
          "ability_paladin_judgementofthepure"
        ]
      },
      "pve_tooltip": "Empyrean Hammer deals 20% increased critical strike damage and its critical strikes have 50% chance to grant an additional stack of Light's Deliverance.\n(Proc chance: 50%)",
      "pvp_tooltip": "Empyrean Hammer deals 6.6% increased critical strike damage and its critical strikes have 50% chance to grant an additional stack of Light's Deliverance.\n(Proc chance: 50%)",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 22,
          "end": 24,
          "old_token": "20",
          "new_token": "6.6",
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
          "new": "6.6"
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
          "talent_spell_id": 1261525,
          "source_spell_id": 1261525,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Apply Percent Modifier w/ Label (218): Spell Critical Bonus Multiplier (15)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.33,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.33,
          "final_pvp_value": 6.6000000000000005,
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
      "talent_name": "Endless Wrath",
      "spell_id": 432615,
      "node_id": 95185,
      "entry_id": 117820,
      "definition_id": 122832,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95185,
        "node_name": "Endless Wrath / Sanctification",
        "node_type": "choice",
        "pos_x": 15290,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95179
        ],
        "next": [
          95182
        ],
        "entry_id": 117820,
        "entry_max_ranks": 1,
        "definition_id": 122832,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Endless Wrath",
        "spell_id": 432615,
        "visible_spell_id": null,
        "icon": "spell_holy_divinepurpose",
        "icon_candidates": [
          "spell_holy_divinepurpose"
        ]
      },
      "pve_tooltip": "Empyrean Hammer has a 10% increased chance to critically strike.",
      "pvp_tooltip": "Empyrean Hammer has a 10% increased chance to critically strike.",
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
      "talent_name": "Sanctification",
      "spell_id": 432977,
      "node_id": 95185,
      "entry_id": 117819,
      "definition_id": 122831,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95185,
        "node_name": "Endless Wrath / Sanctification",
        "node_type": "choice",
        "pos_x": 15290,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95179
        ],
        "next": [
          95182
        ],
        "entry_id": 117819,
        "entry_max_ranks": 1,
        "definition_id": 122831,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Sanctification",
        "spell_id": 432977,
        "visible_spell_id": null,
        "icon": "ability_paladin_blessedhands",
        "icon_candidates": [
          "ability_paladin_blessedhands"
        ]
      },
      "pve_tooltip": "Casting Judgment increases the damage of Empyrean Hammer by 5% for 10 sec.\nMultiple applications may overlap.",
      "pvp_tooltip": "Casting Judgment increases the damage of Empyrean Hammer by 5% for 10 sec.\nMultiple applications may overlap.",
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
      "talent_name": "Hammerfall",
      "spell_id": 432463,
      "node_id": 95184,
      "entry_id": 117818,
      "definition_id": 122830,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95184,
        "node_name": "Hammerfall",
        "node_type": "single",
        "pos_x": 15900,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95178
        ],
        "next": [
          95182
        ],
        "entry_id": 117818,
        "entry_max_ranks": 1,
        "definition_id": 122830,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Hammerfall",
        "spell_id": 432463,
        "visible_spell_id": null,
        "icon": "ability_paladin_enlightenedjudgements",
        "icon_candidates": [
          "ability_paladin_enlightenedjudgements"
        ]
      },
      "pve_tooltip": "Shield of the Righteous and Word of Glory calls down an Empyrean Hammer on a nearby enemy.\nWhile Shake the Heavens is active, this effect calls down an additional Empyrean Hammer.\n(100ms cooldown)",
      "pvp_tooltip": "Shield of the Righteous and Word of Glory calls down an Empyrean Hammer on a nearby enemy.\nWhile Shake the Heavens is active, this effect calls down an additional Empyrean Hammer.\n(100ms cooldown)",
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
      "talent_name": "Undisputed Ruling",
      "spell_id": 432626,
      "node_id": 95186,
      "entry_id": 117822,
      "definition_id": 122834,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95186,
        "node_name": "Undisputed Ruling",
        "node_type": "single",
        "pos_x": 16500,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95181
        ],
        "next": [
          95182
        ],
        "entry_id": 117822,
        "entry_max_ranks": 1,
        "definition_id": 122834,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Undisputed Ruling",
        "spell_id": 432626,
        "visible_spell_id": null,
        "icon": "spell_holy_righteousfury",
        "icon_candidates": [
          "spell_holy_righteousfury"
        ]
      },
      "pve_tooltip": "Hammer of Light grants Shield of the Righteous, erupts a Consecration beneath its target, and increases your Haste by 12% for 6 sec.\n(1s cooldown)",
      "pvp_tooltip": "Hammer of Light grants Shield of the Righteous, erupts a Consecration beneath its target, and increases your Haste by 12% for 6 sec.\n(1s cooldown)",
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
      "talent_name": "Divine Exaction",
      "spell_id": 1260429,
      "node_id": 109745,
      "entry_id": 136003,
      "definition_id": 140758,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 109745,
        "node_name": "Divine Exaction / Seal of the Templar",
        "node_type": "choice",
        "pos_x": 17100,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109746
        ],
        "next": [
          95182
        ],
        "entry_id": 136003,
        "entry_max_ranks": 1,
        "definition_id": 140758,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Exaction",
        "spell_id": 1260429,
        "visible_spell_id": null,
        "icon": "inv_ability_paladin_divinetoll",
        "icon_candidates": [
          "inv_ability_paladin_divinetoll"
        ]
      },
      "pve_tooltip": "Divine Toll casts 2 additional times on your target at 100% effectiveness.",
      "pvp_tooltip": "Divine Toll casts 2 additional times on your target at 75% effectiveness.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 55,
          "end": 58,
          "old_token": "100",
          "new_token": "75",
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
          "new": "75"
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
          "talent_spell_id": 1260429,
          "source_spell_id": 1260429,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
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
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 1260429,
          "source_spell_id": 198137,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 1.44)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            1260429,
            198137
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Seal of the Templar",
      "spell_id": 1263252,
      "node_id": 109745,
      "entry_id": 136184,
      "definition_id": 140957,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 109745,
        "node_name": "Divine Exaction / Seal of the Templar",
        "node_type": "choice",
        "pos_x": 17100,
        "pos_y": 2700,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109746
        ],
        "next": [
          95182
        ],
        "entry_id": 136184,
        "entry_max_ranks": 1,
        "definition_id": 140957,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Seal of the Templar",
        "spell_id": 1263252,
        "visible_spell_id": null,
        "icon": "spell_paladin_templarsverdict",
        "icon_candidates": [
          "spell_paladin_templarsverdict"
        ]
      },
      "pve_tooltip": "Judgment damage increased by 30%.",
      "pvp_tooltip": "Judgment damage increased by 30%.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "OTHER_SPEC_BRANCH",
          "kind": "percent_value",
          "old": 25.0,
          "new": 35.0,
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
          "talent_spell_id": 1263252,
          "source_spell_id": 1263252,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Direct Amount (0)",
          "base_value": 25.0,
          "spell_pvp_multiplier": 1.4,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": 35.0,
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
      "talent_name": "Light's Deliverance",
      "spell_id": 425518,
      "node_id": 95182,
      "entry_id": 117815,
      "definition_id": 122827,
      "tree_type": "hero",
      "hero_tree": "Templar",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Templar",
        "subtree_id": 48,
        "node_id": 95182,
        "node_name": "Light's Deliverance",
        "node_type": "single",
        "pos_x": 16200,
        "pos_y": 3300,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95184,
          95185,
          95186,
          109745
        ],
        "next": [],
        "entry_id": 117815,
        "entry_max_ranks": 1,
        "definition_id": 122827,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Light's Deliverance",
        "spell_id": 425518,
        "visible_spell_id": null,
        "icon": "inv_glove_plate_raidpaladinmythic_q_01",
        "icon_candidates": [
          "inv_glove_plate_raidpaladinmythic_q_01"
        ]
      },
      "pve_tooltip": "You gain a stack of Light's Deliverance when you call down an Empyrean Hammer.\nWhile Divine Toll and Hammer of Light are unavailable, you consume 60 stacks of Light's Deliverance, empowering yourself to cast Hammer of Light an additional time for free.",
      "pvp_tooltip": "You gain a stack of Light's Deliverance when you call down an Empyrean Hammer.\nWhile Divine Toll and Hammer of Light are unavailable, you consume 60 stacks of Light's Deliverance, empowering yourself to cast Hammer of Light an additional time for free.",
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
      "talent_name": "Holy Armaments",
      "spell_id": 432459,
      "node_id": 95234,
      "entry_id": 117882,
      "definition_id": 122894,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95234,
        "node_name": "Holy Armaments",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 4200,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": true,
        "free_node": true,
        "prev": [],
        "next": [
          95233,
          95228,
          95235,
          109742
        ],
        "entry_id": 117882,
        "entry_max_ranks": 1,
        "definition_id": 122894,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Holy Armaments",
        "spell_id": 432459,
        "visible_spell_id": null,
        "icon": "inv_ability_lightsmithpaladin_holybulwark",
        "icon_candidates": [
          "inv_ability_lightsmithpaladin_holybulwark"
        ]
      },
      "pve_tooltip": "40 yd range\nInstant\n1 min recharge\n2 Charges\nWill the Light to coalesce and become manifest as a Holy Armament, wielded by your friendly target.\nHoly Bulwark:\nWhile wielding a Holy Bulwark, gain an absorb shield for 15.0% of your max health and an additional 2.0% every 2 sec. Lasts 20 sec.\nBecomes Sacred Weapon after use.",
      "pvp_tooltip": "40 yd range\nInstant\n1 min recharge\n2 Charges\nWill the Light to coalesce and become manifest as a Holy Armament, wielded by your friendly target.\nHoly Bulwark:\nWhile wielding a Holy Bulwark, gain an absorb shield for 15.0% of your max health and an additional 2.0% every 2 sec. Lasts 20 sec.\nBecomes Sacred Weapon after use.",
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
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 432459,
          "source_spell_id": 432496,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Periodic Trigger Spell (23): Unknown(0) every 2 seconds",
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "is_final_pvp_modified": true,
          "dependency_path": [
            432459,
            432496
          ],
          "dependency_relations": [
            "spelldesc_ref"
          ],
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 432459,
          "source_spell_id": 432496,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            432459,
            432496
          ],
          "dependency_relations": [
            "spelldesc_ref"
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
      "talent_name": "Rite of Sanctification",
      "spell_id": 433568,
      "node_id": 95233,
      "entry_id": 117881,
      "definition_id": 122893,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95233,
        "node_name": "Rite of Sanctification / Rite of Adjuration",
        "node_type": "choice",
        "pos_x": 8100,
        "pos_y": 4790,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          95236
        ],
        "entry_id": 117881,
        "entry_max_ranks": 1,
        "definition_id": 122893,
        "entry_index": 100,
        "entry_type": "active",
        "talent_name": "Rite of Sanctification",
        "spell_id": 433568,
        "visible_spell_id": null,
        "icon": "inv_inscription_weaponscroll01",
        "icon_candidates": [
          "inv_inscription_weaponscroll01"
        ]
      },
      "pve_tooltip": "2 sec cast\nImbue your weapon with the power of the Light, increasing your armor by 5% and your primary stat by 2%.\nLasts 1 hour.",
      "pvp_tooltip": "2 sec cast\nImbue your weapon with the power of the Light, increasing your armor by 5% and your primary stat by 2%.\nLasts 1 hour.",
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
      "talent_name": "Rite of Adjuration",
      "spell_id": 433583,
      "node_id": 95233,
      "entry_id": 117880,
      "definition_id": 122892,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95233,
        "node_name": "Rite of Sanctification / Rite of Adjuration",
        "node_type": "choice",
        "pos_x": 8100,
        "pos_y": 4790,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          95236
        ],
        "entry_id": 117880,
        "entry_max_ranks": 1,
        "definition_id": 122892,
        "entry_index": 200,
        "entry_type": "active",
        "talent_name": "Rite of Adjuration",
        "spell_id": 433583,
        "visible_spell_id": null,
        "icon": "inv_inscription_armorscroll02",
        "icon_candidates": [
          "inv_inscription_armorscroll02"
        ]
      },
      "pve_tooltip": "2 sec cast\nImbue your weapon with the power of the Light, increasing your Stamina by 3% and causing your Holy Power abilities to sometimes unleash a burst of healing around a target.\nLasts 1 hour.",
      "pvp_tooltip": "2 sec cast\nImbue your weapon with the power of the Light, increasing your Stamina by 3% and causing your Holy Power abilities to sometimes unleash a burst of healing around a target.\nLasts 1 hour.",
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
      "talent_name": "Solidarity",
      "spell_id": 432802,
      "node_id": 95228,
      "entry_id": 117873,
      "definition_id": 122885,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95228,
        "node_name": "Solidarity",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          95231
        ],
        "entry_id": 117873,
        "entry_max_ranks": 1,
        "definition_id": 122885,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Solidarity",
        "spell_id": 432802,
        "visible_spell_id": null,
        "icon": "spell_holy_heroism",
        "icon_candidates": [
          "spell_holy_heroism"
        ]
      },
      "pve_tooltip": "40 yd range\nIf you bestow an Armament upon an ally, you also gain its benefits.\nIf you bestow an Armament upon yourself, a nearby ally also gains its benefits.",
      "pvp_tooltip": "40 yd range\nIf you bestow an Armament upon an ally, you also gain its benefits.\nIf you bestow an Armament upon yourself, a nearby ally also gains its benefits.",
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
      "talent_name": "Divine Guidance",
      "spell_id": 433106,
      "node_id": 95235,
      "entry_id": 117884,
      "definition_id": 122896,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95235,
        "node_name": "Divine Guidance / Blessed Assurance",
        "node_type": "choice",
        "pos_x": 9300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          95232
        ],
        "entry_id": 117884,
        "entry_max_ranks": 1,
        "definition_id": 122896,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Guidance",
        "spell_id": 433106,
        "visible_spell_id": null,
        "icon": "spell_holy_lightsgrace",
        "icon_candidates": [
          "spell_holy_lightsgrace"
        ]
      },
      "pve_tooltip": "For each Holy Power ability cast, your next Consecration deals [(Spell Power * 35 / 10) * (1 + Versatility) * 1.21] damage immediately, split across all enemies.\nUp to 3 nearby allies are each healed for 30% of the damage amount.",
      "pvp_tooltip": "For each Holy Power ability cast, your next Consecration deals [(Spell Power * 35 / 10) * (1 + Versatility) * 1.21] damage immediately, split across all enemies.\nUp to 3 nearby allies are each healed for 30% of the damage amount.",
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
          "talent_spell_id": 433106,
          "source_spell_id": 137028,
          "effect_index": 5,
          "effect_text": "Apply Aura (6) | Modify Auto Attack Damage Done% (344)",
          "base_value": 350.0,
          "spell_pvp_multiplier": 0.57,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.57,
          "final_pvp_value": 199.49999999999997,
          "is_final_pvp_modified": true,
          "dependency_path": [
            433106,
            137028
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [],
          "sources": [
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "medium"
        }
      ],
      "render_effect_count": 0,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Blessed Assurance",
      "spell_id": 433015,
      "node_id": 95235,
      "entry_id": 117883,
      "definition_id": 122895,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95235,
        "node_name": "Divine Guidance / Blessed Assurance",
        "node_type": "choice",
        "pos_x": 9300,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          95232
        ],
        "entry_id": 117883,
        "entry_max_ranks": 1,
        "definition_id": 122895,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Blessed Assurance",
        "spell_id": 433015,
        "visible_spell_id": null,
        "icon": "spell_holy_blessedlife",
        "icon_candidates": [
          "spell_holy_blessedlife"
        ]
      },
      "pve_tooltip": "40 yd range\nCasting a Holy Power ability increases the damage and healing of your next Crusader Strike by 100%.",
      "pvp_tooltip": "40 yd range\nCasting a Holy Power ability increases the damage and healing of your next Crusader Strike by 100%.",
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
      "talent_name": "Masterwork",
      "spell_id": 1271387,
      "node_id": 109742,
      "entry_id": 136000,
      "definition_id": 140755,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 109742,
        "node_name": "Masterwork",
        "node_type": "single",
        "pos_x": 9900,
        "pos_y": 4800,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95234
        ],
        "next": [
          109743
        ],
        "entry_id": 136000,
        "entry_max_ranks": 1,
        "definition_id": 140755,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Masterwork",
        "spell_id": 1271387,
        "visible_spell_id": null,
        "icon": "inv_mace_1h_blacksmithing_b_01_black",
        "icon_candidates": [
          "inv_mace_1h_blacksmithing_b_01_black"
        ]
      },
      "pve_tooltip": "After casting a Holy Armament, your next 3 casts of Crusader Strike bestow a Lesser Armament of the same kind on a nearby ally.",
      "pvp_tooltip": "After casting a Holy Armament, your next 3 casts of Crusader Strike bestow a Lesser Armament of the same kind on a nearby ally.",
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
      "talent_name": "Divine Inspiration",
      "spell_id": 432964,
      "node_id": 95231,
      "entry_id": 117877,
      "definition_id": 122889,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95231,
        "node_name": "Divine Inspiration / Forewarning",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 5390,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95228
        ],
        "next": [
          95229
        ],
        "entry_id": 117877,
        "entry_max_ranks": 1,
        "definition_id": 122889,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Divine Inspiration",
        "spell_id": 432964,
        "visible_spell_id": null,
        "icon": "ability_priest_flashoflight",
        "icon_candidates": [
          "ability_priest_flashoflight"
        ]
      },
      "pve_tooltip": "Your spells and abilities have a chance to manifest a Holy Armament for a nearby ally.\n(1s cooldown)",
      "pvp_tooltip": "Your spells and abilities have a chance to manifest a Holy Armament for a nearby ally.\n(1s cooldown)",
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
      "talent_name": "Forewarning",
      "spell_id": 432804,
      "node_id": 95231,
      "entry_id": 117876,
      "definition_id": 122888,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95231,
        "node_name": "Divine Inspiration / Forewarning",
        "node_type": "choice",
        "pos_x": 8700,
        "pos_y": 5390,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95228
        ],
        "next": [
          95229
        ],
        "entry_id": 117876,
        "entry_max_ranks": 1,
        "definition_id": 122888,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Forewarning",
        "spell_id": 432804,
        "visible_spell_id": null,
        "icon": "ability_paladin_gaurdedbythelight",
        "icon_candidates": [
          "ability_paladin_gaurdedbythelight"
        ]
      },
      "pve_tooltip": "40 yd range\nThe cooldown of Holy Armaments is reduced by 20%.",
      "pvp_tooltip": "40 yd range\nThe cooldown of Holy Armaments is reduced by 20%.",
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
      "talent_name": "Authoritative Rebuke",
      "spell_id": 469886,
      "node_id": 95232,
      "entry_id": 117879,
      "definition_id": 122891,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95232,
        "node_name": "Authoritative Rebuke / Tempered in Battle",
        "node_type": "choice",
        "pos_x": 9290,
        "pos_y": 5390,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95235
        ],
        "next": [
          95238
        ],
        "entry_id": 117879,
        "entry_max_ranks": 1,
        "definition_id": 122891,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Authoritative Rebuke",
        "spell_id": 469886,
        "visible_spell_id": null,
        "icon": "inv_misc_symbolofkings_01",
        "icon_candidates": [
          "inv_misc_symbolofkings_01"
        ]
      },
      "pve_tooltip": "40 yd range\nSuccessfully interrupting an enemy spellcast reduces Rebuke's cooldown by 1.0 sec. Effect increased by 100% while wielding a Holy Armament.",
      "pvp_tooltip": "40 yd range\nSuccessfully interrupting an enemy spellcast reduces Rebuke's cooldown by 1.0 sec. Effect increased by 100% while wielding a Holy Armament.",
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
      "talent_name": "Tempered in Battle",
      "spell_id": 469701,
      "node_id": 95232,
      "entry_id": 117878,
      "definition_id": 122890,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95232,
        "node_name": "Authoritative Rebuke / Tempered in Battle",
        "node_type": "choice",
        "pos_x": 9290,
        "pos_y": 5390,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95235
        ],
        "next": [
          95238
        ],
        "entry_id": 117878,
        "entry_max_ranks": 1,
        "definition_id": 122890,
        "entry_index": 200,
        "entry_type": "passive",
        "talent_name": "Tempered in Battle",
        "spell_id": 469701,
        "visible_spell_id": null,
        "icon": "inv_everburningforge_yellow",
        "icon_candidates": [
          "inv_everburningforge_yellow"
        ]
      },
      "pve_tooltip": "When you or an ally wielding a Holy Bulwark are healed above maximum health, transfer 100% of the overhealing to your ally.\nWhen you or an ally wielding a Sacred Weapon drop below 40% health, redistribute your health immediately and every 1 sec for 4 sec. May only occur once per cast.",
      "pvp_tooltip": "When you or an ally wielding a Holy Bulwark are healed above maximum health, transfer 100% of the overhealing to your ally.\nWhen you or an ally wielding a Sacred Weapon drop below 40% health, redistribute your health immediately and every 1 sec for 4 sec. May only occur once per cast.",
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
          "old": 104.0,
          "new": 79.04,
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
          "simc_ap_coefficient": 1.04,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 469701,
          "source_spell_id": 432616,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 1.04)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            469701,
            432502,
            432616
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Laying Down Arms",
      "spell_id": 432866,
      "node_id": 95236,
      "entry_id": 117885,
      "definition_id": 122897,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95236,
        "node_name": "Laying Down Arms",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95233
        ],
        "next": [
          95237
        ],
        "entry_id": 117885,
        "entry_max_ranks": 1,
        "definition_id": 122897,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Laying Down Arms",
        "spell_id": 432866,
        "visible_spell_id": null,
        "icon": "ability_paladin_handoflight",
        "icon_candidates": [
          "ability_paladin_handoflight"
        ]
      },
      "pve_tooltip": "40 yd range\nWhen an Armament fades from you, the cooldown of Lay on Hands is reduced by 15.0 sec and you gain Shining Light.",
      "pvp_tooltip": "40 yd range\nWhen an Armament fades from you, the cooldown of Lay on Hands is reduced by 15.0 sec and you gain Shining Light.",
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
      "talent_name": "Hammer and Anvil",
      "spell_id": 433718,
      "node_id": 109743,
      "entry_id": 136001,
      "definition_id": 140756,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 109743,
        "node_name": "Hammer and Anvil",
        "node_type": "single",
        "pos_x": 9900,
        "pos_y": 5400,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109742
        ],
        "next": [
          109744
        ],
        "entry_id": 136001,
        "entry_max_ranks": 1,
        "definition_id": 140756,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Hammer and Anvil",
        "spell_id": 433718,
        "visible_spell_id": null,
        "icon": "inv_10_blacksmithing_consumable_repairhammer_color1",
        "icon_candidates": [
          "inv_10_blacksmithing_consumable_repairhammer_color1"
        ]
      },
      "pve_tooltip": "Judgment critical strikes cause a shockwave around the target, dealing (184% of Attack Power) damage to enemies within 5 yards. Damage reduced above 5 targets.",
      "pvp_tooltip": "Judgment critical strikes cause a shockwave around the target, dealing (139.84% of Attack Power) damage to enemies within 5 yards. Damage reduced above 5 targets.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 72,
          "end": 75,
          "old_token": "184",
          "new_token": "139.84",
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
          "old": "184",
          "new": "139.84"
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
          "simc_ap_coefficient": 1.84,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 433718,
          "source_spell_id": 433717,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy | Attributes: Add Target (Dest) Combat Reach to AOE (11) (AP mod: 1.84)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            433718,
            433717
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Valiance",
      "spell_id": 432919,
      "node_id": 95229,
      "entry_id": 117874,
      "definition_id": 122886,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95229,
        "node_name": "Valiance",
        "node_type": "single",
        "pos_x": 8700,
        "pos_y": 5980,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95231
        ],
        "next": [
          95230
        ],
        "entry_id": 117874,
        "entry_max_ranks": 1,
        "definition_id": 122886,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Valiance",
        "spell_id": 432919,
        "visible_spell_id": null,
        "icon": "inv_mace_47",
        "icon_candidates": [
          "inv_mace_47"
        ]
      },
      "pve_tooltip": "40 yd range\nConsuming Shining Light reduces the cooldown of Holy Armaments by 3.0 sec.",
      "pvp_tooltip": "40 yd range\nConsuming Shining Light reduces the cooldown of Holy Armaments by 3.0 sec.",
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
      "talent_name": "Shared Resolve",
      "spell_id": 432821,
      "node_id": 95237,
      "entry_id": 117886,
      "definition_id": 122898,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95237,
        "node_name": "Shared Resolve",
        "node_type": "single",
        "pos_x": 8100,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95236
        ],
        "next": [
          95230
        ],
        "entry_id": 117886,
        "entry_max_ranks": 1,
        "definition_id": 122898,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Shared Resolve",
        "spell_id": 432821,
        "visible_spell_id": null,
        "icon": "spell_holy_devotionaura",
        "icon_candidates": [
          "spell_holy_devotionaura"
        ]
      },
      "pve_tooltip": "40 yd range\nThe effect of your active Aura is increased by 33% on targets with your Armaments.",
      "pvp_tooltip": "40 yd range\nThe effect of your active Aura is increased by 33% on targets with your Armaments.",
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
          "talent_spell_id": 432821,
          "source_spell_id": 432496,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Periodic Trigger Spell (23): Unknown(0) every 2 seconds",
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "is_final_pvp_modified": true,
          "dependency_path": [
            432821,
            432496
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 432821,
          "source_spell_id": 432496,
          "effect_index": 4,
          "effect_text": "Apply Aura (6) | Dummy (4)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.5,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            432821,
            432496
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
      "talent_name": "Reflection of Radiance",
      "spell_id": 1271466,
      "node_id": 95238,
      "entry_id": 117887,
      "definition_id": 122899,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95238,
        "node_name": "Reflection of Radiance",
        "node_type": "single",
        "pos_x": 9300,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95232
        ],
        "next": [
          95230
        ],
        "entry_id": 117887,
        "entry_max_ranks": 1,
        "definition_id": 122899,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Reflection of Radiance",
        "spell_id": 1271466,
        "visible_spell_id": null,
        "icon": "inv_enchanting_70_pet_torch",
        "icon_candidates": [
          "inv_enchanting_70_pet_torch"
        ]
      },
      "pve_tooltip": "When your Holy Bulwark absorbs damage or your Sacred Weapon deals damage or healing, you have a chance to gain Grand Crusader.",
      "pvp_tooltip": "When your Holy Bulwark absorbs damage or your Sacred Weapon deals damage or healing, you have a chance to gain Grand Crusader.",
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
      "talent_name": "Resounding Strike",
      "spell_id": 1271553,
      "node_id": 109744,
      "entry_id": 136002,
      "definition_id": 140757,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 109744,
        "node_name": "Resounding Strike",
        "node_type": "single",
        "pos_x": 9900,
        "pos_y": 6000,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          109743
        ],
        "next": [
          95230
        ],
        "entry_id": 136002,
        "entry_max_ranks": 1,
        "definition_id": 140757,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Resounding Strike",
        "spell_id": 1271553,
        "visible_spell_id": null,
        "icon": "inv_11_0_arathordungeon_bell_color1",
        "icon_candidates": [
          "inv_11_0_arathordungeon_bell_color1"
        ]
      },
      "pve_tooltip": "Divine Toll activates Hammer and Anvil at 100% effectiveness.",
      "pvp_tooltip": "Divine Toll activates Hammer and Anvil at 100% effectiveness.",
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
      "talent_name": "Blessing of the Forge",
      "spell_id": 433011,
      "node_id": 95230,
      "entry_id": 117875,
      "definition_id": 122887,
      "tree_type": "hero",
      "hero_tree": "Lightsmith",
      "tree_data": {
        "source": "raidbots",
        "wow_build": "12.1.7.71319",
        "generated_at": "2026-12-09T18:42:58.442Z",
        "content_hash": "d88458d58098bdb464dcf739334f9cac",
        "class_name": "Paladin",
        "class_id": 2,
        "spec_name": "Protection",
        "spec_id": 66,
        "trait_tree_id": 790,
        "tree_type": "hero",
        "hero_tree": "Lightsmith",
        "subtree_id": 49,
        "node_id": 95230,
        "node_name": "Blessing of the Forge",
        "node_type": "single",
        "pos_x": 9000,
        "pos_y": 6600,
        "max_ranks": 1,
        "required_points": 0,
        "entry_node": false,
        "free_node": false,
        "prev": [
          95229,
          95237,
          95238,
          109744
        ],
        "next": [],
        "entry_id": 117875,
        "entry_max_ranks": 1,
        "definition_id": 122887,
        "entry_index": 100,
        "entry_type": "passive",
        "talent_name": "Blessing of the Forge",
        "spell_id": 433011,
        "visible_spell_id": null,
        "icon": "inv_ability_lightsmithpaladin_sacredweapon",
        "icon_candidates": [
          "inv_ability_lightsmithpaladin_sacredweapon"
        ]
      },
      "pve_tooltip": "40 yd range\nAvenging Wrath summons an additional Sacred Weapon, and during Avenging Wrath your Sacred Weapon casts spells on your target and echoes the effects of your Holy Power abilities.",
      "pvp_tooltip": "40 yd range\nAvenging Wrath summons an additional Sacred Weapon, and during Avenging Wrath your Sacred Weapon casts spells on your target and echoes the effects of your Holy Power abilities.",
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
      "talent_name": "Flash of Light",
      "spell_id": 19750,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 19750,
        "talent_name": "Flash of Light",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_flashheal",
        "icon_candidates": [
          "spell_holy_flashheal"
        ]
      },
      "pve_tooltip": "10% of base mana\n40 yd range\n1.5 sec cast\nQuickly heal a friendly target for [(315.6% of Spell Power)](315.6% of Spell Power). [Tower of Radiance: Generates 1 Holy Power.]",
      "pvp_tooltip": "10% of base mana\n40 yd range\n1.5 sec cast\nQuickly heal a friendly target for [(284.04% of Spell Power)](284.04% of Spell Power). [Tower of Radiance: Generates 1 Holy Power.]",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 79,
          "end": 84,
          "old_token": "315.6",
          "new_token": "284.04",
          "kind": "spell_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 103,
          "end": 108,
          "old_token": "315.6",
          "new_token": "284.04",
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
          "old": "315.6",
          "new": "284.04"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "spell_power_coefficient",
          "old": "315.6",
          "new": "284.04"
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
          "simc_sp_coefficient": 3.156,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 19750,
          "source_spell_id": 19750,
          "effect_index": 1,
          "effect_text": "Heal (SP mod: 3.156)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "talent_name": "Consecration",
      "spell_id": 26573,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 26573,
        "talent_name": "Consecration",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_innerfire",
        "icon_candidates": [
          "spell_holy_innerfire"
        ]
      },
      "pve_tooltip": "Instant\n9 sec cooldown\nConsecrates the land beneath you, causing [Burning Crusade: [((5% of Attack Power) * ceil12) * 1.05] Radiant / [((5% of Attack Power) * ceil12) * 1.05] Holy] damage over 12 sec to enemies who enter the area [Consecrated Ground: and reducing their movement speed by 50% / .] Limit 1.",
      "pvp_tooltip": "Instant\n9 sec cooldown\nConsecrates the land beneath you, causing [Burning Crusade: [((5.7% of Attack Power) * ceil12) * 1.05] Radiant / [((5.7% of Attack Power) * ceil12) * 1.05] Holy] damage over 12 sec to enemies who enter the area [Consecrated Ground: and reducing their movement speed by 20% / .] Limit 1.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 86,
          "end": 87,
          "old_token": "5",
          "new_token": "5.7",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 137,
          "end": 138,
          "old_token": "5",
          "new_token": "5.7",
          "kind": "attack_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 288,
          "end": 290,
          "old_token": "50",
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
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "5",
          "new": "5.7"
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "5",
          "new": "5.7"
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "APPLIED",
          "kind": "percent_value",
          "old": "50",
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
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.05,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 26573,
          "source_spell_id": 81297,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (AP mod: 0.05 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.5,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            26573,
            81297
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 26573,
          "source_spell_id": 204054,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Flat Modifier (107): Spell Effect 2 (12)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            26573,
            204054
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
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Crusader Strike",
      "spell_id": 35395,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 35395,
        "talent_name": "Crusader Strike",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_crusaderstrike",
        "icon_candidates": [
          "spell_holy_crusaderstrike"
        ]
      },
      "pve_tooltip": "1.6% of base mana\nMelee Range\nInstant\n6 sec recharge\n2 Charges\nStrike the target for [(140% of Attack Power) * 1] [Blades of Light: Holystrike / Physical] damage.\nGenerates 1 Holy Power.",
      "pvp_tooltip": "1.6% of base mana\nMelee Range\nInstant\n6 sec recharge\n2 Charges\nStrike the target for [(106.4% of Attack Power) * 1] [Blades of Light: Holystrike / Physical] damage.\nGenerates 1 Holy Power.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 87,
          "end": 90,
          "old_token": "140",
          "new_token": "106.4",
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
          "old": "140",
          "new": "106.4"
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
          "simc_ap_coefficient": 1.4,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 35395,
          "source_spell_id": 35395,
          "effect_index": 1,
          "effect_text": "School Damage (Physical) (AP mod: 1.4 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Shield of the Righteous",
      "spell_id": 53600,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 53600,
        "talent_name": "Shield of the Righteous",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "ability_paladin_shieldofvengeance",
        "icon_candidates": [
          "ability_paladin_shieldofvengeance"
        ]
      },
      "pve_tooltip": "3 to 5 Holy Power\nMelee Range\nInstant\n1 sec cooldown\nSlams enemies in front of you with your shield, causing (95% of Attack Power) Holy damage, and increasing your Armor by (192 * Strength / 100) for 4.5 sec.\nArmor granted by Shield of the Righteous is increased by up to 72%, based on your missing health.",
      "pvp_tooltip": "3 to 5 Holy Power\nMelee Range\nInstant\n1 sec cooldown\nSlams enemies in front of you with your shield, causing (72.2% of Attack Power) Holy damage, and increasing your Armor by (192 * Strength / 100) for 4.5 sec.\nArmor granted by Shield of the Righteous is increased by up to 72%, based on your missing health.",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 110,
          "end": 112,
          "old_token": "95",
          "new_token": "72.2",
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
          "status": "NESTED_DEPENDENCY_NOT_VISIBLE",
          "kind": "attack_power_coefficient",
          "old": 22.7273,
          "new": 17.272748,
          "full_tooltip_match_count": 0
        },
        {
          "effect_indexes": [
            1
          ],
          "status": "APPLIED",
          "kind": "attack_power_coefficient",
          "old": "95",
          "new": "72.2"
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
          "simc_ap_coefficient": 0.95,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 53600,
          "source_spell_id": 53600,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (AP mod: 0.95 )",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
          "display_formulas": [],
          "conditional_display_formulas": [],
          "scaled_base_value": null,
          "scaled_final_pvp_value": null,
          "baseline_effective_factor": null,
          "baseline_modifiers": [],
          "unmodified_base_value": null,
          "coefficient_based": true,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "RUNTIME",
          "talent_spell_id": 53600,
          "source_spell_id": 403460,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (AP mod: 1.25)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            53600,
            403460
          ],
          "dependency_relations": [
            "trigger_spell"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
          "simc_ap_coefficient": 1.25,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "RUNTIME",
          "talent_spell_id": 53600,
          "source_spell_id": 407467,
          "effect_index": 1,
          "effect_text": "Direct Heal (10) (AP mod: 1.25)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            53600,
            407467
          ],
          "dependency_relations": [
            "trigger_spell"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
          "simc_ap_coefficient": 0.227273,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "EMBEDDED",
          "talent_spell_id": 53600,
          "source_spell_id": 386553,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.227273)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            53600,
            386568,
            386553
          ],
          "dependency_relations": [
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
      "talent_name": "Word of Glory",
      "spell_id": 85673,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 85673,
        "talent_name": "Word of Glory",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "inv_helmet_96",
        "icon_candidates": [
          "inv_helmet_96"
        ]
      },
      "pve_tooltip": "3 Holy Power / 15% of base mana\n40 yd range\nInstant\nCalls down the Light to heal a friendly target for (415.8% of Spell Power).\nProtection:\nProtection:",
      "pvp_tooltip": "3 Holy Power / 15% of base mana\n40 yd range\nInstant\nCalls down the Light to heal a friendly target for (374.22% of Spell Power).\nProtection:\nProtection:",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 104,
          "end": 109,
          "old_token": "415.8",
          "new_token": "374.22",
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
          "old": "415.8",
          "new": "374.22"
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
          "simc_sp_coefficient": 4.158,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 85673,
          "source_spell_id": 85673,
          "effect_index": 1,
          "effect_text": "Heal (SP mod: 4.158)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266345,
              "amount_kind": "direct",
              "value_pct": -10.0,
              "factor": 0.9,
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
          "talent_spell_id": 85673,
          "source_spell_id": 378412,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Periodic Heal (8): every 2 seconds",
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "amount_kind": "periodic",
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 0.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            85673,
            378412
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1266346,
              "amount_kind": "periodic",
              "value_pct": -10.0,
              "factor": 0.9,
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
      "talent_name": "Judgment",
      "spell_id": 275779,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 275779,
        "talent_name": "Judgment",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": false,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_righteousfury",
        "icon_candidates": [
          "spell_holy_righteousfury"
        ]
      },
      "pve_tooltip": "0.6% of base mana\n30 yd range\nInstant\n5 sec cooldown\n1 Charge\nJudges the target, dealing (190% of Spell Power) Holy damage [Greater Judgment: and causing them to take 20% increased damage from your next Holy Power ability].",
      "pvp_tooltip": "0.6% of base mana\n30 yd range\nInstant\n5 sec cooldown\n1 Charge\nJudges the target, dealing (144.4% of Spell Power) Holy damage [Greater Judgment: and causing them to take 10% increased damage from your next Holy Power ability].",
      "tooltip_changed": true,
      "render_status": "CHANGED",
      "changes": [
        {
          "start": 90,
          "end": 93,
          "old_token": "190",
          "new_token": "144.4",
          "kind": "spell_power_coefficient",
          "effect_indexes": [
            1
          ]
        },
        {
          "start": 167,
          "end": 169,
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
          "kind": "spell_power_coefficient",
          "old": "190",
          "new": "144.4"
        },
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
          "coefficient_based": true,
          "simc_sp_coefficient": 1.9,
          "simc_ap_coefficient": null,
          "effect_origin": "DIRECT",
          "dependency_kind": null,
          "talent_spell_id": 275779,
          "source_spell_id": 275779,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (SP mod: 1.9)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [],
          "dependency_relations": [],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 275779,
          "source_spell_id": 197277,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% from Caster's Spells (271) | Attributes: Suppress Points Stacking (6)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            275779,
            197277
          ],
          "dependency_relations": [
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1317414,
              "amount_kind": "effect:1",
              "value_pct": -10.0,
              "factor": 0.5,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": -10.0,
              "projection_base_value": 20.0,
              "target_label_id": 2589,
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
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 275779,
          "source_spell_id": 20271,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (SP mod: 1.00739)",
          "base_value": null,
          "spell_pvp_multiplier": 1.2,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            275779,
            197277,
            20271
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "ambiguous"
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
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 275779,
          "source_spell_id": 20271,
          "effect_index": 3,
          "effect_text": "School Damage (Holy) (SP mod: 0.755547)",
          "base_value": null,
          "spell_pvp_multiplier": 1.2,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            275779,
            197277,
            20271
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "ambiguous"
        }
      ],
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    },
    {
      "talent_name": "Judgment",
      "spell_id": 315867,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 315867,
        "talent_name": "Judgment",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": true,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_righteousfury",
        "icon_candidates": [
          "spell_holy_righteousfury"
        ]
      },
      "pve_tooltip": "Judgment generates 1 Holy Power.",
      "pvp_tooltip": "Judgment generates 1 Holy Power.",
      "tooltip_changed": false,
      "render_status": "UNCHANGED",
      "changes": [],
      "diagnostics": [
        {
          "effect_indexes": [
            1
          ],
          "status": "NESTED_DEPENDENCY_NOT_VISIBLE",
          "kind": "percent_value",
          "old": 20.0,
          "new": 10.0,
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
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 315867,
          "source_spell_id": 20271,
          "effect_index": 1,
          "effect_text": "School Damage (Holy) (SP mod: 1.00739)",
          "base_value": null,
          "spell_pvp_multiplier": 1.2,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            315867,
            220637,
            20271
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "ambiguous"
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
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 315867,
          "source_spell_id": 20271,
          "effect_index": 3,
          "effect_text": "School Damage (Holy) (SP mod: 0.755547)",
          "base_value": null,
          "spell_pvp_multiplier": 1.2,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            315867,
            220637,
            20271
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
              "label_id": null,
              "build": "12.1.5.70783",
              "source": "drustvar"
            }
          ],
          "sources": [
            "wowhead",
            "simc",
            "simc_generated"
          ],
          "source_notes": [],
          "confidence": "ambiguous"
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 315867,
          "source_spell_id": 197277,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Modify Damage Taken% from Caster's Spells (271) | Attributes: Suppress Points Stacking (6)",
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": null,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": 10.0,
          "is_final_pvp_modified": true,
          "dependency_path": [
            315867,
            220637,
            20271,
            197277
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "spelldesc_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1317414,
              "amount_kind": "effect:1",
              "value_pct": -10.0,
              "factor": 0.5,
              "label_id": null,
              "build": "12.1.7.71319",
              "source": "simc_exact_flat_pvp_aura",
              "operation": "add_flat_value",
              "flat_delta": -10.0,
              "projection_base_value": 20.0,
              "target_label_id": 2589,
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
      "talent_name": "Avenging Wrath",
      "spell_id": 384376,
      "node_id": null,
      "entry_id": null,
      "definition_id": null,
      "tree_type": "ability",
      "hero_tree": null,
      "tree_data": {
        "spell_id": 384376,
        "talent_name": "Avenging Wrath",
        "tree_type": "ability",
        "entry_type": "ability",
        "passive": true,
        "player_text_available": true,
        "class_id": 2,
        "spec_id": 66,
        "source": "simc_exact_build_spellbook",
        "wow_build": "12.1.7.71319",
        "icon": "spell_holy_avenginewrath",
        "icon_candidates": [
          "spell_holy_avenginewrath"
        ]
      },
      "pve_tooltip": "Call upon the Light and become an avatar of retribution, increasing your damage and healing done by 0% for 20 sec, and allowing Hammer of Wrath to be cast on any target.\nCombines with other Avenging Wrath abilities, granting all known Avenging Wrath effects while active.",
      "pvp_tooltip": "Call upon the Light and become an avatar of retribution, increasing your damage and healing done by 0% for 20 sec, and allowing Hammer of Wrath to be cast on any target.\nCombines with other Avenging Wrath abilities, granting all known Avenging Wrath effects while active.",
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
          "old": 13.5,
          "new": 10.26,
          "full_tooltip_match_count": 0
        },
        {
          "effect_indexes": [
            2
          ],
          "status": "NESTED_DEPENDENCY_NOT_VISIBLE",
          "kind": "percent_value",
          "old": 40.0,
          "new": 26.663999999999998,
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
          "simc_ap_coefficient": 0.135,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 384376,
          "source_spell_id": 326731,
          "effect_index": 1,
          "effect_text": "School Damage (2): holy (AP mod: 0.135)",
          "base_value": null,
          "spell_pvp_multiplier": 1.0,
          "amount_kind": "direct",
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "is_final_pvp_modified": true,
          "dependency_path": [
            384376,
            31884,
            326731
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref"
          ],
          "aura_rules": [
            {
              "aura_spell_id": 1256936,
              "game_effect_id": 1264700,
              "amount_kind": "direct",
              "value_pct": -24.0,
              "factor": 0.76,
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
          "coefficient_based": false,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 384376,
          "source_spell_id": 204074,
          "effect_index": 2,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Duration (1)",
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
          "is_final_pvp_modified": true,
          "dependency_path": [
            384376,
            31884,
            53376,
            389539,
            204074
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref",
            "tooltip_value_ref",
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
          "effect_origin": "DEPENDENCY",
          "dependency_kind": "REFERENCED",
          "talent_spell_id": 384376,
          "source_spell_id": 204074,
          "effect_index": 1,
          "effect_text": "Apply Aura (6) | Add Percent Modifier (108): Spell Cooldown (11)",
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "amount_kind": null,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
          "is_final_pvp_modified": true,
          "dependency_path": [
            384376,
            31884,
            53376,
            389539,
            204074
          ],
          "dependency_relations": [
            "tooltip_value_ref",
            "tooltip_value_ref",
            "tooltip_value_ref",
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
      "render_effect_count": 2,
      "rank_tooltips": [],
      "player_description_status": "AVAILABLE"
    }
  ],
  "fetch_errors": [],
  "serialization": {
    "version": 2,
    "spec_id": 66,
    "node_order": [
      81469,
      81470,
      81471,
      81474,
      81476,
      81477,
      81479,
      81481,
      81482,
      81483,
      81484,
      81485,
      81486,
      81487,
      81488,
      81489,
      81490,
      81491,
      81492,
      81493,
      81494,
      81495,
      81496,
      81497,
      81498,
      81499,
      81501,
      81502,
      81503,
      81504,
      81505,
      81506,
      81507,
      81508,
      81510,
      81512,
      81521,
      81523,
      81525,
      81526,
      81527,
      81532,
      81533,
      81534,
      81537,
      81541,
      81542,
      81543,
      81544,
      81545,
      81549,
      81554,
      81555,
      81556,
      81557,
      81558,
      81560,
      81561,
      81562,
      81564,
      81565,
      81566,
      81567,
      81568,
      81569,
      81570,
      81571,
      81573,
      81574,
      81575,
      81576,
      81578,
      81579,
      81580,
      81581,
      81583,
      81584,
      81585,
      81587,
      81588,
      81589,
      81590,
      81591,
      81592,
      81593,
      81594,
      81595,
      81597,
      81598,
      81600,
      81603,
      81604,
      81605,
      81607,
      81608,
      81609,
      81612,
      81613,
      81614,
      81615,
      81616,
      81617,
      81618,
      81621,
      81628,
      81630,
      81631,
      81632,
      90062,
      92220,
      92686,
      92689,
      92838,
      92839,
      92854,
      92860,
      92952,
      93008,
      93009,
      93010,
      93160,
      93161,
      93164,
      93165,
      93168,
      93173,
      93174,
      93180,
      93181,
      93187,
      93188,
      93189,
      93190,
      93191,
      93192,
      93357,
      93520,
      93521,
      93522,
      93523,
      93927,
      95069,
      95071,
      95072,
      95073,
      95080,
      95086,
      95094,
      95095,
      95098,
      95099,
      95105,
      95177,
      95178,
      95179,
      95180,
      95181,
      95182,
      95183,
      95184,
      95185,
      95186,
      95187,
      95228,
      95229,
      95230,
      95231,
      95232,
      95233,
      95234,
      95235,
      95236,
      95237,
      95238,
      99837,
      99838,
      99839,
      101927,
      101928,
      102502,
      103831,
      103850,
      103851,
      103852,
      103853,
      103854,
      103855,
      103856,
      103857,
      103858,
      103859,
      103860,
      103861,
      103862,
      103863,
      103864,
      103865,
      103866,
      103867,
      103868,
      103877,
      108034,
      108099,
      109368,
      109369,
      109370,
      109371,
      109372,
      109373,
      109374,
      109742,
      109743,
      109744,
      109745,
      109746,
      109747,
      109748,
      109749,
      109750,
      109867,
      109997,
      109998,
      109999,
      110006,
      110012,
      110091,
      110092,
      110093,
      110257,
      110417,
      110418,
      110419,
      110862
    ],
    "subtree_nodes": [
      {
        "id": 99838,
        "name": "Lightsmith / Templar",
        "type": "subtree",
        "posX": 8700,
        "posY": 600,
        "entryNode": true,
        "next": [],
        "prev": [],
        "entries": [
          {
            "id": 123361,
            "type": "subtree",
            "name": "Lightsmith",
            "traitSubTreeId": 49,
            "traitTreeId": 790,
            "atlasMemberName": "talents-heroclass-paladin-lightsmith",
            "nodes": [
              95234,
              110257,
              95233,
              95228,
              95235,
              109742,
              95231,
              95232,
              95236,
              109743,
              95229,
              95237,
              95238,
              109744,
              95230
            ]
          },
          {
            "id": 123358,
            "type": "subtree",
            "name": "Templar",
            "traitSubTreeId": 48,
            "traitTreeId": 790,
            "atlasMemberName": "talents-heroclass-paladin-templar",
            "nodes": [
              95180,
              95183,
              95187,
              95177,
              109747,
              95179,
              95178,
              95181,
              109746,
              95185,
              95184,
              95186,
              109745,
              95182
            ]
          }
        ]
      }
    ]
  },
  "source_warnings": [
    {
      "source": "wowhead",
      "spell_id": 114154,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=114154'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 115750,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=115750'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 146956,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=146956'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 183416,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=183416'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 190784,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=190784'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 199422,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=199422'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204018,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204018'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204019,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204019'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204023,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204023'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204054,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204054'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204074,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204074'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204077,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204077'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 209389,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=209389'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 213644,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=213644'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 223817,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=223817'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 230332,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=230332'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 231663,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=231663'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 234299,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=234299'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 280373,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=280373'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 305394,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=305394'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 315924,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=315924'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 321136,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=321136'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 375576,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=375576'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 377053,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=377053'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 377128,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=377128'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378279,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378279'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378285,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378285'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378405,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378405'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378425,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378425'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378457,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378457'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378762,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378762'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378845,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378845'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 379021,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=379021'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 379022,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=379022'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 379391,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=379391'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 380188,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=380188'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 383388,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=383388'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384815,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384815'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384820,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384820'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384909,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384909'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384914,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384914'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385414,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385414'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385427,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385427'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385450,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385450'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385515,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385515'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 385633,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=385633'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 386653,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=386653'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 386738,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=386738'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 387791,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=387791'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 389539,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=389539'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 391142,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=391142'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 392928,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=392928'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 393071,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=393071'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 393114,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=393114'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 402964,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=402964'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 403530,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=403530'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 404357,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=404357'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 406101,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=406101'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 406468,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=406468'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 425518,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=425518'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 427445,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=427445'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431463,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431463'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431533,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431533'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431551,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431551'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431687,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431687'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431730,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431730'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432459,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432459'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432463,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432463'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432615,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432615'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432626,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432626'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432802,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432802'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432804,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432804'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432821,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432821'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432866,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432866'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432919,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432919'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432929,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432929'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432964,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432964'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432977,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432977'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432990,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432990'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432992,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432992'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433011,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433011'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433015,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433015'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433106,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433106'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433568,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433568'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433583,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433583'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433718,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433718'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 460720,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=460720'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469279,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469279'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469304,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469304'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469309,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469309'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469316,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469316'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469317,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469317'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469321,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469321'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469325,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469325'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469337,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469337'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469409,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469409'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469411,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469411'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469416,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469416'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469434,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469434'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469439,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469439'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469445,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469445'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469476,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469476'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469701,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469701'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469770,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469770'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469780,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469780'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469883,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469883'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469886,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469886'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1241288,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1241288'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1241945,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1241945'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1241958,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1241958'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1244019,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1244019'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1244070,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1244070'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1245354,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1245354'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1245891,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1245891'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1245979,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1245979'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1246481,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1246481'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1246488,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1246488'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1260429,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1260429'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1261525,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1261525'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1263252,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1263252'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1265541,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1265541'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1265549,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1265549'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1267203,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1267203'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1267211,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1267211'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1267215,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1267215'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1271387,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1271387'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1271466,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1271466'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1271553,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1271553'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1276945,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1276945'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1277005,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1277005'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1277162,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1277162'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1301732,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1301732'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 115675,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=115675'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 123830,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=123830'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 137026,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=137026'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 137028,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=137028'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 161800,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=161800'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 197277,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=197277'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 198137,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=198137'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 199423,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=199423'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204054,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204054'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204074,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204074'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 204301,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=204301'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 223819,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=223819'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 275779,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=275779'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 315867,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=315867'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 315921,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=315921'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 317907,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=317907'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 317920,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=317920'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 326731,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=326731'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 327977,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=327977'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 327980,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=327980'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 342348,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=342348'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 353367,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=353367'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 358934,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=358934'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 376996,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=376996'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 377129,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=377129'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378286,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378286'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 378412,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=378412'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 384376,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=384376'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 386553,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=386553'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 387792,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=387792'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 391054,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=391054'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 403460,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=403460'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 407467,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=407467'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 427453,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=427453'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 429826,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=429826'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 431398,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=431398'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432496,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432496'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 432616,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=432616'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 433717,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=433717'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 462092,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=462092'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469311,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469311'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 469413,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=469413'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1229376,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1229376'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1241413,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1241413'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1269179,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1269179'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
    },
    {
      "source": "wowhead",
      "spell_id": 1269224,
      "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=1269224'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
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
        "talent_name": "Consecrated Ground",
        "spell_id": 204054,
        "text": "Consecrated Ground now reduces movement speed by 20% in PvP combat (was 50%).",
        "date": "2026-09-24"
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
    "source_ref": "79c0b5ae8e07ef95803ebec7ced9aee06ae888de",
    "baseline_spell_ids": [
      642,
      853,
      19750,
      25780,
      26573,
      35395,
      53600,
      62124,
      76671,
      82242,
      85673,
      86102,
      105805,
      115675,
      123830,
      137026,
      161800,
      275779,
      315867,
      315921,
      317907,
      327977,
      327980,
      342348,
      353367,
      358934,
      376996,
      384376,
      391054,
      462092,
      1229376
    ],
    "pvp_spell_ids": [
      19750,
      26573,
      35395,
      53600,
      85673,
      275779,
      315867,
      384376
    ],
    "unavailable": [
      {
        "spell_id": 5502,
        "name": "Sense Undead",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 7328,
        "name": "Redemption",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 13819,
        "name": "Summon Warhorse",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 23214,
        "name": "Summon Charger",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 34767,
        "name": "Summon Thalassian Charger",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 34769,
        "name": "Summon Thalassian Warhorse",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 69820,
        "name": "Summon Sunwalker Kodo",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 69826,
        "name": "Summon Great Sunwalker Kodo",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 73629,
        "name": "Summon Exarch's Elekk",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 73630,
        "name": "Summon Great Exarch's Elekk",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 162702,
        "name": "Stat Negation Aura - Strength Tank",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 270562,
        "name": "Summon Darkforge Ram",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 270564,
        "name": "Summon Dawnforge Ram",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 290608,
        "name": "Crusader's Direhorn",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 363613,
        "name": "Summon Lightforged Ruinstrider",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      },
      {
        "spell_id": 453785,
        "name": "Earthen Ordinant's Ramolith",
        "reason": "NOT_IN_EXACT_BUILD_CLASS_DUMP"
      }
    ],
    "candidate_universe": {
      "schema": 1,
      "entries": [
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 642,
          "replaced_spell_id": 0,
          "name": "Divine Shield",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 853,
          "replaced_spell_id": 0,
          "name": "Hammer of Justice",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 5502,
          "replaced_spell_id": 0,
          "name": "Sense Undead",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 7328,
          "replaced_spell_id": 0,
          "name": "Redemption",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 13819,
          "replaced_spell_id": 0,
          "name": "Summon Warhorse",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 19750,
          "replaced_spell_id": 0,
          "name": "Flash of Light",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 19750,
              "effect_index": 1,
              "game_effect_id": 10981,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 3.156,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                19750
              ],
              "player_text": [
                "${$s1*1}]",
                "$s1]"
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 20271,
          "replaced_spell_id": 0,
          "name": "Judgment",
          "passive": false,
          "classification": "REPLACED",
          "effects": [
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                20271
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": true,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 23214,
          "replaced_spell_id": 0,
          "name": "Summon Charger",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 25780,
          "replaced_spell_id": 0,
          "name": "Righteous Fury",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 26573,
          "replaced_spell_id": 0,
          "name": "Consecration",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 81297,
              "effect_index": 1,
              "game_effect_id": 81788,
              "base_value": 0.0,
              "pvp_coefficient": 1.5,
              "current_pvp_coefficient": 1.5,
              "sp_coefficient": null,
              "ap_coefficient": 0.05,
              "published": true,
              "dependency_path": [
                26573,
                81297
              ],
              "player_text": [
                "Deals $s1 Holy damage every $26573t1 sec to enemies within $A1 yards."
              ]
            },
            {
              "source_spell_id": 204054,
              "effect_index": 2,
              "game_effect_id": 301126,
              "base_value": -50.0,
              "pvp_coefficient": 0.4,
              "current_pvp_coefficient": 0.4,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                26573,
                204054
              ],
              "player_text": [
                "Your Consecration is $s1% larger, and enemies within it have $s2% reduced movement speed."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 34767,
          "replaced_spell_id": 0,
          "name": "Summon Thalassian Charger",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 34769,
          "replaced_spell_id": 0,
          "name": "Summon Thalassian Warhorse",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 35395,
          "replaced_spell_id": 0,
          "name": "Crusader Strike",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 35395,
              "effect_index": 1,
              "game_effect_id": 25579,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 1.4,
              "published": true,
              "dependency_path": [
                35395
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 53600,
          "replaced_spell_id": 0,
          "name": "Shield of the Righteous",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 53600,
              "effect_index": 1,
              "game_effect_id": 46256,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.95,
              "published": true,
              "dependency_path": [
                53600
              ],
              "player_text": [
                "Slams enemies in front of you with your shield, causing $s1 Holy damage, and increasing your Armor by $?c1["
              ]
            },
            {
              "source_spell_id": 403460,
              "effect_index": 1,
              "game_effect_id": 1050431,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 1.25,
              "published": true,
              "dependency_path": [
                53600,
                403460
              ],
              "player_text": []
            },
            {
              "source_spell_id": 407467,
              "effect_index": 1,
              "game_effect_id": 1070945,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 1.25,
              "published": true,
              "dependency_path": [
                53600,
                407467
              ],
              "player_text": []
            },
            {
              "source_spell_id": 386553,
              "effect_index": 1,
              "game_effect_id": 1020731,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.227273,
              "published": true,
              "dependency_path": [
                53600,
                386568,
                386553
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 62124,
          "replaced_spell_id": 0,
          "name": "Hand of Reckoning",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 69820,
          "replaced_spell_id": 0,
          "name": "Summon Sunwalker Kodo",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 69826,
          "replaced_spell_id": 0,
          "name": "Summon Great Sunwalker Kodo",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 73629,
          "replaced_spell_id": 0,
          "name": "Summon Exarch's Elekk",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 73630,
          "replaced_spell_id": 0,
          "name": "Summon Great Exarch's Elekk",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 76671,
          "replaced_spell_id": 0,
          "name": "Mastery: Divine Bulwark",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 82242,
          "replaced_spell_id": 0,
          "name": "Parry",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 85673,
          "replaced_spell_id": 0,
          "name": "Word of Glory",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 85673,
              "effect_index": 1,
              "game_effect_id": 86977,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 4.158,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                85673
              ],
              "player_text": []
            },
            {
              "source_spell_id": 378412,
              "effect_index": 1,
              "game_effect_id": 1006803,
              "base_value": 0.0,
              "pvp_coefficient": 0.6,
              "current_pvp_coefficient": 0.6,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                85673,
                378412
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 86102,
          "replaced_spell_id": 0,
          "name": "Plate Specialization",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 105805,
          "replaced_spell_id": 0,
          "name": "Sanctuary",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 115675,
          "replaced_spell_id": 0,
          "name": "Boundless Conviction",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 123830,
          "replaced_spell_id": 0,
          "name": "Block",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 137026,
          "replaced_spell_id": 0,
          "name": "Paladin",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 137028,
          "replaced_spell_id": 0,
          "name": "Protection Paladin",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [
            {
              "source_spell_id": 137028,
              "effect_index": 5,
              "game_effect_id": 191091,
              "base_value": 350.0,
              "pvp_coefficient": 0.57,
              "current_pvp_coefficient": 0.57,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": false,
              "dependency_path": [
                137028
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 161800,
          "replaced_spell_id": 0,
          "name": "Riposte",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 162702,
          "replaced_spell_id": 0,
          "name": "Stat Negation Aura - Strength Tank",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 270562,
          "replaced_spell_id": 0,
          "name": "Summon Darkforge Ram",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 270564,
          "replaced_spell_id": 0,
          "name": "Summon Dawnforge Ram",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 275779,
          "replaced_spell_id": 20271,
          "name": "Judgment",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 275779,
              "effect_index": 1,
              "game_effect_id": 729049,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 1.9,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 197277,
              "effect_index": 1,
              "game_effect_id": 289735,
              "base_value": 20.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277
              ],
              "player_text": []
            },
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": []
            },
            {
              "source_spell_id": 197277,
              "effect_index": 1,
              "game_effect_id": 289735,
              "base_value": 20.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277
              ],
              "player_text": []
            },
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 275779,
          "replaced_spell_id": 20271,
          "name": "Judgment",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 275779,
              "effect_index": 1,
              "game_effect_id": 729049,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": 1.9,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 197277,
              "effect_index": 1,
              "game_effect_id": 289735,
              "base_value": 20.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277
              ],
              "player_text": []
            },
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": []
            },
            {
              "source_spell_id": 197277,
              "effect_index": 1,
              "game_effect_id": 289735,
              "base_value": 20.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277
              ],
              "player_text": []
            },
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                275779,
                197277,
                20271
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": true
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 290608,
          "replaced_spell_id": 0,
          "name": "Crusader's Direhorn",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 315867,
          "replaced_spell_id": 0,
          "name": "Judgment",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 20271,
              "effect_index": 1,
              "game_effect_id": 11347,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 1.00739,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                315867,
                220637,
                20271
              ],
              "player_text": [
                "Judges the target, dealing $s1 Holy damage$?s231663["
              ]
            },
            {
              "source_spell_id": 20271,
              "effect_index": 3,
              "game_effect_id": 1124674,
              "base_value": 0.0,
              "pvp_coefficient": 1.2,
              "current_pvp_coefficient": 1.2,
              "sp_coefficient": 0.755547,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                315867,
                220637,
                20271
              ],
              "player_text": []
            },
            {
              "source_spell_id": 197277,
              "effect_index": 1,
              "game_effect_id": 289735,
              "base_value": 20.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                315867,
                220637,
                20271,
                197277
              ],
              "player_text": []
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 315921,
          "replaced_spell_id": 0,
          "name": "Word of Glory",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 317907,
          "replaced_spell_id": 0,
          "name": "Mastery: Divine Bulwark",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 327977,
          "replaced_spell_id": 0,
          "name": "Judgment",
          "passive": true,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 327980,
          "replaced_spell_id": 0,
          "name": "Consecration",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 342348,
          "replaced_spell_id": 0,
          "name": "Crusader Strike",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 353367,
          "replaced_spell_id": 0,
          "name": "Aegis of Light",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 358934,
          "replaced_spell_id": 0,
          "name": "Aegis of Light",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 363613,
          "replaced_spell_id": 0,
          "name": "Summon Lightforged Ruinstrider",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 376996,
          "replaced_spell_id": 0,
          "name": "Seasoned Warhorse",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 384376,
          "replaced_spell_id": 0,
          "name": "Avenging Wrath",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [
            {
              "source_spell_id": 326731,
              "effect_index": 1,
              "game_effect_id": 817884,
              "base_value": 0.0,
              "pvp_coefficient": 1.0,
              "current_pvp_coefficient": 1.0,
              "sp_coefficient": null,
              "ap_coefficient": 0.135,
              "published": true,
              "dependency_path": [
                384376,
                31884,
                326731
              ],
              "player_text": []
            },
            {
              "source_spell_id": 204074,
              "effect_index": 1,
              "game_effect_id": 301163,
              "base_value": -50.0,
              "pvp_coefficient": 0.6666,
              "current_pvp_coefficient": 0.6666,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                384376,
                31884,
                53376,
                389539,
                204074
              ],
              "player_text": [
                "Avenging Wrath and Sentinel have $s1% reduced cooldown and $s2% reduced duration."
              ]
            },
            {
              "source_spell_id": 204074,
              "effect_index": 2,
              "game_effect_id": 1247913,
              "base_value": -40.0,
              "pvp_coefficient": 0.6666,
              "current_pvp_coefficient": 0.6666,
              "sp_coefficient": null,
              "ap_coefficient": null,
              "published": true,
              "dependency_path": [
                384376,
                31884,
                53376,
                389539,
                204074
              ],
              "player_text": [
                "Avenging Wrath and Sentinel have $s1% reduced cooldown and $s2% reduced duration."
              ]
            }
          ],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 391054,
          "replaced_spell_id": 0,
          "name": "Intercession",
          "passive": false,
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 0,
          "spell_id": 453785,
          "replaced_spell_id": 0,
          "name": "Earthen Ordinant's Ramolith",
          "passive": false,
          "classification": "NOT_IN_CLASS_DUMP",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 462092,
          "replaced_spell_id": 0,
          "name": "Paladin",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "BASE_ABILITY",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 462095,
          "replaced_spell_id": 0,
          "name": "Protection Paladin",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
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
          "class_id": 2,
          "spec_id": 66,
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
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 1256936,
          "replaced_spell_id": 0,
          "name": "Protection Paladin",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
          "effects": [],
          "drustvar_candidate": false,
          "aura_candidate": false
        },
        {
          "class_id": 2,
          "spec_id": 66,
          "spell_id": 1305063,
          "replaced_spell_id": 0,
          "name": "Protection Paladin",
          "passive": false,
          "source_table": "specialization_spells",
          "classification": "SPECIALIZATION_AURA",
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
          "spell_id": 59542,
          "replaced_spell_id": 0,
          "name": "Gift of the Naaru",
          "passive": false,
          "scope": "race",
          "race_mask": 1024,
          "class_mask": 2,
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
          "spell_id": 155145,
          "replaced_spell_id": 0,
          "name": "Arcane Torrent",
          "passive": false,
          "scope": "race",
          "race_mask": 512,
          "class_mask": 2,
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
  "slug": "paladin-protection",
  "generated_at": "2026-12-11T15:56:37.225084+00:00",
  "validation": {
    "abilities": 8,
    "abilities_with_pvp_mechanics": 8,
    "talents": 144,
    "changed_tooltips": 27,
    "talents_with_pvp_mechanics": 38,
    "unique_nodes": 117,
    "tree_build": "12.1.7.71319",
    "simc_build": "12.1.7.71319",
    "drustvar_builds": [
      "12.1.5.70783"
    ],
    "verification_status": "VERIFIED",
    "fetch_error_count": 0,
    "source_warning_count": 178,
    "unresolved_count": 0,
    "review_required_count": 0,
    "fetch_error_examples": [],
    "source_warning_examples": [
      {
        "source": "wowhead",
        "spell_id": 114154,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=114154'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 115750,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=115750'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 146956,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=146956'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 183416,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=183416'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      },
      {
        "source": "wowhead",
        "spell_id": 190784,
        "error": "HTTPStatusError: Client error '403 Forbidden' for url 'https://www.wowhead.com/spell=190784'\nFor more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403"
      }
    ],
    "unresolved_examples": [],
    "review_required_examples": [],
    "replay_verified": true
  },
  "source_snapshot": {
    "snapshot_hash": "f765ad6904ec86816212d4fcf20d7135a7679af82a6cb6bea06aa5f538a9c02d",
    "captured_at": "2026-12-11T15:42:14.262523+00:00",
    "parser_hash": "3a93102d80720f9b14836a88e49a5b322e7121217ea76a3465b41bc65afc8528",
    "captured_parser_hash": "3a93102d80720f9b14836a88e49a5b322e7121217ea76a3465b41bc65afc8528",
    "archival_replay": false,
    "evidence_hash": "1d82eaee7a6b9f034b9a4c52a65f144089449b74fefc9ee65bd26daf246e73c6"
  },
  "coverage": {
    "schema": 1,
    "effect_count": 76,
    "effects": [
      {
        "key": [
          "abilities",
          19750,
          19750,
          19750,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 3.156,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          26573,
          26573,
          204054,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          26573,
          26573,
          81297,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.05,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          197277,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          "abilities",
          275779,
          275779,
          20271,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          20271,
          3
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          275779,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.9,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          315867,
          315867,
          197277,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          "abilities",
          315867,
          315867,
          20271,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          315867,
          315867,
          20271,
          3
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          35395,
          35395,
          35395,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.4,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          204074,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          204074,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          386553,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.227273,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          403460,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          407467,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          53600,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.95,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          85673,
          85673,
          378412,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          85673,
          85673,
          85673,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 4.158,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102430,
          204019,
          204301,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.325,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102431,
          53595,
          53595,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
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
          102437,
          378285,
          378286,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.12,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102440,
          204074,
          204074,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102440,
          204074,
          204074,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102445,
          31850,
          31850,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.5,
          "final_pvp_value": -45.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102448,
          31884,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102466,
          389539,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102471,
          31935,
          31935,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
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
          102471,
          31935,
          378286,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.12,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102472,
          378405,
          378412,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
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
          102474,
          1246488,
          1241413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.2375,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102518,
          204054,
          204054,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102583,
          633,
          387792,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102583,
          633,
          633,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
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
          102583,
          633,
          633,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          102587,
          385633,
          317920,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          102590,
          231663,
          231663,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          102595,
          384820,
          384820,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -60000.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": -30000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102620,
          469309,
          469311,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 3.75,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 2.85,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.35,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          427453,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.544,
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.289408,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 10.4516,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          429826,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.68,
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.36175999999999997,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 5.22,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          431398,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.52136,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117878,
          469701,
          432616,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.04,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117882,
          432459,
          432496,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117882,
          432459,
          432496,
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
          117884,
          433106,
          137028,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 350.0,
          "spell_pvp_multiplier": 0.57,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.57,
          "final_pvp_value": 199.49999999999997,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117886,
          432821,
          432496,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117886,
          432821,
          432496,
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
          128240,
          406468,
          403460,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128241,
          1241958,
          1241958,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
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
          128244,
          223817,
          223819,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 15.0,
          "spell_pvp_multiplier": 0.666667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": 10.000005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128252,
          377128,
          377129,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.0625,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128252,
          377128,
          81297,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.05,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128254,
          469411,
          469413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.27778,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.25000200000000006,
          "final_pvp_value": null,
          "simc_sp_coefficient": 5.4,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128255,
          387791,
          387792,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128258,
          469316,
          469316,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          128262,
          199422,
          199423,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 20.0,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          133481,
          1241288,
          1241413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.2375,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136001,
          433718,
          433717,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.84,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136003,
          1260429,
          1260429,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136003,
          1260429,
          198137,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136004,
          1261525,
          1261525,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.33,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.33,
          "final_pvp_value": 6.6000000000000005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136005,
          432929,
          198137,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136184,
          1263252,
          1263252,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 1.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": 35.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -60.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -15.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137020,
          1267215,
          1269179,
          1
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
          137020,
          1267215,
          1269224,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 5.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137857,
          378425,
          378425,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137857,
          378425,
          378425,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "semantic_hash": "fa7f34bf1bb125335919e71976fefbe1750baf0a60e2f45f9d326b6d6d9eadec",
    "independent_effects": [
      {
        "key": [
          "abilities",
          19750,
          19750,
          19750,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 3.156,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          26573,
          26573,
          204054,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          26573,
          26573,
          81297,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.05,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          197277,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          "abilities",
          275779,
          275779,
          20271,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          20271,
          3
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          275779,
          275779,
          275779,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.9,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          315867,
          315867,
          197277,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          "abilities",
          315867,
          315867,
          20271,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 1.00739,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          315867,
          315867,
          20271,
          3
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.2,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9119999999999999,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.755547,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          35395,
          35395,
          35395,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.4,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          204074,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          204074,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          384376,
          384376,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          386553,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.227273,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          403460,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          407467,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          53600,
          53600,
          53600,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.95,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          85673,
          85673,
          378412,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
          "final_pvp_value": 0.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "abilities",
          85673,
          85673,
          85673,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 4.158,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102430,
          204019,
          204301,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.325,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102437,
          378285,
          378286,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.12,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102440,
          204074,
          204074,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -33.33,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102440,
          204074,
          204074,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -40.0,
          "spell_pvp_multiplier": 0.6666,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.6666,
          "final_pvp_value": -26.663999999999998,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102445,
          31850,
          31850,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.5,
          "final_pvp_value": -45.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102448,
          31884,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102466,
          389539,
          326731,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.135,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102471,
          31935,
          378286,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.12,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102472,
          378405,
          378412,
          1
        ],
        "amount_kind": "periodic",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.6,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.54,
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
          102474,
          1246488,
          1241413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.2375,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102518,
          204054,
          204054,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
          "final_pvp_value": -20.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102583,
          633,
          387792,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102583,
          633,
          633,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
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
          102583,
          633,
          633,
          2
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -30.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -20.1,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102587,
          385633,
          317920,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          102587,
          385633,
          317920,
          4
        ],
        "amount_kind": null,
        "values": {
          "base_value": 0.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          102590,
          231663,
          231663,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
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
          102595,
          384820,
          384820,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -60000.0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.5,
          "final_pvp_multiplier": 0.5,
          "final_pvp_value": -30000.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          102620,
          469309,
          469311,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 3.75,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 2.85,
          "final_pvp_value": null,
          "simc_sp_coefficient": 0.35,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          427453,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.544,
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.289408,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 10.4516,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          429826,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.68,
          "aura_factor": 0.5319999999999999,
          "final_pvp_multiplier": 0.36175999999999997,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 5.22,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117813,
          427445,
          431398,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.52136,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117878,
          469701,
          432616,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.04,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117882,
          432459,
          432496,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117882,
          432459,
          432496,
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
          117884,
          433106,
          137028,
          5
        ],
        "amount_kind": null,
        "values": {
          "base_value": 350.0,
          "spell_pvp_multiplier": 0.57,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.57,
          "final_pvp_value": 199.49999999999997,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117886,
          432821,
          432496,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 150.0,
          "spell_pvp_multiplier": 0.66667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.66667,
          "final_pvp_value": 100.0005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          117886,
          432821,
          432496,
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
          128240,
          406468,
          403460,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.25,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128241,
          1241958,
          1241958,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 50.0,
          "spell_pvp_multiplier": 0.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.4,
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
          128244,
          223817,
          223819,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 15.0,
          "spell_pvp_multiplier": 0.666667,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.666667,
          "final_pvp_value": 10.000005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128252,
          377128,
          377129,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.0625,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128252,
          377128,
          81297,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.5,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 1.1400000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 0.05,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128254,
          469411,
          469413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 0.27778,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.25000200000000006,
          "final_pvp_value": null,
          "simc_sp_coefficient": 5.4,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128255,
          387791,
          387792,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 30.0,
          "spell_pvp_multiplier": 1.66,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.66,
          "final_pvp_value": 49.8,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          128258,
          469316,
          469316,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.5,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.5,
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
          128262,
          199422,
          199423,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.9,
          "final_pvp_multiplier": 0.9,
          "final_pvp_value": null,
          "simc_sp_coefficient": 20.0,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          133481,
          1241288,
          1241413,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.3,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.9880000000000001,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.2375,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136001,
          433718,
          433717,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.84,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136003,
          1260429,
          1260429,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": 100.0,
          "spell_pvp_multiplier": 0.75,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.75,
          "final_pvp_value": 75.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136003,
          1260429,
          198137,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136004,
          1261525,
          1261525,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 20.0,
          "spell_pvp_multiplier": 0.33,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.33,
          "final_pvp_value": 6.6000000000000005,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136005,
          432929,
          198137,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 1.44,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136184,
          1263252,
          1263252,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": 25.0,
          "spell_pvp_multiplier": 1.4,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 1.4,
          "final_pvp_value": 35.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -60.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -15.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          136485,
          1265541,
          1265541,
          3
        ],
        "amount_kind": null,
        "values": {
          "base_value": -20.0,
          "spell_pvp_multiplier": 0.25,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.25,
          "final_pvp_value": -5.0,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137020,
          1267215,
          1269179,
          1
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
          137020,
          1267215,
          1269224,
          1
        ],
        "amount_kind": "direct",
        "values": {
          "base_value": 0,
          "spell_pvp_multiplier": 1.0,
          "aura_factor": 0.76,
          "final_pvp_multiplier": 0.76,
          "final_pvp_value": null,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": 5.0,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137857,
          378425,
          378425,
          1
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      },
      {
        "key": [
          "talents",
          137857,
          378425,
          378425,
          2
        ],
        "amount_kind": null,
        "values": {
          "base_value": -15.0,
          "spell_pvp_multiplier": 0.67,
          "aura_factor": 1.0,
          "final_pvp_multiplier": 0.67,
          "final_pvp_value": -10.05,
          "simc_sp_coefficient": null,
          "simc_ap_coefficient": null,
          "scaled_base_value": null,
          "scaled_final_pvp_value": null
        }
      }
    ],
    "independent_hash": "86612959078c34ce16391ab606505b35c470d882b62b3292db514fda7651ff0f"
  }
};
