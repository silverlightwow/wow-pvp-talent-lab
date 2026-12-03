import pytest

from pvpcalc.catalog import _restore_embedded_spec_description
from pvpcalc.sources import simc, wowhead


SPECS = ("First", "Second", "Third")
FIRST = "Deals [(100% of Attack Power) * 2] damage within 15 yds."
SECOND = "Heals [(100% of Spell Power) * 2] within 20 yds."
PARENT = f"Activates for 1 min.\nChild:\n[ Second: {SECOND.rstrip('.')}]\nChanneling can be canceled."


def build_dump():
    raw = """World of Warcraft 12.1.7.71238 Live
Name             : Parent (id=100)
Description      : $@spellicon200 $@spellname200:
                   $@spelldesc200
Name             : Child (id=200)
Description      : $?c2[Heals ${$s1*2} within $s2 yds.][Deals ${$s1*2} damage within $s3 yds.]
Tooltip          : Channeling can be canceled.
"""
    dump = simc.parse_dump(raw, class_slug="test")
    return simc.scope_dump_to_specialization(dump, class_name="Test", spec_name="First", spec_names=SPECS)


def repair(dump, child_text):
    page = wowhead.WowheadSpellPage(200, "Child", child_text, (), "https://example.com/200")
    return _restore_embedded_spec_description(PARENT, dump=dump,
        embedded_ids=simc.named_embedded_descriptions(dump, 100), pages={200: page},
        spec_name="First", spec_names=SPECS)


def test_embedded_description_uses_the_owned_specialization_branch():
    result = repair(build_dump(), f"4 sec cast\nFirst, Third\n{FIRST}\nSecond\n{SECOND}")
    assert result["text"] == f"Activates for 1 min.\nChild:\n{FIRST}\nChanneling can be canceled."
    assert result["source_spell_id"] == 200
    assert result["build"] == "12.1.7.71238"


def test_embedded_description_rejects_mismatched_player_text():
    with pytest.raises(ValueError, match="Cannot verify the First description"):
        repair(build_dump(), f"First\nHeals to full health.\nSecond\n{SECOND}")


def test_embedded_description_rejects_an_omitted_or_ambiguous_branch():
    with pytest.raises(ValueError, match="Cannot verify the First description"):
        repair(build_dump(), f"Second\n{SECOND}")
    with pytest.raises(ValueError, match="Cannot verify the First description"):
        repair(build_dump(), f"First\n{FIRST}\n{FIRST.replace('15 yds', '10 yds')}\nSecond\n{SECOND}")
