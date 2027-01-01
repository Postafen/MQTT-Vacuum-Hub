"""One plan, several robots: each cleans its own rooms, and you get one message."""

import json

import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_mqtt_message,
    async_mock_service,
)

from homeassistant.core import HomeAssistant

from custom_components.mqtt_vacuum_hub.const import DOMAIN, SCHEDULER

from .conftest import map_payload

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")

DOWN, UP = "valetudo/Down", "valetudo/Up"
THURSDAY = "2026-12-17"


async def add_robot(hass, ident, title):
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=title,
        unique_id=f"valetudo/{ident}",
        data={"prefix": "valetudo", "identifier": ident, "host": None},
        options={"areas": {}, "known_segments": ["16", "17"]},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def msg(hass, base, topic, payload):
    async_fire_mqtt_message(hass, f"{base}/{topic}", payload)


@pytest.fixture
async def two(hass: HomeAssistant, mqtt_mock, freezer):
    freezer.move_to(f"{THURSDAY} 08:00:00-08:00")
    down = await add_robot(hass, "Down", "Downstairs robot")
    up = await add_robot(hass, "Up", "Upstairs robot")
    for base, names in ((DOWN, {"16": "Kitchen", "17": "Hall"}), (UP, {"16": "Bedroom", "17": "Office"})):
        msg(hass, base, "StatusStateAttribute/status", "docked")
        msg(hass, base, "MapData/segments", json.dumps(names))
        msg(hass, base, "MapData/map-data", map_payload())
    # Downstairs can mop; Upstairs is a vacuum only
    msg(hass, DOWN, "$nodes", "StatusStateAttribute,MapData,BasicControlCapability,MapSegmentationCapability,OperationModeControlCapability")
    msg(hass, DOWN, "OperationModeControlCapability/preset/$format", "vacuum,mop,vacuum_and_mop")
    msg(hass, DOWN, "OperationModeControlCapability/preset", "vacuum")
    msg(hass, UP, "$nodes", "StatusStateAttribute,MapData,BasicControlCapability,MapSegmentationCapability")
    await hass.async_block_till_done()
    calls = async_mock_service(hass, "notify", "phone")
    return hass.data[SCHEDULER], down, up, calls


def plan_for(down, up, **kw):
    plan = {
        "name": "Whole home",
        "robots": [down.entry_id, up.entry_id],
        "rooms": [],
        "repeat": {"type": "weekly", "days": [3]},
        "mode": {"operation_mode": "vacuum_and_mop"},
        "window": {"start": "09:00", "end": "17:00"},
        "presence": {"only_when_away": False},
        "notify": {
            "start": {"enabled": True, "message": "{robot} started to {task} {rooms}.", "to": ["notify.phone"]},
            "end": {"enabled": True, "message": "{robot} finished {rooms}.", "to": ["notify.phone"]},
        },
    }
    plan.update(kw)
    return plan


def sent(mqtt_mock, base):
    return [(c.args[0][len(base) + 1 :], c.args[1]) for c in mqtt_mock.async_publish.call_args_list if c.args[0].startswith(base + "/")]


async def tick(hass, scheduler, freezer, when):
    freezer.move_to(f"{THURSDAY} {when}:00-08:00")
    await scheduler._async_tick()
    await hass.async_block_till_done()


async def test_both_robots_clean_their_own_home_with_one_message(hass, two, freezer, mqtt_mock):
    scheduler, down, up, calls = two
    plan = await scheduler.async_save_plan(plan_for(down, up))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, scheduler, freezer, "09:30")

    # Downstairs vacuums and mops its rooms; Upstairs can't mop, so it vacuums its own
    d = dict(sent(mqtt_mock, DOWN))
    u = dict(sent(mqtt_mock, UP))
    assert json.loads(d["MapSegmentationCapability/clean/set"])["segment_ids"] == ["16", "17"]
    assert d["OperationModeControlCapability/preset/set"] == "vacuum_and_mop"
    assert json.loads(u["MapSegmentationCapability/clean/set"])["segment_ids"] == ["16", "17"]
    assert "OperationModeControlCapability/preset/set" not in u
    assert [c.data["message"] for c in calls] == [
        "Downstairs robot and Upstairs robot started to vacuum and mop the whole home."
    ]

    for base in (DOWN, UP):
        msg(hass, base, "StatusStateAttribute/status", "cleaning")
    await hass.async_block_till_done()
    msg(hass, DOWN, "StatusStateAttribute/status", "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "10:30")
    assert len(calls) == 1  # Upstairs is still cleaning: no finished message yet
    msg(hass, UP, "StatusStateAttribute/status", "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "11:00")
    assert len(calls) == 2
    assert calls[1].data["message"] == (
        "Downstairs robot and Upstairs robot finished the whole home. Upstairs robot: vacuumed only, can't mop."
    )
    day = next(x for x in scheduler.snapshot()["calendar"] if x["date"] == THURSDAY)
    assert day["items"] == [{"plan": plan["id"], "status": "partial", "detail": "Vacuumed only, can't mop"}]


async def test_rooms_go_to_the_robot_they_belong_to(hass, two, freezer, mqtt_mock):
    scheduler, down, up, calls = two
    # just the Kitchen: Downstairs cleans it, Upstairs has nothing to do
    plan = await scheduler.async_save_plan(plan_for(down, up, rooms=[f"{down.entry_id}/16"], mode={"operation_mode": "vacuum"}))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, scheduler, freezer, "09:30")
    assert json.loads(dict(sent(mqtt_mock, DOWN))["MapSegmentationCapability/clean/set"])["segment_ids"] == ["16"]
    assert sent(mqtt_mock, UP) == []
    assert calls[0].data["message"] == "Downstairs robot started to vacuum the Kitchen."
    assert list(scheduler.data["runs"]) == [f"{plan['id']}@{down.entry_id}"]


async def test_mop_only_plan_skips_the_robot_that_cant_mop(hass, two, freezer, mqtt_mock):
    scheduler, down, up, calls = two
    plan = await scheduler.async_save_plan(plan_for(down, up, mode={"operation_mode": "mop"}, notify={}))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, scheduler, freezer, "09:30")
    assert sent(mqtt_mock, DOWN) and sent(mqtt_mock, UP) == []
    runs = scheduler._part_runs(plan["id"])
    assert runs[f"{plan['id']}@{up.entry_id}"]["detail"] == "Upstairs robot can't mop"
    day = next(x for x in scheduler.snapshot()["calendar"] if x["date"] == THURSDAY)
    assert day["items"][0]["status"] == "running"
    assert "can't mop" in day["items"][0]["detail"]


async def test_moved_whole_home_and_a_kitchen_plan_the_next_day(hass, two, freezer, mqtt_mock):
    """Both robots' whole-home vacuuming moves to Friday, where a kitchen vacuum-and-mop plan is
    due too: Downstairs vacuums all but the kitchen, mops the kitchen, and Upstairs vacuums all."""
    sched, down, up, _ = two
    hass.states.async_set("person.one", "home")
    whole = await sched.async_save_plan(
        plan_for(down, up, mode={"operation_mode": "vacuum"}, notify={},
                 repeat={"type": "interval", "every": 3, "from_last_run": True, "start": THURSDAY},
                 presence={"only_when_away": True, "if_never_empty": "tomorrow"}, skip_overlap=True)
    )
    kitchen = await sched.async_save_plan(
        plan_for(down, up, name="Kitchen", robots=[down.entry_id], rooms=[f"{down.entry_id}/16"],
                 repeat={"type": "weekly", "days": [4]}, notify={}, skip_overlap=True,
                 presence={"only_when_away": True, "if_never_empty": "tomorrow"})
    )
    freezer.move_to(f"{THURSDAY} 17:05:00-08:00")  # nobody left all Thursday
    await sched._async_tick()
    snap = sched.snapshot()
    friday = next(d for d in snap["calendar"] if d["date"] == "2026-12-18")
    hass.states.async_set("person.one", "not_home")
    freezer.move_to("2026-12-18 09:05:00-08:00")
    await sched._async_tick()
    await hass.async_block_till_done()
    assert {i["plan"] for i in friday["items"]} == {whole["id"], kitchen["id"]}
    runs = sched.data["runs"]
    assert runs[f"{whole['id']}@{down.entry_id}"]["rooms"] == ["17"]  # all but the kitchen
    assert runs[f"{whole['id']}@{up.entry_id}"]["rooms"] == []  # the whole home
    assert runs[kitchen["id"]]["rooms"] == ["16"] and runs[kitchen["id"]]["date"] == "2026-12-18"


async def test_postpone_a_day_moves_it_for_every_robot(hass, two, freezer, mqtt_mock):
    sched, down, up, _ = two
    freezer.move_to("2026-12-16 08:00:00-08:00")  # Wednesday: postpone Thursday ahead of time
    plan = await sched.async_save_plan(plan_for(down, up, notify={}))
    await sched.async_postpone_day(plan["id"], THURSDAY, True)
    cal = {d["date"]: d["items"] for d in sched.snapshot()["calendar"]}
    assert cal[THURSDAY] == [{"plan": plan["id"], "status": "moved", "detail": "Postponed by you", "by_you": True}]
    assert cal["2026-12-18"] == [{"plan": plan["id"], "status": "planned", "detail": "Postponed from the day before"}]

    freezer.move_to(f"{THURSDAY} 09:30:00-08:00")
    await sched._async_tick()
    await hass.async_block_till_done()
    assert not [p for t, p in sent(mqtt_mock, DOWN) + sent(mqtt_mock, UP) if t.endswith("clean/set")]
    parts = [f"{plan['id']}@{down.entry_id}", f"{plan['id']}@{up.entry_id}"]
    assert all(sched.data["runs"][k]["state"] == "moved" for k in parts)
    assert all(sched.data["moved"][k] == "2026-12-18" for k in parts)

    freezer.move_to("2026-12-18 09:30:00-08:00")  # Friday: both robots clean
    await sched._async_tick()
    await hass.async_block_till_done()
    assert all(sched.data["runs"][k]["state"] == "running" and sched.data["runs"][k]["date"] == "2026-12-18" for k in parts)


async def test_postpone_today_and_undo(hass, two, freezer, mqtt_mock):
    sched, down, up, _ = two
    hass.states.async_set("person.one", "home")
    plan = await sched.async_save_plan(plan_for(down, up, notify={}, presence={"only_when_away": True}))
    freezer.move_to(f"{THURSDAY} 09:30:00-08:00")
    await sched._async_tick()
    parts = [f"{plan['id']}@{down.entry_id}", f"{plan['id']}@{up.entry_id}"]
    assert all(sched.data["runs"][k]["state"] == "waiting" for k in parts)
    await sched.async_postpone_day(plan["id"], THURSDAY, True)
    assert all(sched.data["runs"][k]["state"] == "moved" for k in parts)
    await sched.async_postpone_day(plan["id"], THURSDAY, False)
    assert all(sched.data["runs"][k]["state"] == "waiting" for k in parts)  # back, waiting again
    assert not any(k in sched.data["moved"] for k in parts)


async def test_cant_postpone_while_cleaning(hass, two, freezer, mqtt_mock):
    from custom_components.mqtt_vacuum_hub.valetudo import CommandError

    sched, down, up, _ = two
    plan = await sched.async_save_plan(plan_for(down, up, notify={}))
    freezer.move_to(f"{THURSDAY} 09:30:00-08:00")
    await sched._async_tick()
    with pytest.raises(CommandError):
        await sched.async_postpone_day(plan["id"], THURSDAY, True)
