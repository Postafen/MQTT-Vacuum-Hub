"""Websocket commands the cards use."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, SIGNAL_ROBOTS_CHANGED
from .valetudo import CHANGED_MAP, CHANGED_SEGMENTS, CommandError


def _robots(hass: HomeAssistant) -> dict:
    return hass.data.get(DOMAIN, {})


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_robots)
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_command)
    websocket_api.async_register_command(hass, ws_manual)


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
        payload: dict[str, Any] = {"state": r.state.summary()}
        if CHANGED_MAP in changed:
            payload["map"] = r.state.map
        if CHANGED_SEGMENTS in changed:
            payload["info"] = r.info()
        send(payload)

    def attach(r) -> None:
        current["robot"] = r
        current["unsub"] = r.add_listener(on_change)
        send({"info": r.info(), "state": r.state.summary(), "map": r.state.map})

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
    def unsubscribe() -> None:
        unsub_dispatch()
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
        vol.Required("action"): vol.In(["enable", "disable", "move"]),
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
        await robot.async_manual(msg["action"], msg["velocity"], msg["angle"])
    except CommandError as err:
        connection.send_error(msg["id"], "invalid_command", str(err))
        return
    connection.send_result(msg["id"])
