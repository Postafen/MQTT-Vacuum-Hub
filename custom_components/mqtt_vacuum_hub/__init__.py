"""MQTT Vacuum Hub: map, room cleaning and schedules for Valetudo robots."""

from __future__ import annotations

import logging
from pathlib import Path

import voluptuous as vol

from homeassistant.components import mqtt
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP, Platform
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import discovery
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import (
    DOMAIN,
    FRONTEND_FILE,
    FRONTEND_URL,
    SERVICE_CLEAN_AREA,
    SERVICE_CLEAN_SEGMENTS,
    SCHEDULER,
    SIGNAL_ROBOTS_CHANGED,
)
from .robot import Robot
from .scheduler import Scheduler
from .valetudo import CommandError
from .websocket import async_register_websocket

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

CLEAN_OPTIONS = {
    vol.Optional("iterations", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=3)),
    vol.Optional("operation_mode"): cv.string,
    vol.Optional("fan_speed"): cv.string,
    vol.Optional("water_usage"): cv.string,
}

CLEAN_AREA_SCHEMA = vol.Schema(
    {vol.Required("area_id"): vol.All(cv.ensure_list, [cv.string]), **CLEAN_OPTIONS}
)
CLEAN_SEGMENTS_SCHEMA = vol.Schema(
    {
        vol.Required("robot"): cv.string,
        vol.Required("segment_ids"): vol.All(cv.ensure_list, [cv.string]),
        **CLEAN_OPTIONS,
    }
)


def robots(hass: HomeAssistant) -> dict[str, Robot]:
    return hass.data.setdefault(DOMAIN, {})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    robots(hass)
    await _async_register_frontend(hass)
    async_register_websocket(hass)

    scheduler = Scheduler(hass)
    hass.data[SCHEDULER] = scheduler
    await scheduler.async_start()

    @callback
    def _stop(_event: Event) -> None:
        scheduler.async_stop()

    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, _stop)
    # one Auto cleaning switch for the whole schedule (it isn't tied to one robot)
    hass.async_create_task(discovery.async_load_platform(hass, Platform.SWITCH, DOMAIN, {}, config))
    hass.async_create_task(discovery.async_load_platform(hass, Platform.SENSOR, DOMAIN, {}, config))

    async def clean_area(call: ServiceCall) -> None:
        params = {k: v for k, v in call.data.items() if k != "area_id"}
        hit = False
        for robot in robots(hass).values():
            try:
                hit = await robot.async_clean_areas(call.data["area_id"], params) or hit
            except CommandError as err:
                raise ServiceValidationError(str(err)) from err
        if not hit:
            raise ServiceValidationError(
                "No robot has a room linked to that area. Link rooms in the robot's settings."
            )

    async def clean_segments(call: ServiceCall) -> None:
        robot = _find_robot(hass, call.data["robot"])
        params = {k: v for k, v in call.data.items() if k != "robot"}
        try:
            await robot.async_command("clean_segments", params)
        except CommandError as err:
            raise ServiceValidationError(str(err)) from err

    hass.services.async_register(DOMAIN, SERVICE_CLEAN_AREA, clean_area, CLEAN_AREA_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_CLEAN_SEGMENTS, clean_segments, CLEAN_SEGMENTS_SCHEMA
    )
    return True


def _find_robot(hass: HomeAssistant, key: str) -> Robot:
    for robot in robots(hass).values():
        if key in (robot.entry_id, robot.identifier, robot.name):
            return robot
    raise ServiceValidationError(f"No robot called {key!r}")


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the cards and have every dashboard load them."""
    folder = Path(__file__).parent / "frontend"
    # The manifest is already loaded by Home Assistant: no file reading in the event loop.
    integration = await async_get_integration(hass, DOMAIN)
    version = integration.version or "0"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(FRONTEND_URL, str(folder), False)]
    )
    add_extra_js_url(hass, f"{FRONTEND_URL}/{FRONTEND_FILE}?v={version}")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if not await mqtt.async_wait_for_mqtt_client(hass):
        raise HomeAssistantError("MQTT is not available")
    robot = Robot(hass, entry)
    await robot.async_start()
    robots(hass)[entry.entry_id] = robot
    entry.async_on_unload(entry.add_update_listener(_async_reload))
    async_dispatcher_send(hass, SIGNAL_ROBOTS_CHANGED)
    return True


async def _async_reload(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    robot = robots(hass).pop(entry.entry_id, None)
    if robot:
        robot.async_stop()
    async_dispatcher_send(hass, SIGNAL_ROBOTS_CHANGED)
    return True
