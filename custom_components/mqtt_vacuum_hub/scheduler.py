"""Runs the cleaning plans: starts robots on time, watches who's home, sends notifications."""

from __future__ import annotations

import logging
from collections.abc import Callable
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.const import EVENT_STATE_CHANGED
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.event import (
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN, SIGNAL_ROBOTS_CHANGED
from .schedule import (
    DONE,
    PARTIAL,
    ERROR,
    MISSED,
    MOVED,
    PAUSED,
    RUNNING,
    SKIPPED,
    STOPPED,
    WAITING,
    calendar,
    effective_rooms,
    format_message,
    is_due,
    new_plan,
    next_run_text,
    normalize_plan,
    parse_day,
    rooms_text,
    task_text,
)
from .valetudo import CHANGED_MAP, CHANGED_STATE, CommandError, robot_segment

if TYPE_CHECKING:
    from .robot import Robot

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
TICK = timedelta(seconds=30)
ROOM_DONE_SECONDS = 60  # time spent in a room before it counts as cleaned (and isn't redone after a pause)
ROOM_VISITED_SECONDS = 15  # without a path: time in a room before it counts as reached
MISSED_BELOW = 0.15  # with a path: a planned room less covered than this wasn't reached
HISTORY_DAYS = 60
FINAL = (DONE, PARTIAL, MISSED, MOVED, SKIPPED, STOPPED, ERROR)
CLEANING = ("cleaning", "moving", "returning")
READY = ("docked", "idle")

Listener = Callable[[], None]


def _with_people(plan: dict[str, Any], shared: list[str]) -> dict[str, Any]:
    """Plans from before each plan chose its own people get the list that was shared by all plans."""
    presence = dict(plan.get("presence") or {})
    if "people" not in presence:
        presence["people"] = list(shared)
    return {**plan, "presence": presence}


def _hm(value: str) -> tuple[int, int]:
    try:
        h, m = value.split(":")[:2]
        return max(0, min(23, int(h))), max(0, min(59, int(m)))
    except (ValueError, AttributeError):
        return 0, 0


def _at(day: date, value: str) -> datetime:
    h, m = _hm(value)
    return dt_util.as_local(datetime(day.year, day.month, day.day, h, m, tzinfo=dt_util.get_default_time_zone()))


class Scheduler:
    """Owns the plans and settings, and the state of today's runs."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, f"{DOMAIN}.schedule")
        self.data: dict[str, Any] = {}
        self._listeners: list[Listener] = []
        self._unsubs: list[Callable[[], None]] = []
        self._robot_unsubs: dict[str, Callable[[], None]] = {}
        self._presence_unsub: Callable[[], None] | None = None
        self._save_pending = False

    # ---------------------------------------------------------------- setup

    async def async_start(self) -> None:
        stored = await self._store.async_load() or {}
        self.data = {
            "auto": stored.get("auto", True),
            "auto_resume": stored.get("auto_resume"),
            "recipients": stored.get("recipients", []),
            "plans": [normalize_plan(_with_people(p, stored.get("people", []))) for p in stored.get("plans", [])],
            "last_done": stored.get("last_done", {}),
            "moved": stored.get("moved", {}),
            "history": stored.get("history", []),
            "runs": stored.get("runs", {}),
            "carry": stored.get("carry", {}),
        }
        self._unsubs.append(async_track_time_interval(self.hass, self._async_tick, TICK))
        self._unsubs.append(async_dispatcher_connect(self.hass, SIGNAL_ROBOTS_CHANGED, self._attach_robots))
        self._attach_robots()
        self._track_people()

    @callback
    def async_stop(self) -> None:
        for unsub in [*self._unsubs, *self._robot_unsubs.values()]:
            unsub()
        if self._presence_unsub:
            self._presence_unsub()
        self._unsubs.clear()
        self._robot_unsubs.clear()

    def _robots(self) -> dict[str, Robot]:
        return self.hass.data.get(DOMAIN, {})

    @callback
    def _attach_robots(self) -> None:
        robots = self._robots()
        for entry_id in list(self._robot_unsubs):
            if entry_id not in robots:
                self._robot_unsubs.pop(entry_id)()
        for entry_id, robot in robots.items():
            if entry_id not in self._robot_unsubs:
                self._robot_unsubs[entry_id] = robot.add_listener(
                    lambda changed, r=robot: self._on_robot(r, changed)
                )
        self._notify_listeners()

    @callback
    def _track_people(self) -> None:
        """Check the plans again whenever anyone comes or goes."""
        if self._presence_unsub:
            return

        @callback
        def is_person(data: Any) -> bool:
            return str(data.get("entity_id", "")).startswith("person.")

        self._presence_unsub = self.hass.bus.async_listen(
            EVENT_STATE_CHANGED, self._on_presence, event_filter=is_person
        )

    def people(self, plan: dict[str, Any]) -> list[str]:
        """Who must be away for this plan: its own choice, or everyone."""
        return plan["presence"].get("people") or sorted(self.hass.states.async_entity_ids("person"))

    def someone_home(self, plan: dict[str, Any]) -> bool:
        return any(
            (st := self.hass.states.get(p)) is not None and st.state == "home" for p in self.people(plan)
        )

    # ------------------------------------------------------------ listeners

    @callback
    def add_listener(self, listener: Listener) -> Callable[[], None]:
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    @callback
    def _notify_listeners(self) -> None:
        for listener in list(self._listeners):
            listener()

    @callback
    def _changed(self) -> None:
        """Persist (debounced) and tell the cards."""
        self._store.async_delay_save(self._stored, 2)
        self._notify_listeners()

    def _stored(self) -> dict[str, Any]:
        cutoff = (dt_util.now().date() - timedelta(days=HISTORY_DAYS)).isoformat()
        self.data["history"] = [h for h in self.data["history"] if h.get("date", "") >= cutoff]
        return self.data

    @callback
    def _on_presence(self, event: Event) -> None:
        self.hass.async_create_task(self._async_tick())

    @callback
    def _on_robot(self, robot: Robot, changed: set[str]) -> None:
        if CHANGED_MAP in changed:
            self._track_room(robot)
        if CHANGED_STATE in changed:
            run = self._active_run(robot.entry_id)
            if run:
                self.hass.async_create_task(self._async_tick())

    # -------------------------------------------------------------- editing

    def plan(self, plan_id: str) -> dict[str, Any] | None:
        return next((p for p in self.data["plans"] if p["id"] == plan_id), None)

    async def async_save_plan(self, plan: dict[str, Any]) -> dict[str, Any]:
        if not plan.get("robot") or plan["robot"] not in self._robots():
            raise CommandError("Pick a robot for this plan")
        plan = normalize_plan(plan)
        if plan["repeat"]["type"] == "interval" and not plan["repeat"].get("start"):
            plan["repeat"]["start"] = dt_util.now().date().isoformat()
        if plan["repeat"]["type"] == "weekly" and not plan["repeat"]["days"]:
            raise CommandError("Pick at least one weekday")
        for i, existing in enumerate(self.data["plans"]):
            if existing["id"] == plan["id"]:
                self.data["plans"][i] = plan
                break
        else:
            self.data["plans"].append(plan)
        self._changed()
        await self._async_tick()
        return plan

    async def async_delete_plan(self, plan_id: str) -> None:
        self.data["plans"] = [p for p in self.data["plans"] if p["id"] != plan_id]
        for key in ("runs", "last_done", "moved", "carry"):
            self.data[key].pop(plan_id, None)
        self._changed()

    async def async_set_enabled(self, plan_id: str, enabled: bool) -> None:
        if plan := self.plan(plan_id):
            plan["enabled"] = enabled
            self._changed()

    async def async_skip_next(self, plan_id: str, skip: bool) -> None:
        if plan := self.plan(plan_id):
            plan["skip_next"] = skip
            run = self.data["runs"].get(plan_id)
            if skip and run and run["date"] == dt_util.now().date().isoformat() and run["state"] in (WAITING, PAUSED):
                self._finish(plan, run, SKIPPED, "Skipped by you")
                plan["skip_next"] = False
            self._changed()

    async def async_skip_day(self, plan_id: str, day: str, skip: bool) -> None:
        """Skip, or un-skip, one day of a plan from the calendar."""
        plan = self.plan(plan_id)
        if not plan or not parse_day(day):
            raise CommandError("Plan or day not found")
        today = dt_util.now().date().isoformat()
        if day < today:
            raise CommandError("That day has passed")
        dates = set(plan.get("skip_dates") or [])
        run = self.data["runs"].get(plan_id)
        if skip:
            dates.add(day)
            if day == today and run and run["date"] == today and run["state"] in (WAITING, PAUSED):
                self._finish(plan, run, SKIPPED, "Skipped by you")
        else:
            dates.discard(day)
            if day == today and plan.get("skip_next"):
                plan["skip_next"] = False
            if day == today and run and run["date"] == today and run["state"] == SKIPPED and run.get("detail") == "Skipped by you":
                # bring today's run back: it waits for its time window again
                del self.data["runs"][plan_id]
                for i in range(len(self.data["history"]) - 1, -1, -1):
                    h = self.data["history"][i]
                    if h["plan"] == plan_id and h["date"] == today and h["result"] == SKIPPED:
                        del self.data["history"][i]
                        break
        plan["skip_dates"] = sorted(dates)
        self._changed()
        await self._async_tick()

    async def async_set_auto(self, on: bool, resume: str | None = None) -> None:
        self.data["auto"] = on
        self.data["auto_resume"] = None if on else (resume or None)
        if not on:
            # today's runs that haven't started are dropped; turning auto back on brings them back
            self.data["runs"] = {
                pid: run for pid, run in self.data["runs"].items() if run["state"] not in (WAITING, PAUSED)
            }
        self._changed()
        await self._async_tick()

    async def async_set_settings(self, people: list[str], recipients: list[dict[str, str]]) -> None:
        """Kept for older cards; who counts as at home is now chosen in each plan."""
        self.data["recipients"] = [
            {"name": str(r.get("name") or r["service"])[:40], "service": r["service"]}
            for r in recipients
            if str(r.get("service", "")).startswith("notify.")
        ]
        self._changed()

    async def async_run_now(self, plan_id: str) -> None:
        """Start a plan straight away, ignoring its days, time window and presence rules."""
        plan = self.plan(plan_id)
        if not plan:
            raise CommandError("Plan not found")
        robot = self._robots().get(plan["robot"])
        if not robot:
            raise CommandError("The plan's robot isn't set up")
        if self._active_run(robot.entry_id):
            raise CommandError("The robot is already running a plan")
        today = dt_util.now().date().isoformat()
        run = {"date": today, "state": WAITING, "rooms": None, "done_rooms": [], "manual": True}
        self.data["runs"][plan_id] = run
        await self._async_start_run(plan, run, robot)
        self._changed()

    # ---------------------------------------------------------------- state

    def snapshot(self, weeks: int = 3) -> dict[str, Any]:
        """Everything the schedule card shows."""
        now = dt_util.now()
        today = now.date()
        robots = self._robots()
        today_runs = {
            pid: run for pid, run in self.data["runs"].items() if run.get("date") == today.isoformat()
        }
        plans = []
        for p in self.data["plans"]:
            plans.append(
                {
                    **p,
                    "next": today.isoformat()
                    if (today_runs.get(p["id"]) or {}).get("state") in (WAITING, PAUSED)
                    else next_run_text(
                        p,
                        today if p["id"] not in today_runs else today + timedelta(days=1),
                        parse_day(self.data["last_done"].get(p["id"])),
                        parse_day(self.data["moved"].get(p["id"])),
                    ),
                    "today": today_runs.get(p["id"]),
                }
            )
        return {
            "auto": self.data["auto"],
            "auto_resume": self.data["auto_resume"],
            "people": sorted(self.hass.states.async_entity_ids("person")),
            "recipients": self.data["recipients"],
            "plans": plans,
            "robots": [self._robot_info(r) for r in robots.values()],
            "today": today.isoformat(),
            "calendar": calendar(
                self.data["plans"],
                today=today,
                weeks=weeks,
                last_done=self.data["last_done"],
                moved=self.data["moved"],
                history=self.data["history"],
                today_runs=today_runs,
                rooms_by_robot={r.entry_id: list(r.state.segments) for r in robots.values()},
                auto=self.data["auto"],
            ),
            "history": self.data["history"][-20:],
            "new_plan": new_plan(next(iter(robots), "")),
        }

    @staticmethod
    def _robot_info(robot: Robot) -> dict[str, Any]:
        summary = robot.state.summary()
        presets = summary["presets"]
        names = robot.info()["area_names"]

        def options(cap: str) -> list[str]:
            return (presets.get(cap) or {}).get("options", [])

        return {
            "entry_id": robot.entry_id,
            "name": robot.name,
            "rooms": {seg: names.get(seg) or name for seg, name in robot.state.segments.items()},
            "modes": options("OperationModeControlCapability"),
            "fan_speeds": options("FanSpeedControlCapability"),
            "water": options("WaterUsageControlCapability"),
            "status": summary["status"],
        }

    def _active_run(self, robot_id: str) -> tuple[dict, dict] | None:
        for plan in self.data["plans"]:
            run = self.data["runs"].get(plan["id"])
            if plan["robot"] == robot_id and run and run["state"] == RUNNING:
                return plan, run
        return None

    # ---------------------------------------------------------------- tick

    async def _async_tick(self, _now: Any = None) -> None:
        try:
            await self._async_tick_inner()
        except Exception:  # noqa: BLE001 - one bad tick must not stop the schedule
            _LOGGER.exception("Schedule check failed")

    async def _async_tick_inner(self) -> None:
        now = dt_util.now()
        today = now.date()
        changed = False

        if not self.data["auto"]:
            resume = parse_day(self.data.get("auto_resume"))
            if resume and today >= resume:
                self.data["auto"], self.data["auto_resume"] = True, None
                changed = True
            else:
                # still watch runs that were started by hand
                await self._async_watch_running()
                if changed:
                    self._changed()
                return

        for plan in self.data["plans"]:
            if any(d < today.isoformat() for d in plan.get("skip_dates", [])):
                plan["skip_dates"] = [d for d in plan["skip_dates"] if d >= today.isoformat()]
                changed = True

        # yesterday's unfinished runs: missed, or moved to today
        for plan in self.data["plans"]:
            run = self.data["runs"].get(plan["id"])
            if run and run["date"] < today.isoformat() and run["state"] not in FINAL:
                self._end_of_window(plan, run, parse_day(run["date"]) or today, now)
                changed = True

        # today's due plans
        due = [
            p
            for p in self.data["plans"]
            if p["enabled"]
            and is_due(
                p,
                today,
                parse_day(self.data["last_done"].get(p["id"])),
                parse_day(self.data["moved"].get(p["id"])),
            )
        ]
        for plan in due:
            run = self.data["runs"].get(plan["id"])
            if run and run["date"] == today.isoformat():
                continue
            robot = self._robots().get(plan["robot"])
            rooms = effective_rooms(plan, due, list(robot.state.segments) if robot else [], today)
            carried = self.data["carry"].pop(plan["id"], None)
            if carried and rooms is not None:
                rooms = [r for r in carried if not rooms or r in rooms] or rooms
            run = {"date": today.isoformat(), "state": WAITING, "rooms": rooms, "done_rooms": []}
            self.data["runs"][plan["id"]] = run
            changed = True
            if plan.get("skip_next") or today.isoformat() in plan.get("skip_dates", []):
                plan["skip_next"] = False
                self._finish(plan, run, SKIPPED, "Skipped by you")
            elif rooms is None:
                self._finish(plan, run, SKIPPED, "Another plan already cleans these rooms today")

        # reminders
        for plan in due:
            run = self.data["runs"].get(plan["id"])
            rem = plan["notify"]["reminder"]
            if (
                rem["enabled"]
                and run
                and run["state"] not in (SKIPPED,)
                and not run.get("reminded")
                and now >= _at(today, rem["time"])
            ):
                run["reminded"] = True
                changed = True
                await self._async_notify(plan, "reminder")

        await self._async_watch_running()

        # start or give up on waiting runs
        for plan in self.data["plans"]:
            run = self.data["runs"].get(plan["id"])
            if not run or run["date"] != today.isoformat() or run["state"] not in (WAITING, PAUSED):
                continue
            robot = self._robots().get(plan["robot"])
            if robot is None:
                continue
            start = _at(today, plan["window"]["start"])
            end = _at(today, plan["window"]["end"])
            if now < start:
                continue
            away_needed = plan["presence"]["only_when_away"]
            home = self.someone_home(plan)
            if now > end + timedelta(minutes=1):
                if (
                    away_needed
                    and home
                    and plan["presence"]["if_never_empty"] == "run_anyway"
                    and not run.get("forced")
                    and not self._active_run(robot.entry_id)
                ):
                    run["forced"] = True
                    await self._async_start_run(plan, run, robot)
                else:
                    self._end_of_window(plan, run, today, now)
                changed = True
                continue
            if away_needed and home:
                continue
            if self._active_run(robot.entry_id):
                continue  # one plan at a time per robot
            if robot.state.value("StatusStateAttribute", "status") not in READY:
                continue  # busy (someone started it by hand) or offline
            await self._async_start_run(plan, run, robot)
            changed = True

        if changed:
            self._changed()

    async def _async_watch_running(self) -> None:
        """Finish runs when the robot is back, and react to people coming home."""
        for plan in self.data["plans"]:
            run = self.data["runs"].get(plan["id"])
            if not run or run["state"] != RUNNING:
                continue
            robot = self._robots().get(plan["robot"])
            if robot is None:
                continue
            status = robot.state.value("StatusStateAttribute", "status")
            if status in CLEANING:
                run["seen_cleaning"] = True
            if status == "error":
                self._finish(plan, run, ERROR, robot.state.value("StatusStateAttribute", "error_description") or "Robot error")
                await self._async_notify(plan, "end", error=True)
                self._changed()
                continue
            started = dt_util.parse_datetime(run.get("started", "")) or dt_util.now()
            if status in READY and (run.get("seen_cleaning") or dt_util.now() - started > timedelta(minutes=3)):
                if run.get("going_home"):
                    run["state"] = PAUSED
                    run.pop("going_home", None)
                    run.pop("seen_cleaning", None)
                    self._changed()
                    continue
                stats = robot.state.summary()["current"]
                run["area"] = round((stats.get("area") or 0) / 10000)
                run["minutes"] = round((stats.get("time") or 0) / 60)
                # rooms it was meant to clean but never got into (a closed door, a blocked doorway)
                coverage = run.setdefault("coverage", {})
                for seg, share in (robot.room_coverage(fresh=True) or {}).items():
                    coverage[seg] = max(share, coverage.get(seg, 0))
                if coverage:
                    missed = [r for r in run.get("planned_rooms", []) if coverage.get(r, 0) < MISSED_BELOW]
                else:  # no path from this robot: go by time spent in each room
                    reached = set(run.get("visited", [])) | set(run.get("done_rooms", []))
                    missed = [r for r in run.get("planned_rooms", []) if r not in reached] if reached else []
                if missed:
                    names = robot.info()["area_names"]
                    run["missed_rooms"] = missed
                    room_names = rooms_text([names.get(r) or robot.state.segments.get(r) or r for r in missed])
                    self._finish(plan, run, PARTIAL, f"Couldn't reach {room_names}")
                else:
                    self._finish(plan, run, DONE, "")
                # done either way: missed rooms aren't tried again tomorrow
                self.data["last_done"][plan["id"]] = run["date"]
                self.data["moved"].pop(plan["id"], None)
                await self._async_notify(plan, "end")
                self._changed()
                continue
            if (
                plan["presence"]["only_when_away"]
                and not run.get("forced")
                and not run.get("manual")
                and not run.get("going_home")
                and self.someone_home(plan)
            ):
                await self._async_someone_returned(plan, run, robot)

    async def _async_someone_returned(self, plan: dict, run: dict, robot: Robot) -> None:
        policy = plan["presence"]["on_return"]
        if policy == "ignore":
            return
        if policy == "finish":
            run["finish_room"] = run.get("room") or "?"
            self._changed()
            return
        if policy == "restart":
            run["done_rooms"] = []
        await self._async_go_home(plan, run, robot)

    async def _async_go_home(self, plan: dict, run: dict, robot: Robot) -> None:
        run["going_home"] = True
        run["paused_times"] = run.get("paused_times", 0) + 1
        try:
            await robot.async_command("operation", {"operation": "HOME"})
        except CommandError as err:
            _LOGGER.warning("Couldn't send %s home: %s", robot.name, err)
        self._changed()

    @callback
    def _track_room(self, robot: Robot) -> None:
        """Count rooms as cleaned once the robot has spent a while in them and moved on."""
        active = self._active_run(robot.entry_id)
        if not active:
            return
        plan, run = active
        # how much of each room the path covered; keep the best seen (a pause can start a new path)
        best = run.setdefault("coverage", {})
        for seg, share in (robot.room_coverage() or {}).items():
            if share > best.get(seg, 0):
                best[seg] = share
        room = robot_segment(robot.state.map)
        now = dt_util.now()
        if room == run.get("room"):
            since = dt_util.parse_datetime(run.get("room_since", "")) if run.get("room_since") else None
            visited = run.setdefault("visited", [])
            if room and since and (now - since).total_seconds() >= ROOM_VISITED_SECONDS and room not in visited:
                visited.append(room)
                self._changed()
            return
        prev, since = run.get("room"), dt_util.parse_datetime(run.get("room_since", "")) if run.get("room_since") else None
        if prev and since and (now - since).total_seconds() >= ROOM_DONE_SECONDS and prev not in run["done_rooms"]:
            run["done_rooms"].append(prev)
        if prev and since and (now - since).total_seconds() >= ROOM_VISITED_SECONDS and prev not in run.setdefault("visited", []):
            run["visited"].append(prev)
        run["room"], run["room_since"] = room, now.isoformat()
        if run.get("finish_room") and prev and room != prev:
            run.pop("finish_room", None)
            self.hass.async_create_task(self._async_go_home(plan, run, robot))
        self._changed()

    async def _async_start_run(self, plan: dict, run: dict, robot: Robot) -> None:
        all_rooms = list(robot.state.segments)
        wanted = run.get("rooms") or plan["rooms"] or all_rooms
        rooms = [r for r in wanted if r not in run.get("done_rooms", []) and (not all_rooms or r in all_rooms)]
        mode = {k: v for k, v in plan["mode"].items() if v}
        try:
            if rooms:
                await robot.async_command("clean_segments", {"segment_ids": rooms, "custom_order": True, **mode})
            else:
                for key, cap in (
                    ("operation_mode", "OperationModeControlCapability"),
                    ("fan_speed", "FanSpeedControlCapability"),
                    ("water_usage", "WaterUsageControlCapability"),
                ):
                    if mode.get(key):
                        await robot.async_command("set_preset", {"capability": cap, "value": mode[key]})
                await robot.async_command("operation", {"operation": "START"})
        except CommandError as err:
            self._finish(plan, run, ERROR, str(err))
            return
        run["planned_rooms"] = sorted(set(run.get("planned_rooms", [])) | set(rooms), key=str)
        first = run["state"] == WAITING
        run["state"] = RUNNING
        run["started"] = dt_util.now().isoformat()
        run["cleaning_rooms"] = rooms
        run.pop("seen_cleaning", None)
        if first:
            await self._async_notify(plan, "start", rooms=rooms)

    def _end_of_window(self, plan: dict, run: dict, day: date, now: datetime) -> None:
        """The time window is over and the plan didn't (fully) run."""
        if run["state"] == RUNNING:
            return
        partly = bool(run.get("done_rooms"))
        if plan["presence"]["if_never_empty"] == "tomorrow" and run["state"] in (WAITING, PAUSED):
            tomorrow = (day + timedelta(days=1)).isoformat()
            self.data["moved"][plan["id"]] = tomorrow
            self._finish(plan, run, MOVED, "Nobody left the house" if plan["presence"]["only_when_away"] else "The robot was busy")
            if partly:
                # tomorrow only the rooms that are left
                self.data["carry"][plan["id"]] = [
                    r for r in (run.get("cleaning_rooms") or []) if r not in run["done_rooms"]
                ]
            return
        if plan["presence"]["only_when_away"] and plan["presence"]["if_never_empty"] == "skip":
            self._finish(plan, run, SKIPPED, "Nobody left the house")
            return
        self._finish(plan, run, MISSED, "Didn't get to run")

    def _finish(self, plan: dict, run: dict, result: str, detail: str) -> None:
        run["state"] = result
        run["detail"] = detail
        self.data["history"].append(
            {
                "plan": plan["id"],
                "date": run["date"],
                "result": result,
                "detail": detail,
                "area": run.get("area"),
                "minutes": run.get("minutes"),
                "paused": run.get("paused_times", 0),
            }
        )

    # -------------------------------------------------------- notifications

    async def _async_notify(self, plan: dict, kind: str, rooms: list[str] | None = None, error: bool = False) -> None:
        cfg = plan["notify"][kind]
        if not cfg.get("enabled") or not cfg.get("to"):
            return
        robot = self._robots().get(plan["robot"])
        run = self.data["runs"].get(plan["id"]) or {}
        names = robot.info()["area_names"] if robot else {}
        segs = robot.state.segments if robot else {}
        # the rooms it will actually clean: what's left after other plans, or the plan's own
        room_list = rooms if rooms is not None else (run.get("cleaning_rooms") or run.get("rooms") or plan["rooms"])
        if kind == "end" and run.get("missed_rooms"):
            room_list = [r for r in run.get("planned_rooms", room_list) if r not in run["missed_rooms"]]
        message = format_message(
            cfg.get("message") or "",
            robot=robot.name if robot else "Robot",
            plan=plan["name"],
            task=task_text(plan),
            rooms=rooms_text([names.get(r) or segs.get(r) or r for r in room_list]),
            area=run.get("area", "–"),
            time=f"{run.get('minutes', '–')} min",
        )
        if error:
            message = f"{robot.name if robot else 'Robot'} stopped with an error: {run.get('detail', '')}"
        elif kind == "end" and run.get("missed_rooms"):
            message = f"{message} {run.get('detail', '')}."
        for service in cfg["to"]:
            if not service.startswith("notify."):
                continue
            try:
                await self.hass.services.async_call(
                    "notify", service.split(".", 1)[1], {"title": plan["name"], "message": message}, blocking=False
                )
            except Exception as err:  # noqa: BLE001 - a broken phone shouldn't break the schedule
                _LOGGER.warning("Couldn't send notification to %s: %s", service, err)
