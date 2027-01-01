"""Websocket commands the cards use."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.helpers import area_registry as ar
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, SCHEDULER, SIGNAL_ROBOTS_CHANGED
from .valetudo import CHANGED_MAP, CHANGED_SEGMENTS, CommandError


def _robots(hass: HomeAssistant) -> dict:
    return hass.data.get(DOMAIN, {})


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_robots)
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_command)
    websocket_api.async_register_command(hass, ws_manual)
    for cmd in (
        ws_schedule_subscribe,
        ws_schedule_save,
        ws_schedule_delete,
        ws_schedule_enable,
        ws_schedule_skip,
        ws_schedule_skip_day,
        ws_schedule_postpone_day,
        ws_schedule_auto,
        ws_schedule_settings,
        ws_schedule_run,
    ):
        websocket_api.async_register_command(hass, cmd)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/robots"})
@callback
def ws_robots(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    connection.send_result(msg["id"], [r.info() for r in _robots(hass).values()])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/subscribe", vol.Required("entry_id"): str}
)
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Stream one robot's state and map to a card."""
    entry_id = msg["entry_id"]
    msg_id = msg["id"]
    robot = _robots(hass).get(entry_id)
    if robot is None:
        connection.send_error(msg_id, "not_found", "Robot not found")
        return

    current: dict[str, Any] = {"robot": robot, "unsub": None}

    def send(payload: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg_id, payload))

    @callback
    def on_change(changed: set[str]) -> None:
        r = current["robot"]
        payload: dict[str, Any] = {"state": r.summary()}
        if CHANGED_MAP in changed:
            payload["map"] = r.state.map
        if CHANGED_SEGMENTS in changed:
            payload["info"] = r.info()
        send(payload)

    def attach(r) -> None:
        current["robot"] = r
        current["unsub"] = r.add_listener(on_change)
        send({"info": r.info(), "state": r.summary(), "map": r.state.map})

    @callback
    def on_robots_changed() -> None:
        new = _robots(hass).get(entry_id)
        if new is current["robot"]:
            return
        if current["unsub"]:
            current["unsub"]()
            current["unsub"] = None
        if new is None:
            send({"removed": True})
            return
        attach(new)

    unsub_dispatch = async_dispatcher_connect(hass, SIGNAL_ROBOTS_CHANGED, on_robots_changed)

    @callback
    def on_areas_changed(_event: Any) -> None:
        # an area renamed or given an icon: the card shows the new name or icon right away
        send({"info": current["robot"].info()})

    unsub_areas = hass.bus.async_listen(ar.EVENT_AREA_REGISTRY_UPDATED, on_areas_changed)

    @callback
    def unsubscribe() -> None:
        unsub_dispatch()
        unsub_areas()
        if current["unsub"]:
            current["unsub"]()

    connection.subscriptions[msg_id] = unsubscribe
    connection.send_result(msg_id)
    attach(robot)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/command",
        vol.Required("entry_id"): str,
        vol.Required("command"): str,
        vol.Optional("params", default={}): dict,
    }
)
@websocket_api.async_response
async def ws_command(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    robot = _robots(hass).get(msg["entry_id"])
    if robot is None:
        connection.send_error(msg["id"], "not_found", "Robot not found")
        return
    try:
        await robot.async_command(msg["command"], msg["params"])
    except CommandError as err:
        connection.send_error(msg["id"], "invalid_command", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/manual",
        vol.Required("entry_id"): str,
        vol.Required("action"): vol.In(["enable", "disable", "move", "dock"]),
        vol.Optional("velocity", default=0): vol.All(vol.Coerce(float), vol.Range(min=-1, max=1)),
        vol.Optional("angle", default=0): vol.All(vol.Coerce(float), vol.Range(min=-180, max=180)),
    }
)
@websocket_api.async_response
async def ws_manual(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Drive the robot by hand from the card's joystick."""
    robot = _robots(hass).get(msg["entry_id"])
    if robot is None:
        connection.send_error(msg["id"], "not_found", "Robot not found")
        return
    try:
        if msg["action"] == "dock":
            await robot.async_manual_dock()
        else:
            await robot.async_manual(msg["action"], msg["velocity"], msg["angle"])
    except CommandError as err:
        connection.send_error(msg["id"], "invalid_command", str(err))
        return
    connection.send_result(msg["id"])


# ------------------------------------------------------------------ schedule


def _scheduler(hass: HomeAssistant):
    return hass.data[SCHEDULER]


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/subscribe", vol.Optional("weeks", default=3): vol.All(int, vol.Range(1, 6))}
)
@callback
def ws_schedule_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
    """Stream the schedule (plans, calendar, settings) to a card."""
    scheduler = _scheduler(hass)
    msg_id = msg["id"]
    pending = {"handle": None}

    @callback
    def send(*_args: Any) -> None:
        pending["handle"] = None
        connection.send_message(websocket_api.event_message(msg_id, scheduler.snapshot(msg["weeks"])))

    @callback
    def changed() -> None:
        # bundle bursts of changes into one message
        if pending["handle"] is None:
            pending["handle"] = hass.loop.call_soon(send)

    unsub_sched = scheduler.add_listener(changed)
    unsub_robots = async_dispatcher_connect(hass, SIGNAL_ROBOTS_CHANGED, changed)

    @callback
    def unsub() -> None:
        unsub_sched()
        unsub_robots()
        if pending["handle"]:
            pending["handle"].cancel()

    connection.subscriptions[msg_id] = unsub
    connection.send_result(msg_id)
    send()


def _schedule_handler(func):
    """Run a scheduler call and turn its errors into websocket errors."""

    @websocket_api.async_response
    async def handler(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict) -> None:
        try:
            result = await func(_scheduler(hass), msg)
        except CommandError as err:
            connection.send_error(msg["id"], "schedule_failed", str(err))
            return
        connection.send_result(msg["id"], result)

    return handler


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/save", vol.Required("plan"): dict}
)
@_schedule_handler
async def ws_schedule_save(scheduler, msg):
    return await scheduler.async_save_plan(msg["plan"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/delete", vol.Required("plan_id"): str}
)
@_schedule_handler
async def ws_schedule_delete(scheduler, msg):
    await scheduler.async_delete_plan(msg["plan_id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/enable", vol.Required("plan_id"): str, vol.Required("enabled"): bool}
)
@_schedule_handler
async def ws_schedule_enable(scheduler, msg):
    await scheduler.async_set_enabled(msg["plan_id"], msg["enabled"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/skip_next", vol.Required("plan_id"): str, vol.Required("skip"): bool}
)
@_schedule_handler
async def ws_schedule_skip(scheduler, msg):
    await scheduler.async_skip_next(msg["plan_id"], msg["skip"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/auto",
        vol.Required("on"): bool,
        vol.Optional("resume"): vol.Any(None, str),
    }
)
@_schedule_handler
async def ws_schedule_auto(scheduler, msg):
    await scheduler.async_set_auto(msg["on"], msg.get("resume"))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/settings",
        vol.Required("people"): [str],
        vol.Required("recipients"): [dict],
    }
)
@_schedule_handler
async def ws_schedule_settings(scheduler, msg):
    await scheduler.async_set_settings(msg["people"], msg["recipients"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/schedule/run_now", vol.Required("plan_id"): str}
)
@_schedule_handler
async def ws_schedule_run(scheduler, msg):
    await scheduler.async_run_now(msg["plan_id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/postpone_day",
        vol.Required("plan_id"): str,
        vol.Required("date"): str,
        vol.Required("postpone"): bool,
    }
)
@_schedule_handler
async def ws_schedule_postpone_day(scheduler, msg):
    await scheduler.async_postpone_day(msg["plan_id"], msg["date"], msg["postpone"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/skip_day",
        vol.Required("plan_id"): str,
        vol.Required("date"): str,
        vol.Required("skip"): bool,
    }
)
@_schedule_handler
async def ws_schedule_skip_day(scheduler, msg):
    await scheduler.async_skip_day(msg["plan_id"], msg["date"], msg["skip"])
