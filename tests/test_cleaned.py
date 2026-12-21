"""Remembering which rooms were cleaned today."""

from custom_components.mqtt_vacuum_hub.cleaned import DWELL_SECONDS, CleanedToday, is_mopping

DAY = "2026-12-21"


def feed(c, t, room, cleaning=True, mopping=False, today=DAY):
    return c.update(today=today, now=t, cleaning=cleaning, room=room, mopping=mopping)


def test_room_counts_after_a_while_cleaning_in_it():
    c = CleanedToday()
    assert not feed(c, 0, "16")
    assert not feed(c, DWELL_SECONDS - 1, "16")
    assert feed(c, DWELL_SECONDS, "16")
    assert c.rooms_on(DAY) == {"16": "vacuum"}
    # passing through another room quickly doesn't count
    feed(c, 100, "17")
    feed(c, 110, "18")
    assert c.rooms_on(DAY) == {"16": "vacuum"}


def test_not_while_docked_or_paused():
    c = CleanedToday()
    feed(c, 0, "16", cleaning=False)
    feed(c, 100, "16", cleaning=False)
    assert c.rooms_on(DAY) == {}


def test_mopped_stays_mopped_and_resets_next_day():
    c = CleanedToday()
    feed(c, 0, "16", mopping=True)
    feed(c, 60, "16", mopping=True)
    feed(c, 61, "17")
    feed(c, 200, "16")  # vacuumed again later: still counts as mopped today
    feed(c, 300, "16")
    assert c.rooms_on(DAY) == {"16": "mop"}
    restored = CleanedToday(c.as_dict())
    assert restored.rooms_on(DAY) == {"16": "mop"}
    assert restored.rooms_on("2026-12-22") == {}
    assert feed(restored, 0, None, cleaning=False, today="2026-12-22")  # cleared at midnight
    assert restored.rooms == {}


def test_is_mopping():
    op = lambda v: {"presets": {"OperationModeControlCapability": {"value": v}}}  # noqa: E731
    assert is_mopping(op("vacuum_then_mop")) and is_mopping(op("mop"))
    assert not is_mopping(op("vacuum"))
    water = lambda w, mop: {"presets": {"WaterUsageControlCapability": {"value": w}}, "attachments": {"mop": mop}}  # noqa: E731
    assert is_mopping(water("medium", True))
    assert not is_mopping(water("off", True)) and not is_mopping(water("high", False))


def test_coverage_decides_when_there_is_a_path():
    c = CleanedToday()
    # half the Kitchen covered counts, a quick pass through the Living room doesn't
    assert c.update(today=DAY, now=0, cleaning=True, room="16", mopping=False, coverage={"16": 0.62, "17": 0.08})
    assert c.rooms_on(DAY) == {"16": "vacuum"}
    # not while docked, even if the path from the last run is still on the map
    c2 = CleanedToday()
    assert not c2.update(today=DAY, now=0, cleaning=False, room=None, mopping=False, coverage={"16": 0.9})
