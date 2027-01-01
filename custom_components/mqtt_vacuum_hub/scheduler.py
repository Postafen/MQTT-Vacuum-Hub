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
    PLANNED,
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
    merge_items,
    next_run_text,
    normalize_plan,
    parent_id,
    plan_parts,
    parse_day,
    rooms_text,
    task_text,
)
from .cleaned import CLEANED_SHARE
from .manual import ManualRuns, join_names
from .valetudo import CHANGED_MAP, CHANGED_STATE, CommandError, robot_segment

if TYPE_CHECKING:
    from .robot import Robot

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
TICK = timedelta(seconds=30)
POSTPONED = "Postponed by you"  # the note on a day you moved to the next day
ROOM_DONE_SECONDS = 60  # time spent in a room before it counts as cleaned (and isn't redone after a pause)
ROOM_VISITED_SECONDS = 15  # without a path: time in a room before it counts as reached
MISSED_BELOW = 0.15  # with a path: a planned room less covered than this wasn't reached
HISTORY_DAYS = 60
FINAL = (DONE, PARTIAL, MISSED, MOVED, SKIPPED, STOPPED, ERROR)
CLEANING = ("cleaning", "moving", "returning")
READY = ("docked", "idle")

Listener = Callable[[], None]


MOP_MODES = ("mop", "vacuum_and_mop", "vacuum_then_mop")


def _mode_for(plan: dict, robot: Robot) -> tuple[dict[str, Any], str | None, str | None]:
    """The plan's mode settings as this robot can do them right now.

    Returns (settings, note, reason to sit out). A robot that can't mop, or whose mop isn't
    attached, vacuums only when the plan vacuums and mops (the note says so), and sits out
    a mop-only plan. Settings the robot doesn't have are left out.
    """
    summary = robot.state.summary()
    presets = summary["presets"]
    mode = {k: v for k, v in plan["mode"].items() if v}
    caps = {
        "operation_mode": "OperationModeControlCapability",
        "fan_speed": "FanSpeedControlCapability",
        "water_usage": "WaterUsageControlCapability",
    }
    for key, cap in caps.items():
        options = (presets.get(cap) or {}).get("options")
        if key in mode and (cap not in presets or (options and mode[key] not in options)):
            mode.pop(key)
    wanted = plan["mode"].get("operation_mode")
    if wanted not in MOP_MODES:
        return mode, None, None
    op_options = (presets.get(caps["operation_mode"]) or {}).get("options") or []
    able = any(m in op_options for m in MOP_MODES) if op_options else caps["water_usage"] in presets
    attached = (summary.get("attachments") or {}).get("mop")
    if able and attached is not False:
        return mode, None, None
    why = "no mop attached" if able else "can't mop"
    if wanted == "mop":
        return mode, None, f"{robot.name} {'has ' if able else ''}{why}"
    mode.pop("water_usage", None)
    if "vacuum" in op_options:
        mode["operation_mode"] = "vacuum"
    else:
        mode.pop("operation_mode", None)
    return mode, f"Vacuumed only, {why}", None


def _join(names: list[str]) -> str:
    """"A", "A and B", "A, B and C"."""
    return names[0] if len(names) == 1 else f"{', '.join(names[:-1])} and {names[-1]}"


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
            "manual": stored.get("manual", []),
        }
        self.manual = ManualRuns(self.data["manual"])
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
        self.manual.prune(cutoff)
        self.data["manual"] = self.manual.entries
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
            self._track_manual(robot)

    @callback
    def _track_manual(self, robot: Robot) -> None:
        """Record cleaning no plan started, so the calendar shows it too."""
        status = robot.state.summary()["status"]
        before = len(self.manual.entries)
        job, age = robot.last_job()
        ended = self.manual.update(
            robot.entry_id,
            status,
            today=dt_util.now().date().isoformat(),
            now_iso=dt_util.now().isoformat(),
            planned=self._active_run(robot.entry_id) is not None,
            job=job,
            job_age=age,
        )
        if ended:
            stats = robot.state.summary()["current"]
            ended["area"] = round((stats.get("area") or 0) / 10000)
            ended["minutes"] = round((stats.get("time") or 0) / 60)
            coverage = robot.room_coverage(fresh=True) or {}
            order = lambda x: (len(x), x)  # noqa: E731 - room ids in number order
            cleaned = [seg for seg, share in coverage.items() if share >= CLEANED_SHARE]
            if cleaned:
                ended["cleaned"] = sorted(cleaned, key=order)
            # rooms it was meant to clean but never got into (a closed door, a blocked doorway);
            # a whole-home run was meant for every room
            if coverage and ended["state"] == "done":
                meant = [str(r) for r in (ended.get("rooms") or list(robot.state.segments))]
                missed = [r for r in meant if coverage.get(r, 0) < MISSED_BELOW]
                if missed:
                    ended["state"] = "partial"
                    ended["missed"] = sorted(missed, key=order)
        if ended or len(self.manual.entries) != before:
            self.data["manual"] = self.manual.entries
            self._changed()

    # -------------------------------------------------------------- editing

    def plan(self, plan_id: str) -> dict[str, Any] | None:
        return next((p for p in self.data["plans"] if p["id"] == plan_id), None)

    def _parts(self) -> list[dict[str, Any]]:
        """Every plan split into one part per robot: what actually runs."""
        return [part for p in self.data["plans"] for part in plan_parts(p)]

    def _part_runs(self, plan_id: str, day: str | None = None) -> dict[str, dict[str, Any]]:
        """The runs of a plan's parts, keyed by part id, optionally only on one day."""
        return {
            k: r
            for k, r in self.data["runs"].items()
            if parent_id(k) == plan_id and (day is None or r.get("date") == day)
        }

    async def async_save_plan(self, plan: dict[str, Any]) -> dict[str, Any]:
        plan = normalize_plan(plan)
        plan["robots"] = [r for r in plan["robots"] if r in self._robots()]
        plan["rooms"] = [r for r in plan["rooms"] if r.split("/", 1)[0] in plan["robots"]]
        if not plan["robots"]:
            raise CommandError("Pick a robot for this plan")
        plan["robot"] = plan["robots"][0]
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
            for k in [k for k in self.data[key] if parent_id(k) == plan_id]:
                self.data[key].pop(k)
        self._changed()

    async def async_set_enabled(self, plan_id: str, enabled: bool) -> None:
        if plan := self.plan(plan_id):
            plan["enabled"] = enabled
            self._changed()

    async def async_skip_next(self, plan_id: str, skip: bool) -> None:
        if plan := self.plan(plan_id):
            plan["skip_next"] = skip
            today = dt_util.now().date().isoformat()
            parts = {p["id"]: p for p in plan_parts(plan)}
            waiting = [(k, r) for k, r in self._part_runs(plan_id, today).items() if r["state"] in (WAITING, PAUSED)]
            if skip and waiting:
                for k, run in waiting:
                    if k in parts:
                        self._finish(parts[k], run, SKIPPED, "Skipped by you")
                plan["skip_next"] = False
            self._changed()

    async def async_postpone_day(self, plan_id: str, day: str, postpone: bool) -> None:
        """Move one day of a plan to the next day, for every robot in it, or undo that."""
        plan = self.plan(plan_id)
        if not plan or not parse_day(day):
            raise CommandError("Plan or day not found")
        today = dt_util.now().date().isoformat()
        if day < today:
            raise CommandError("That day has passed")
        dates = set(plan.get("postponed") or [])
        parts = {p["id"]: p for p in plan_parts(plan)}
        runs = self._part_runs(plan_id, today) if day == today else {}
        if postpone:
            if any(r["state"] in (RUNNING,) for r in runs.values()):
                raise CommandError("It's cleaning right now: pause or stop it first")
            dates.add(day)
            for k, run in runs.items():
                if run["state"] in (WAITING, PAUSED) and k in parts:
                    self._postpone(parts[k], run, parse_day(day))
        else:
            dates.discard(day)
            nxt = (parse_day(day) + timedelta(days=1)).isoformat()
            for k, run in runs.items():
                if run["state"] == MOVED and run.get("detail") == POSTPONED:
                    # bring today's run back: it waits for its time window again
                    del self.data["runs"][k]
                    if self.data["moved"].get(k) == nxt:
                        self.data["moved"].pop(k)
                    for i in range(len(self.data["history"]) - 1, -1, -1):
                        h = self.data["history"][i]
                        if h["plan"] == k and h["date"] == today and h["result"] == MOVED:
                            del self.data["history"][i]
                            break
        plan["postponed"] = sorted(dates)
        self._changed()
        await self._async_tick()

    def _postpone(self, part: dict[str, Any], run: dict[str, Any], day: date) -> None:
        """This robot's run of the day moves to the next day, with the rooms it still had to do."""
        self.data["moved"][part["id"]] = (day + timedelta(days=1)).isoformat()
        if run.get("rooms"):
            self.data["carry"][part["id"]] = list(run["rooms"])
        self._finish(part, run, MOVED, POSTPONED)

    async def async_skip_day(self, plan_id: str, day: str, skip: bool) -> None:
        """Skip, or un-skip, one day of a plan from the calendar."""
        plan = self.plan(plan_id)
        if not plan or not parse_day(day):
            raise CommandError("Plan or day not found")
        today = dt_util.now().date().isoformat()
        if day < today:
            raise CommandError("That day has passed")
        dates = set(plan.get("skip_dates") or [])
        parts = {p["id"]: p for p in plan_parts(plan)}
        runs = self._part_runs(plan_id, today) if day == today else {}
        if skip:
            dates.add(day)
            for k, run in runs.items():
                if run["state"] in (WAITING, PAUSED) and k in parts:
                    self._finish(parts[k], run, SKIPPED, "Skipped by you")
        else:
            dates.discard(day)
            if day == today and plan.get("skip_next"):
                plan["skip_next"] = False
            for k, run in runs.items():
                if run["state"] == SKIPPED and run.get("detail") == "Skipped by you":
                    # bring today's run back: it waits for its time window again
                    del self.data["runs"][k]
                    for i in range(len(self.data["history"]) - 1, -1, -1):
                        h = self.data["history"][i]
                        if h["plan"] == k and h["date"] == today and h["result"] == SKIPPED:
                            del self.data["history"][i]
                            break
        plan["skip_dates"] = sorted(dates)
        self._changed()
        await self._async_tick()

    async def async_set_auto(self, on: bool, resume: str | None = None) -> None:
        if not on and resume and (parse_day(resume) or dt_util.now().date()) <= dt_util.now().date():
            raise CommandError("Pick a day after today to turn auto cleaning back on")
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
        today = dt_util.now().date().isoformat()
        started = 0
        busy: list[str] = []
        for part in plan_parts(plan):
            robot = self._robots().get(part["robot"])
            if not robot:
                continue
            if self._active_run(robot.entry_id):
                busy.append(robot.name)
                continue
            run = {"date": today, "state": WAITING, "rooms": None, "done_rooms": [], "manual": True}
            self.data["runs"][part["id"]] = run
            await self._async_start_run(part, run, robot)
            started += 1
        self._changed()
        if not started:
            raise CommandError(f"{' and '.join(busy)} already running a plan" if busy else "The plan's robots aren't set up")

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
            nexts = []
            runs = []
            for part in plan_parts(p):
                run = today_runs.get(part["id"])
                if run:
                    runs.append((part, run))
                if run and run.get("state") in (WAITING, PAUSED):
                    nexts.append(today.isoformat())
                    continue
                n = next_run_text(
                    part,
                    today if not run else today + timedelta(days=1),
                    parse_day(self.data["last_done"].get(part["id"])),
                    parse_day(self.data["moved"].get(part["id"])),
                )
                if n:
                    nexts.append(n)
            plans.append({**p, "next": min(nexts) if nexts else None, "today": self._today_of(runs)})
        return {
            "auto": self.data["auto"],
            "auto_resume": self.data["auto_resume"],
            "people": sorted(self.hass.states.async_entity_ids("person")),
            "recipients": self.data["recipients"],
            "plans": plans,
            "robots": [self._robot_info(r) for r in robots.values()],
            "today": today.isoformat(),
            "calendar": self._with_manual(self._with_postponed(self._with_carry(self._calendar(
                self._parts(),
                today=today,
                weeks=weeks,
                last_done=self.data["last_done"],
                moved=self.data["moved"],
                history=self.data["history"],
                today_runs=today_runs,
                rooms_by_robot={r.entry_id: list(r.state.segments) for r in robots.values()},
                auto=self.data["auto"],
            ))), robots),
            "history": self.data["history"][-20:],
            "new_plan": new_plan(next(iter(robots), "")),
        }

    @staticmethod
    def _calendar(parts: list[dict[str, Any]], **kw: Any) -> list[dict[str, Any]]:
        """The calendar of all parts, with each plan's parts shown as one item per day."""
        days = calendar(parts, **kw)
        return [{"date": d["date"], "items": merge_items(d["items"])} for d in days]

    def cleaning_log(self, limit: int = 20) -> list[dict[str, Any]]:
        """Every finished cleaning, planned or by hand, newest first: for the Last cleaning sensor."""
        robots = self._robots()
        names = {pid: p["name"] for p in self.data["plans"] for pid in [p["id"]] + [part["id"] for part in plan_parts(p)]}

        def robot_name(rid: str | None) -> str | None:
            r = robots.get(rid or "")
            return r.name if r else None

        out: list[dict[str, Any]] = []
        for h in self.data["history"]:
            if h.get("result") in (SKIPPED, MOVED, MISSED):
                continue  # nothing was cleaned
            out.append(
                {
                    "date": h.get("date"),
                    "ended": h.get("ended"),
                    "plan": names.get(h.get("plan", ""), "Deleted plan"),
                    "robot": robot_name(h.get("robot")),
                    "result": h.get("result"),
                    "detail": h.get("detail") or None,
                    "area_m2": h.get("area"),
                    "minutes": h.get("minutes"),
                }
            )
        for e in self.manual.entries:
            if e["state"] == "running":
                continue
            seg_names = {}
            r = robots.get(e["robot"])
            if r:
                seg_names = {seg: r.info()["area_names"].get(seg) or n for seg, n in r.state.segments.items()}
            rooms = [seg_names.get(str(x), str(x)) for x in (e.get("cleaned") or e.get("rooms") or [])]
            out.append(
                {
                    "date": e.get("date"),
                    "ended": e.get("ended"),
                    "plan": "By hand",
                    "robot": robot_name(e["robot"]),
                    "result": e["state"],
                    "detail": ", ".join(rooms) or None,
                    "area_m2": e.get("area"),
                    "minutes": e.get("minutes"),
                }
            )
        out.sort(key=lambda x: (x.get("ended") or x.get("date") or ""), reverse=True)
        return out[:limit]

    @staticmethod
    def _done_rooms(run: dict[str, Any]) -> list[str]:
        """The rooms this run has cleaned so far: covered at least halfway by the robot's path, or
        for a robot without a path, a while spent in them before moving on."""
        done = list(run.get("done_rooms", []))
        for seg, share in (run.get("coverage") or {}).items():
            if share >= CLEANED_SHARE and seg not in done:
                done.append(seg)
        return done

    def _room_names(self, plan: dict[str, Any]) -> dict[str, str]:
        """Room id -> the name shown for it (its area's name, or the robot's)."""
        robot = self._robots().get(plan.get("robot") or "")
        if robot is None:
            return {}
        areas = robot.info()["area_names"]
        return {seg: areas.get(seg) or name for seg, name in robot.state.segments.items()}

    def _with_postponed(self, days: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """Days you postponed that haven't come yet: moved on that day, and planned on the next."""
        today = dt_util.now().date().isoformat()
        by_date = {d["date"]: d for d in days}
        for plan in self.data["plans"]:
            for day in plan.get("postponed", []):
                if day <= today and any(
                    r.get("date") == day for k, r in self.data["runs"].items() if parent_id(k) == plan["id"]
                ):
                    continue  # that day's runs exist: they show as moved already
                d = by_date.get(day)
                if d:
                    for item in d["items"]:
                        if item["plan"] == plan["id"] and item["status"] in (PLANNED, WAITING):
                            item.update(status=MOVED, detail=POSTPONED, by_you=True)
                nxt = by_date.get((parse_day(day) + timedelta(days=1)).isoformat())
                if nxt and not any(i["plan"] == plan["id"] for i in nxt["items"]):
                    nxt["items"].append({"plan": plan["id"], "status": PLANNED, "detail": "Postponed from the day before"})
        return days

    def _with_carry(self, days: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """On the day a partly cleaned plan was moved to, say which rooms are left from before."""
        for part in self._parts():
            left = self.data["carry"].get(part["id"])
            on = self.data["moved"].get(part["id"])
            run = self.data["runs"].get(part["id"])
            if run and run.get("carried") and run.get("state") not in FINAL:
                left, on = run["carried"], run["date"]  # the run of that day has begun
            if not left or not on:
                continue
            names = self._room_names(part)
            text = "Left from the day before: " + join_names([names.get(r, r) for r in left])
            for d in days:
                if d["date"] != on:
                    continue
                for item in d["items"]:
                    if item["plan"] == parent_id(part["id"]) and item["status"] in (PLANNED, WAITING, RUNNING, PAUSED):
                        item["detail"] = "; ".join(x for x in (item.get("detail"), text) if x)
        return days

    def _with_manual(self, days: list[dict[str, Any]], robots: dict[str, Robot]) -> list[dict[str, Any]]:
        """Add the cleaning started by hand to the calendar days."""
        names = {
            r.entry_id: {seg: r.info()["area_names"].get(seg) or name for seg, name in r.state.segments.items()}
            for r in robots.values()
        }
        for d in days:
            d["items"] = d["items"] + self.manual.calendar_items(d["date"], names)
        return days

    @staticmethod
    def _today_of(runs: list[tuple[dict, dict]]) -> dict[str, Any] | None:
        """Today's state of a plan across its robots: the most telling one, with all their rooms."""
        if not runs:
            return None
        merged = merge_items(
            [{"plan": part["id"], "status": run["state"], "detail": run.get("detail"), "note": run.get("note")} for part, run in runs]
        )[0]
        rooms: list[str] = []
        for part, run in runs:
            rooms += [f"{part['robot']}/{r}" for r in (run.get("cleaning_rooms") or run.get("rooms") or part["rooms"])]
        return {"date": runs[0][1]["date"], "state": merged["status"], "detail": merged["detail"], "rooms": rooms}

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
        for plan in self._parts():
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
            if any(d < today.isoformat() for d in plan.get("postponed", [])):
                plan["postponed"] = [d for d in plan["postponed"] if d >= today.isoformat()]
                changed = True

        parts = self._parts()
        # yesterday's unfinished runs: missed, or moved to today
        for plan in parts:
            run = self.data["runs"].get(plan["id"])
            if run and run["date"] < today.isoformat() and run["state"] not in FINAL:
                self._end_of_window(plan, run, parse_day(run["date"]) or today, now)
                changed = True

        # today's due plans
        due = [
            p
            for p in parts
            if p["enabled"]
            and is_due(
                p,
                today,
                parse_day(self.data["last_done"].get(p["id"])),
                parse_day(self.data["moved"].get(p["id"])),
            )
        ]
        skipped_next: set[str] = set()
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
            if carried and rooms:
                run["carried"] = list(rooms)  # what's left from the day before, for the calendar
            self.data["runs"][plan["id"]] = run
            changed = True
            parent = self.plan(plan["parent"]) or {}
            if today.isoformat() in parent.get("postponed", []):
                self._postpone(plan, run, today)
            elif plan.get("skip_next") or today.isoformat() in plan.get("skip_dates", []):
                if plan.get("skip_next"):
                    skipped_next.add(plan["parent"])  # reset once every part has been skipped
                self._finish(plan, run, SKIPPED, "Skipped by you")
            elif rooms is None:
                self._finish(plan, run, SKIPPED, "Another plan already cleans these rooms today")

        for pid in skipped_next:
            if parent := self.plan(pid):
                parent["skip_next"] = False

        # reminders: one per plan, however many robots it has
        for pid in dict.fromkeys(p["parent"] for p in due):
            parent = self.plan(pid)
            rem = parent["notify"]["reminder"] if parent else None
            runs = self._part_runs(pid, today.isoformat())
            if (
                rem
                and rem["enabled"]
                and any(r["state"] != SKIPPED for r in runs.values())
                and not any(r.get("reminded") for r in runs.values())
                and now >= _at(today, rem["time"])
            ):
                for r in runs.values():
                    r["reminded"] = True
                changed = True
                await self._async_notify(next(p for p in due if p["parent"] == pid), "reminder")

        await self._async_watch_running()

        # start or give up on waiting runs
        for plan in self._parts():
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
        for plan in self._parts():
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
                notes = []
                if missed:
                    names = robot.info()["area_names"]
                    run["missed_rooms"] = missed
                    notes.append(f"Couldn't reach {rooms_text([names.get(r) or robot.state.segments.get(r) or r for r in missed])}")
                if run.get("no_mop"):
                    notes.append(run["no_mop"])
                # which rooms it cleaned; a whole-home run that got everywhere (but maybe a room it
                # couldn't reach) doesn't list them, there's nothing to tell apart
                names = self._room_names(plan)
                cleaned = [r for r in run.get("planned_rooms", []) if r not in run.get("missed_rooms", [])]
                if run.get("carried"):
                    left = [r for r in run["carried"] if r in cleaned]
                    if left:
                        notes.insert(0, f"{join_names([names.get(r, r) for r in left])} cleaned, left from the day before")
                elif plan.get("rooms") and cleaned:
                    notes.insert(0, f"{join_names([names.get(r, r) for r in cleaned])} cleaned")
                if notes and (missed or run.get("no_mop")):
                    self._finish(plan, run, PARTIAL, "; ".join(notes))
                else:
                    self._finish(plan, run, DONE, "; ".join(notes))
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
        done = self._done_rooms(run)
        rooms = [r for r in wanted if r not in done and (not all_rooms or r in all_rooms)]
        mode, no_mop, cant = _mode_for(plan, robot)
        if cant:
            # a mop-only plan on a robot that can't mop right now: this robot sits it out
            run["note"] = True
            self._finish(plan, run, SKIPPED, cant)
            return
        if no_mop:
            run["no_mop"] = no_mop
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
        # every room this run set out to clean (also before a pause), and the ones it got done
        planned = run.get("planned_rooms") or run.get("cleaning_rooms") or []
        done_rooms = [r for r in planned if r in self._done_rooms(run)]
        partly = bool(done_rooms)
        if plan["presence"]["if_never_empty"] == "tomorrow" and run["state"] in (WAITING, PAUSED):
            tomorrow = (day + timedelta(days=1)).isoformat()
            self.data["moved"][plan["id"]] = tomorrow
            why = "Nobody left the house" if plan["presence"]["only_when_away"] else "The robot was busy"
            if partly:
                # tomorrow only the rooms that are left
                left = [r for r in planned if r not in done_rooms]
                self.data["carry"][plan["id"]] = left
                names = self._room_names(plan)
                done = join_names([names.get(r, r) for r in done_rooms])
                why = f"{done} cleaned; {join_names([names.get(r, r) for r in left])} moved to the next day"
            self._finish(plan, run, MOVED, why)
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
                "robot": plan.get("robot"),
                "date": run["date"],
                "ended": dt_util.now().isoformat(),
                "result": result,
                "detail": detail,
                "area": run.get("area"),
                "minutes": run.get("minutes"),
                "paused": run.get("paused_times", 0),
                "note": bool(run.get("note")),
            }
        )

    # -------------------------------------------------------- notifications

    async def _async_notify(self, plan: dict, kind: str, rooms: list[str] | None = None, error: bool = False) -> None:
        """Send a plan's reminder, start or end message: one per plan, covering all its robots.

        `plan` is the part (one robot) that triggered it. Start goes out with the first robot to
        start, end once the last robot is done; errors go out straight away for that robot.
        """
        parent = self.plan(plan.get("parent", plan["id"])) or plan
        cfg = parent["notify"][kind]
        if not cfg.get("enabled") or not cfg.get("to"):
            return
        this_run = self.data["runs"].get(plan["id"]) or {}
        day = this_run.get("date") or dt_util.now().date().isoformat()
        parts = {p["id"]: p for p in plan_parts(parent)} or {plan["id"]: plan}
        runs = {k: r for k, r in self._part_runs(parent["id"], day).items() if k in parts} or {plan["id"]: this_run}

        if error:
            robot = self._robots().get(plan["robot"])
            message = f"{robot.name if robot else 'Robot'} stopped with an error: {this_run.get('detail', '')}"
            await self._async_send(parent, cfg, message)
            return
        if kind == "start":
            if any(r.get("start_sent") for r in runs.values()):
                return
            this_run["start_sent"] = True
            involved = {k: r for k, r in runs.items() if r["state"] not in (SKIPPED, MISSED, MOVED)}
        elif kind == "end":
            if any(r["state"] not in FINAL for r in runs.values()) or any(r.get("end_sent") for r in runs.values()):
                return  # another robot is still at it, or this was already sent
            for r in runs.values():
                r["end_sent"] = True
            involved = {k: r for k, r in runs.items() if r["state"] in (DONE, PARTIAL)}
        else:
            involved = {k: r for k, r in runs.items() if r["state"] != SKIPPED}
        if not involved:
            return

        robot_names: list[str] = []
        room_names: list[str] = []
        whole = True
        missed: list[str] = []
        area = 0
        minutes = 0
        for k, run in involved.items():
            part = parts.get(k, plan)
            robot = self._robots().get(part["robot"])
            if robot is None:
                continue
            robot_names.append(robot.name)
            names = robot.info()["area_names"]
            segs = robot.state.segments
            label = lambda r: names.get(r) or segs.get(r) or r  # noqa: E731
            if k == plan["id"] and rooms is not None:
                mine = rooms
            else:
                mine = run.get("cleaning_rooms") or run.get("rooms") or part["rooms"]
            if kind == "end" and run.get("missed_rooms"):
                mine = [r for r in run.get("planned_rooms", mine) if r not in run["missed_rooms"]]
                missed += [label(r) for r in run["missed_rooms"]]
            if part["rooms"] or (kind == "end" and run.get("missed_rooms")):
                whole = False
            room_names += [label(r) for r in (mine or list(segs))]
            area += run.get("area") or 0
            minutes = max(minutes, run.get("minutes") or 0)
        if not robot_names:
            return
        message = format_message(
            cfg.get("message") or "",
            robot=_join(robot_names),
            plan=parent["name"],
            task=task_text(parent),
            rooms="the whole home" if whole else rooms_text(list(dict.fromkeys(room_names))),
            area=area if kind == "end" else "–",
            time=f"{minutes} min" if kind == "end" else "– min",
        )
        if kind == "end" and missed:
            message = f"{message} Couldn't reach {rooms_text(missed)}."
        if kind == "end":
            for k, run in involved.items():
                if run.get("no_mop") and (robot := self._robots().get(parts.get(k, plan)["robot"])):
                    message = f"{message} {robot.name}: {run['no_mop'].lower()}."
        await self._async_send(parent, cfg, message)

    async def _async_send(self, parent: dict, cfg: dict, message: str) -> None:
        for service in cfg["to"]:
            if not service.startswith("notify."):
                continue
            try:
                await self.hass.services.async_call(
                    "notify", service.split(".", 1)[1], {"title": parent["name"], "message": message}, blocking=False
                )
            except Exception as err:  # noqa: BLE001 - a broken phone shouldn't break the schedule
                _LOGGER.warning("Couldn't send notification to %s: %s", service, err)
