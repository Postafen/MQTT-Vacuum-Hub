"""Cleaning started by hand shows in the schedule's calendar."""
import pytest
from pytest_homeassistant_custom_component.common import async_fire_mqtt_message

from homeassistant.core import HomeAssistant

from custom_components.mqtt_vacuum_hub.const import DOMAIN
from custom_components.mqtt_vacuum_hub.manual import ManualRuns

from .test_scheduler import BASE, THURSDAY, setup, status, weekly_plan  # noqa: F401

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")
NOW = f"{THURSDAY}T08:00:00"


def test_starts_and_ends():
    m = ManualRuns()
    m.update("r1", "docked", today=THURSDAY, now_iso=NOW, planned=False)
    m.update("r1", "cleaning", today=THURSDAY, now_iso=NOW, planned=False, job={"segments": ["16"]}, job_age=3)
    assert m.active("r1")["rooms"] == ["16"]
    m.update("r1", "returning", today=THURSDAY, now_iso=NOW, planned=False)
    ended = m.update("r1", "docked", today=THURSDAY, now_iso=NOW, planned=False)
    assert ended["state"] == "done"
    assert m.calendar_items(THURSDAY, {"r1": {"16": "Kitchen"}})[0]["detail"] == "Kitchen"


def test_old_command_doesnt_name_the_rooms():
    m = ManualRuns()
    m.update("r1", "idle", today=THURSDAY, now_iso=NOW, planned=False)
    m.update("r1", "cleaning", today=THURSDAY, now_iso=NOW, planned=False, job={"segments": ["16"]}, job_age=900)
    assert m.active("r1")["rooms"] is None


def test_plan_runs_are_not_hand_runs():
    m = ManualRuns()
    m.update("r1", "docked", today=THURSDAY, now_iso=NOW, planned=False)
    m.update("r1", "cleaning", today=THURSDAY, now_iso=NOW, planned=True)
    assert m.entries == []


def test_nothing_recorded_on_first_status_after_restart():
    m = ManualRuns()
    m.update("r1", "cleaning", today=THURSDAY, now_iso=NOW, planned=False)
    assert m.entries == []


async def test_card_start_shows_in_calendar(hass: HomeAssistant, setup, mqtt_mock):  # noqa: F811
    sched, entry, _ = setup
    robot = hass.data[DOMAIN][entry.entry_id]
    await robot.async_command("clean_segments", {"segment_ids": ["16"]})
    status(hass, "cleaning")
    await hass.async_block_till_done()
    today = next(d for d in sched.snapshot()["calendar"] if d["date"] == THURSDAY)
    item = next(i for i in today["items"] if i.get("manual"))
    assert item["status"] == "running" and item["robot"] == entry.entry_id and item["detail"] == "Kitchen"
    status(hass, "returning")
    status(hass, "docked")
    await hass.async_block_till_done()
    today = next(d for d in sched.snapshot()["calendar"] if d["date"] == THURSDAY)
    assert next(i for i in today["items"] if i.get("manual"))["status"] == "done"


async def test_run_now_is_the_plans_run(hass: HomeAssistant, setup, mqtt_mock):  # noqa: F811
    sched, entry, _ = setup
    plan = await sched.async_save_plan(weekly_plan(entry))
    await sched.async_run_now(plan["id"])
    status(hass, "cleaning")
    await hass.async_block_till_done()
    today = next(d for d in sched.snapshot()["calendar"] if d["date"] == THURSDAY)
    assert not any(i.get("manual") for i in today["items"])
    assert any(i["plan"] == plan["id"] for i in today["items"])


async def test_hand_run_notes_rooms_it_couldnt_reach(hass: HomeAssistant, setup, mqtt_mock):  # noqa: F811
    from pytest_homeassistant_custom_component.common import async_fire_mqtt_message

    from .conftest import KITCHEN_LANES, map_payload

    sched, entry, _ = setup
    robot = hass.data[DOMAIN][entry.entry_id]
    await robot.async_command("operation", {"operation": "START"})  # whole home, from the card
    status(hass, "cleaning")
    await hass.async_block_till_done()
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
    await hass.async_block_till_done()
    status(hass, "docked")
    await hass.async_block_till_done()
    today = next(d for d in sched.snapshot()["calendar"] if d["date"] == THURSDAY)
    item = next(i for i in today["items"] if i.get("manual"))
    assert item["status"] == "partial"
    # the whole home: it only says what it missed, not every room it got to
    assert item["detail"] == "Couldn't reach Living room"
