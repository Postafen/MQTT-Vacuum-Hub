"""The scheduler inside Home Assistant: starting, presence, pausing and notifications."""

import json

import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_mqtt_message,
    async_mock_service,
)

from homeassistant.core import HomeAssistant

from custom_components.mqtt_vacuum_hub.const import DOMAIN, SCHEDULER

from .conftest import KITCHEN_LANES, map_payload

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")

BASE = "valetudo/RobotOne"
THURSDAY = "2026-12-17"


@pytest.fixture
async def setup(hass: HomeAssistant, mqtt_mock, freezer):
    freezer.move_to(f"{THURSDAY} 08:00:00-08:00")  # tests run in US/Pacific
    hass.states.async_set("person.one", "home")
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Example Robot",
        unique_id=BASE,
        data={"prefix": "valetudo", "identifier": "RobotOne", "host": None},
        options={"areas": {}, "known_segments": ["16", "17"]},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    status(hass, "docked")
    async_fire_mqtt_message(hass, f"{BASE}/MapData/segments", json.dumps({"16": "Kitchen", "17": "Living room"}))
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload())
    await hass.async_block_till_done()
    calls = async_mock_service(hass, "notify", "phone")
    return hass.data[SCHEDULER], entry, calls


def status(hass, value):
    async_fire_mqtt_message(hass, f"{BASE}/StatusStateAttribute/status", value)


def published(mqtt_mock):
    out = [(c.args[0], c.args[1]) for c in mqtt_mock.async_publish.call_args_list]
    mqtt_mock.async_publish.reset_mock()
    return out


def weekly_plan(entry, **kw):
    plan = {
        "robot": entry.entry_id,
        "name": "Kitchen and living room",
        "repeat": {"type": "weekly", "days": [3]},  # Thursday
        "rooms": ["16", "17"],
        "window": {"start": "09:00", "end": "17:00"},
        "presence": {"only_when_away": True, "on_return": "resume", "if_never_empty": "tomorrow"},
        "notify": {
            "reminder": {"enabled": True, "time": "08:30", "message": "Pick things up", "to": ["notify.phone"]},
            "start": {"enabled": True, "message": "{robot} started: {rooms}", "to": ["notify.phone"]},
            "end": {"enabled": True, "message": "Done in {time}", "to": ["notify.phone"]},
        },
    }
    plan.update(kw)
    return plan


async def tick(hass, scheduler, freezer, when=None):
    if when:
        freezer.move_to(f"{THURSDAY} {when}:00-08:00")
    await scheduler._async_tick()
    await hass.async_block_till_done()


async def test_waits_for_empty_house_pauses_and_resumes(hass, setup, freezer, mqtt_mock):
    scheduler, entry, calls = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry))
    published(mqtt_mock)

    await tick(hass, scheduler, freezer, "08:40")
    assert [c.data["message"] for c in calls] == ["Pick things up"]
    assert scheduler.data["runs"][plan["id"]]["state"] == "waiting"

    await tick(hass, scheduler, freezer, "10:00")  # someone's home: keep waiting
    assert scheduler.data["runs"][plan["id"]]["state"] == "waiting"
    assert published(mqtt_mock) == []

    hass.states.async_set("person.one", "not_home")
    await tick(hass, scheduler, freezer)
    sent = published(mqtt_mock)
    clean = [json.loads(p) for t, p in sent if t.endswith("MapSegmentationCapability/clean/set")]
    assert clean and clean[0]["segment_ids"] == ["16", "17"]
    # the old default start text was upgraded to the new one, with the task and rooms filled in
    assert calls[-1].data["message"] == "Example Robot started to clean the Kitchen and Living room."
    status(hass, "cleaning")
    await hass.async_block_till_done()

    # the robot finishes the kitchen, then someone comes home
    scheduler.data["runs"][plan["id"]]["done_rooms"] = ["16"]
    hass.states.async_set("person.one", "home")
    await tick(hass, scheduler, freezer, "10:30")
    assert ("valetudo/RobotOne/BasicControlCapability/operation/set", "HOME") in published(mqtt_mock)
    status(hass, "returning")
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer)
    assert scheduler.data["runs"][plan["id"]]["state"] == "paused"

    # house empty again: continue with the room that's left
    hass.states.async_set("person.one", "not_home")
    await tick(hass, scheduler, freezer, "11:00")
    clean = [json.loads(p) for t, p in published(mqtt_mock) if t.endswith("clean/set")]
    assert clean[0]["segment_ids"] == ["17"]
    status(hass, "cleaning")
    await hass.async_block_till_done()
    scheduler.data["runs"][plan["id"]]["coverage"] = {"16": 0.9, "17": 0.85}  # it covered both rooms
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "11:40")
    assert scheduler.data["runs"][plan["id"]]["state"] == "done"
    assert scheduler.data["last_done"][plan["id"]] == THURSDAY
    assert calls[-1].data["message"].startswith("Done in")
    snap = scheduler.snapshot()
    day = next(d for d in snap["calendar"] if d["date"] == THURSDAY)
    assert day["items"] == [{"plan": plan["id"], "status": "done", "detail": "Kitchen and Living room cleaned"}]


async def test_nobody_leaves_moves_to_tomorrow(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}))
    await tick(hass, scheduler, freezer, "12:00")
    await tick(hass, scheduler, freezer, "17:05")
    assert scheduler.data["runs"][plan["id"]]["state"] == "moved"
    assert scheduler.data["moved"][plan["id"]] == "2026-12-18"
    friday = next(d for d in scheduler.snapshot()["calendar"] if d["date"] == "2026-12-18")
    assert friday["items"] == [{"plan": plan["id"], "status": "planned", "detail": ""}]


async def test_run_anyway_at_latest_start(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    presence = {"only_when_away": True, "on_return": "resume", "if_never_empty": "run_anyway"}
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}, presence=presence))
    await tick(hass, scheduler, freezer, "12:00")
    published(mqtt_mock)
    await tick(hass, scheduler, freezer, "17:05")
    assert scheduler.data["runs"][plan["id"]]["state"] == "running"
    assert any(t.endswith("clean/set") for t, _ in published(mqtt_mock))
    # it doesn't go home when someone is there: that's why it was forced
    await tick(hass, scheduler, freezer, "17:10")
    assert not any(p == "HOME" for _, p in published(mqtt_mock))


async def test_vacuum_only_skipped_when_mopped(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    nobody = {"only_when_away": False}
    mop = await scheduler.async_save_plan(
        weekly_plan(entry, notify={}, presence=nobody, rooms=[], mode={"operation_mode": "vacuum_and_mop"})
    )
    quick = await scheduler.async_save_plan(
        weekly_plan(entry, notify={}, presence=nobody, mode={"operation_mode": "vacuum"}, skip_if_mopped=True)
    )
    await tick(hass, scheduler, freezer, "09:30")
    assert scheduler.data["runs"][quick["id"]]["state"] == "skipped"
    assert scheduler.data["runs"][mop["id"]]["state"] == "running"


async def test_auto_off_and_resume_date(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}, presence={"only_when_away": False}))
    await scheduler.async_set_auto(False, "2026-12-24")
    published(mqtt_mock)
    await tick(hass, scheduler, freezer, "10:00")
    assert plan["id"] not in scheduler.data["runs"]
    assert published(mqtt_mock) == []
    freezer.move_to("2026-12-24 08:00:00-08:00")
    await scheduler._async_tick()
    assert scheduler.data["auto"] is True


async def test_websocket_schedule(hass, setup, hass_ws_client):
    scheduler, entry, _ = setup
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": f"{DOMAIN}/schedule/subscribe"})
    assert (await ws.receive_json())["success"]
    first = (await ws.receive_json())["event"]
    assert first["plans"] == [] and len(first["calendar"]) == 21
    assert first["robots"][0]["rooms"] == {"16": "Kitchen", "17": "Living room"}

    await ws.send_json({"id": 2, "type": f"{DOMAIN}/schedule/save", "plan": weekly_plan(entry)})
    saved = await ws.receive_json()
    assert saved["success"] and saved["result"]["id"]
    update = (await ws.receive_json())["event"]
    assert update["plans"][0]["next"] == THURSDAY

    await ws.send_json({"id": 3, "type": f"{DOMAIN}/schedule/save", "plan": {"robot": "nope"}})
    err = await ws.receive_json()
    assert not err["success"] and err["error"]["code"] == "schedule_failed"


async def test_blocked_room_is_noted_but_the_run_counts_as_done(hass, setup, freezer, mqtt_mock):
    scheduler, entry, calls = setup
    notify = {"end": {"enabled": True, "message": "{robot} finished cleaning {rooms}.", "to": ["notify.phone"]}}
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify=notify, presence={"only_when_away": False}))
    await tick(hass, scheduler, freezer, "09:30")
    run = scheduler.data["runs"][plan["id"]]
    assert run["state"] == "running" and run["planned_rooms"] == ["16", "17"]
    status(hass, "cleaning")
    await hass.async_block_till_done()
    # it cleans the Kitchen in lanes, and never gets into the Living room
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
    await hass.async_block_till_done()
    freezer.tick(30)
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
    await hass.async_block_till_done()
    assert run["coverage"]["16"] > 0.8 and run["coverage"]["17"] < 0.15
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "10:30")
    assert run["state"] == "partial"
    assert run["detail"] == "Kitchen cleaned; Couldn't reach the Living room"
    assert scheduler.data["last_done"][plan["id"]] == THURSDAY  # done: not tried again tomorrow
    assert plan["id"] not in scheduler.data["moved"] and plan["id"] not in scheduler.data["carry"]
    assert calls[-1].data["message"] == "Example Robot finished cleaning the Kitchen. Couldn't reach the Living room."
    day = next(d for d in scheduler.snapshot()["calendar"] if d["date"] == THURSDAY)
    assert day["items"] == [{"plan": plan["id"], "status": "partial", "detail": "Kitchen cleaned; Couldn't reach the Living room"}]


async def test_skip_a_day_from_the_calendar_and_undo_it(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(
        weekly_plan(entry, notify={}, repeat={"type": "weekly", "days": [3, 4]}, presence={"only_when_away": True})
    )
    await tick(hass, scheduler, freezer, "08:40")
    assert scheduler.data["runs"][plan["id"]]["state"] == "waiting"

    def day(d):
        return next(x for x in scheduler.snapshot()["calendar"] if x["date"] == d)["items"]

    # skip today: today's waiting run is skipped; undo brings it back
    await scheduler.async_skip_day(plan["id"], THURSDAY, True)
    assert scheduler.data["runs"][plan["id"]]["state"] == "skipped"
    assert day(THURSDAY)[0]["status"] == "skipped"
    await scheduler.async_skip_day(plan["id"], THURSDAY, False)
    assert scheduler.data["runs"][plan["id"]]["state"] == "waiting"
    assert not [h for h in scheduler.data["history"] if h["plan"] == plan["id"]]

    # skip tomorrow: shown as skipped by you, the next run moves on, and the day itself skips it
    await scheduler.async_skip_day(plan["id"], "2026-12-18", True)
    assert day("2026-12-18") == [{"plan": plan["id"], "status": "skipped", "detail": "Skipped by you", "by_you": True}]
    freezer.move_to("2026-12-18 09:30:00-08:00")
    await scheduler._async_tick()
    assert scheduler.data["runs"][plan["id"]]["state"] == "skipped"
    # past skip days are tidied away
    freezer.move_to("2026-12-19 09:30:00-08:00")
    await scheduler._async_tick()
    assert scheduler.plan(plan["id"])["skip_dates"] == []

    with pytest.raises(Exception, match="passed"):
        await scheduler.async_skip_day(plan["id"], "2026-12-17", True)


async def test_each_plan_picks_who_must_be_away(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    hass.states.async_set("person.two", "not_home")
    # person.one is home, but this plan only waits for person.two
    presence = {"only_when_away": True, "people": ["person.two"], "on_return": "resume", "if_never_empty": "tomorrow"}
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}, presence=presence))
    await tick(hass, scheduler, freezer, "09:30")
    assert scheduler.data["runs"][plan["id"]]["state"] == "running"
    # everyone (no one picked) includes person.one, who is home
    assert scheduler.someone_home({"presence": {"people": []}})
    assert not scheduler.someone_home(plan)


def test_plans_from_before_get_the_shared_list():
    from custom_components.mqtt_vacuum_hub.scheduler import _with_people

    old = {"robot": "r", "presence": {"only_when_away": True}}
    assert _with_people(old, ["person.one"])["presence"]["people"] == ["person.one"]
    mine = {"robot": "r", "presence": {"only_when_away": True, "people": []}}
    assert _with_people(mine, ["person.one"])["presence"]["people"] == []



async def test_turn_back_on_date_must_be_after_today(hass, setup, freezer, mqtt_mock):
    scheduler, _, _ = setup
    with pytest.raises(Exception, match="after today"):
        await scheduler.async_set_auto(False, THURSDAY)  # today
    await scheduler.async_set_auto(False)
    assert scheduler.data["auto"] is False  # turning off without a date still works
    await scheduler.async_set_auto(False, "2026-12-18")
    await scheduler._async_tick()
    assert scheduler.data["auto"] is False and scheduler.data["auto_resume"] == "2026-12-18"


async def test_half_done_plan_names_its_rooms_on_both_days(hass, setup, freezer, mqtt_mock):
    """Someone comes home halfway and stays: the calendar says what got cleaned, and the next day
    which rooms are left."""
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}))
    hass.states.async_set("person.one", "not_home")
    await tick(hass, scheduler, freezer, "09:00")
    status(hass, "cleaning")
    await hass.async_block_till_done()
    scheduler.data["runs"][plan["id"]]["done_rooms"] = ["16"]  # the kitchen is done
    hass.states.async_set("person.one", "home")
    await tick(hass, scheduler, freezer, "09:30")
    status(hass, "returning")
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "09:40")
    assert scheduler.data["runs"][plan["id"]]["state"] == "paused"
    await tick(hass, scheduler, freezer, "17:05")  # nobody left again before the window ended

    snap = scheduler.snapshot()
    thursday = next(d for d in snap["calendar"] if d["date"] == THURSDAY)
    assert thursday["items"][0]["status"] == "moved"
    assert thursday["items"][0]["detail"] == "Kitchen cleaned; Living room moved to the next day"
    friday = next(d for d in snap["calendar"] if d["date"] == "2026-12-18")
    assert friday["items"][0]["status"] == "planned"
    assert friday["items"][0]["detail"] == "Left from the day before: Living room"


async def test_rooms_the_path_covered_arent_redone_the_next_day(hass, setup, freezer, mqtt_mock):
    """As on a robot that sends its path: the kitchen gets covered, someone comes home, nobody
    leaves again. The next day only the living room is cleaned, and the calendar says so."""
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}))
    hass.states.async_set("person.one", "not_home")
    await tick(hass, scheduler, freezer, "09:00")
    status(hass, "cleaning")
    await hass.async_block_till_done()
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
    await hass.async_block_till_done()
    freezer.tick(30)
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
    await hass.async_block_till_done()
    hass.states.async_set("person.one", "home")
    await tick(hass, scheduler, freezer, "09:30")
    status(hass, "returning")
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "09:40")
    await tick(hass, scheduler, freezer, "17:05")
    assert scheduler.data["carry"][plan["id"]] == ["17"]
    thursday = next(d for d in scheduler.snapshot()["calendar"] if d["date"] == THURSDAY)
    assert thursday["items"][0]["detail"] == "Kitchen cleaned; Living room moved to the next day"

    published(mqtt_mock)
    hass.states.async_set("person.one", "not_home")
    freezer.move_to("2026-12-18 09:00:00-08:00")
    await scheduler._async_tick()
    await hass.async_block_till_done()
    clean = [json.loads(p) for t, p in published(mqtt_mock) if t.endswith("clean/set")]
    assert clean and clean[0]["segment_ids"] == ["17"]
    friday = lambda: next(d for d in scheduler.snapshot()["calendar"] if d["date"] == "2026-12-18")["items"][0]  # noqa: E731
    assert friday()["detail"] == "Left from the day before: Living room"  # while it waits and runs
    status(hass, "cleaning")
    await hass.async_block_till_done()
    scheduler.data["runs"][plan["id"]]["coverage"] = {"17": 0.9}
    assert friday()["detail"] == "Left from the day before: Living room"
    status(hass, "docked")
    await hass.async_block_till_done()
    freezer.move_to("2026-12-18 10:00:00-08:00")
    await scheduler._async_tick()
    assert friday()["status"] == "done"
    assert friday()["detail"] == "Living room cleaned, left from the day before"


async def test_whole_home_done_lists_no_rooms(hass, setup, freezer, mqtt_mock):
    scheduler, entry, _ = setup
    plan = await scheduler.async_save_plan(weekly_plan(entry, notify={}, rooms=[], presence={"only_when_away": False}))
    await tick(hass, scheduler, freezer, "09:30")
    status(hass, "cleaning")
    await hass.async_block_till_done()
    scheduler.data["runs"][plan["id"]]["coverage"] = {"16": 0.9, "17": 0.8}
    status(hass, "docked")
    await hass.async_block_till_done()
    await tick(hass, scheduler, freezer, "10:30")
    day = next(d for d in scheduler.snapshot()["calendar"] if d["date"] == THURSDAY)
    assert day["items"][0] == {"plan": plan["id"], "status": "done", "detail": ""}
