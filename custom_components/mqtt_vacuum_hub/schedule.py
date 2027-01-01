"""Pure scheduling rules: when plans are due, overlap skipping and the calendar.

No Home Assistant imports, so the rules can be tested on their own. The
runtime in scheduler.py decides *when* to act; this module decides *what*.
"""

from __future__ import annotations

import uuid
from datetime import date, timedelta
from typing import Any

MOP_MODES = ("vacuum_and_mop", "vacuum_then_mop")
ON_RETURN = ("resume", "finish", "restart", "ignore")
IF_NEVER_EMPTY = ("tomorrow", "run_anyway", "skip")

# Day markers shown in the card's calendar
PLANNED = "planned"
DONE = "done"
PARTIAL = "partial"  # done, but some rooms couldn't be reached
MISSED = "missed"
SKIPPED = "skipped"  # skipped by the "mopped the same day" rule, or by you
MOVED = "moved"  # tried, nobody left the house, moved to the next day
WAITING = "waiting"  # today: waiting for its time window or an empty house
RUNNING = "running"
PAUSED = "paused"  # today: paused because someone came home
STOPPED = "stopped"
ERROR = "error"
OFF = "off"  # auto cleaning is switched off


# {robot}, {task}, {rooms}, {plan}, {area} and {time} are filled in when the message is sent
DEFAULT_MESSAGES = {
    "reminder": "{robot} would like to {task} {rooms} today. Please clear the floors.",
    "start": "{robot} started to {task} {rooms}.",
    "end": "{robot} finished cleaning {rooms}: {area} m² in {time}.",
}
# earlier defaults: plans that still have them get the new ones
OLD_DEFAULTS = {
    "reminder": ("The vacuum runs today. Please pick things up from the floor.",),
    "start": ("{robot} started: {rooms}",),
    "end": ("{robot} finished: {area} m² in {time}",),
}

TASKS = {
    "vacuum": "vacuum",
    "mop": "mop",
    "vacuum_and_mop": "vacuum and mop",
    "vacuum_then_mop": "vacuum and then mop",
}


def task_text(plan: dict[str, Any]) -> str:
    """What the robot does, for messages: "vacuum", "mop", "vacuum and mop"..."""
    return TASKS.get(operation_mode(plan) or "", "clean")


def rooms_text(names: list[str]) -> str:
    """"the Kitchen", "the Kitchen and Hallway", "the Kitchen, Hallway and Bedroom", or "the whole home"."""
    if not names:
        return "the whole home"
    if len(names) == 1:
        return f"the {names[0]}"
    return f"the {', '.join(names[:-1])} and {names[-1]}"


def new_plan(robot: str, name: str = "New plan") -> dict[str, Any]:
    """A plan with sensible defaults; the card edits a copy and saves it."""
    return {
        "id": uuid.uuid4().hex[:10],
        "name": name,
        "enabled": True,
        "robot": robot,  # the first robot, kept for older cards
        "robots": [robot] if robot else [],
        "repeat": {"type": "interval", "every": 3, "start": None, "from_last_run": True, "days": []},
        "rooms": [],  # "robot/segment" ids; empty = each robot's whole home
        "mode": {"operation_mode": None, "fan_speed": None, "water_usage": None, "iterations": 1},
        "window": {"start": "09:00", "end": "18:00"},
        # people: who must be away; empty means everyone in Home Assistant, now and later
        "presence": {"only_when_away": True, "people": [], "on_return": "resume", "if_never_empty": "tomorrow"},
        "skip_overlap": True,
        "notify": {
            "reminder": {
                "enabled": False,
                "time": "07:30",
                "message": DEFAULT_MESSAGES["reminder"],
                "to": [],
            },
            "start": {"enabled": False, "message": DEFAULT_MESSAGES["start"], "to": []},
            "end": {"enabled": False, "message": DEFAULT_MESSAGES["end"], "to": []},
        },
        "skip_next": False,
        "skip_dates": [],  # days you skipped in the calendar, "YYYY-MM-DD"
        "postponed": [],  # days you moved to the next day from the calendar, "YYYY-MM-DD"
    }


def normalize_plan(plan: dict[str, Any]) -> dict[str, Any]:
    """Fill in missing keys and clamp values, so stored and saved plans are always complete."""
    robots = [str(r) for r in plan.get("robots") or ([plan["robot"]] if plan.get("robot") else [])]
    base = new_plan(robots[0] if robots else "")
    out = {**base, **{k: v for k, v in plan.items() if k in base}}
    for key in ("repeat", "mode", "window", "presence"):
        out[key] = {**base[key], **(plan.get(key) or {})}
    out["notify"] = {
        k: {**base["notify"][k], **((plan.get("notify") or {}).get(k) or {})} for k in base["notify"]
    }
    for k, cfg in out["notify"].items():
        if cfg.get("message") in OLD_DEFAULTS.get(k, ()):
            cfg["message"] = DEFAULT_MESSAGES[k]
    rep = out["repeat"]
    if rep.get("type") not in ("interval", "weekly"):
        rep["type"] = "interval"
    rep["every"] = max(1, min(60, int(rep.get("every") or 1)))
    rep["days"] = sorted({int(d) for d in rep.get("days") or [] if 0 <= int(d) <= 6})
    out["mode"]["iterations"] = max(1, min(3, int(out["mode"].get("iterations") or 1)))
    out["presence"]["people"] = sorted({str(p) for p in out["presence"].get("people") or [] if str(p).startswith("person.")})
    if out["presence"]["on_return"] not in ON_RETURN:
        out["presence"]["on_return"] = "resume"
    if out["presence"]["if_never_empty"] not in IF_NEVER_EMPTY:
        out["presence"]["if_never_empty"] = "tomorrow"
    out["robots"] = list(dict.fromkeys(robots))
    out["robot"] = out["robots"][0] if out["robots"] else ""
    # rooms belong to a robot ("robot/segment"): two robots can use the same segment numbers.
    # Plans from before multiple robots have plain segment ids, which belong to their one robot.
    rooms = []
    for r in out.get("rooms") or []:
        r = str(r)
        if "/" not in r and out["robot"]:
            r = f"{out['robot']}/{r}"
        if r.split("/", 1)[0] in out["robots"] and r not in rooms:
            rooms.append(r)
    out["rooms"] = rooms
    # older plans had a vacuum-only version of the overlap rule; plans saved before a setting
    # existed keep it off, only brand new plans get the new defaults
    if "skip_overlap" not in plan:
        out["skip_overlap"] = bool(plan.get("skip_if_mopped"))
    if "only_when_away" not in (plan.get("presence") or {}):
        out["presence"]["only_when_away"] = False
    out["skip_overlap"] = bool(out.get("skip_overlap"))
    out["skip_dates"] = sorted({d for d in (out.get("skip_dates") or []) if parse_day(str(d))})
    out["postponed"] = sorted({d for d in (out.get("postponed") or []) if parse_day(str(d))})
    out["name"] = str(out.get("name") or "Plan")[:60]
    return out


def plan_parts(plan: dict[str, Any]) -> list[dict[str, Any]]:
    """One part per robot, each a plan of its own for that robot with plain segment ids.

    The scheduler runs the parts; the card shows the plan. A single-robot plan's part
    keeps the plan's id, so its history and runs stay where they were.
    """
    robots = plan.get("robots") or ([plan["robot"]] if plan.get("robot") else [])
    multi = len(robots) > 1
    parts = []
    for robot in robots:
        segs = [r.split("/", 1)[1] for r in plan["rooms"] if r.split("/", 1)[0] == robot]
        if plan["rooms"] and not segs:
            continue  # none of the picked rooms are this robot's
        parts.append(
            {**plan, "id": f"{plan['id']}@{robot}" if multi else plan["id"], "parent": plan["id"], "robot": robot, "rooms": segs}
        )
    return parts


def parent_id(part_id: str) -> str:
    return part_id.split("@", 1)[0]


# when a plan's robots disagree on a day, the calendar shows the most telling state
_SHOWN_FIRST = (RUNNING, PAUSED, WAITING, ERROR, MISSED, PARTIAL, MOVED, STOPPED, PLANNED, DONE, SKIPPED, OFF)


def merge_items(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Calendar items of a plan's parts on one day, as one item per plan."""
    by_plan: dict[str, list[dict[str, Any]]] = {}
    for it in items:
        by_plan.setdefault(parent_id(it["plan"]), []).append(it)
    out = []
    for pid, its in by_plan.items():
        best = min(its, key=lambda i: _SHOWN_FIRST.index(i["status"]) if i["status"] in _SHOWN_FIRST else 99)
        status = best["status"]
        # a robot that couldn't do its share (no mop, rooms missed) makes the day "partly done"
        if status == DONE and any(i.get("note") or i["status"] in (PARTIAL, MISSED, ERROR) for i in its):
            status = PARTIAL
        notes = [i.get("detail") for i in its if i.get("detail") and (i is best or i.get("note") or i["status"] != best["status"])]
        item = {"plan": pid, "status": status, "detail": "; ".join(dict.fromkeys(notes))}
        if all(i.get("by_you") for i in its):
            item["by_you"] = True
        elif "by_you" in item:
            item.pop("by_you")
        out.append(item)
    return out


def parse_day(value: str | None) -> date | None:
    if not value:
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        return None


def is_due(plan: dict[str, Any], day: date, last_done: date | None, moved_to: date | None) -> bool:
    """Is the plan scheduled to clean on this day?"""
    if moved_to == day:
        return True
    rep = plan["repeat"]
    if rep["type"] == "weekly":
        return day.weekday() in rep.get("days", [])
    every = rep["every"]
    if rep.get("from_last_run") and last_done:
        delta = (day - last_done).days
        return delta > 0 and delta % every == 0
    start = parse_day(rep.get("start")) or day
    delta = (day - start).days
    return delta >= 0 and delta % every == 0


def operation_mode(plan: dict[str, Any]) -> str | None:
    return (plan.get("mode") or {}).get("operation_mode")


def _work(plan: dict[str, Any]) -> set[str]:
    """What a plan does to a floor: vacuum, mop or both."""
    mode = operation_mode(plan)
    if mode == "mop":
        return {"mop"}
    if mode in MOP_MODES:
        return {"vacuum", "mop"}
    return {"vacuum"}  # vacuum, or whatever the robot is set to


def _strength(plan: dict[str, Any], all_rooms: list[str]) -> tuple:
    """Which of two plans keeps a room they both clean: more work, then more rooms, then earlier."""
    h, m = (plan.get("window", {}).get("start") or "00:00").split(":")[:2]
    return (len(_work(plan)), len(plan["rooms"] or all_rooms), -(int(h) * 60 + int(m)), plan["id"])


def skipped_on(plan: dict[str, Any], day: date | None) -> bool:
    """Did you skip this plan on this day in the calendar?"""
    return day is not None and day.isoformat() in (plan.get("skip_dates") or [])


def effective_rooms(
    plan: dict[str, Any], same_day: list[dict[str, Any]], all_rooms: list[str], day: date | None = None
) -> list[str] | None:
    """Rooms this plan should actually clean on a day, or None if it's skipped.

    With skip_overlap, a plan drops each room that another plan on the same robot
    cleans that day doing at least the same work (a whole-home mop covers a kitchen
    mop; vacuum and mop covers vacuum). When both would cover each other, the
    stronger plan keeps the room, so it's never dropped from both. If nothing is
    left, the plan is skipped. An empty room list means the whole home.
    """
    if not plan.get("skip_overlap"):
        return plan["rooms"]
    mine = list(plan["rooms"]) or list(all_rooms)
    work = _work(plan)
    strength = _strength(plan, all_rooms)
    others = [
        o
        for o in same_day
        if o["id"] != plan["id"]
        and o["robot"] == plan["robot"]
        and not o.get("skip_next")
        and not skipped_on(o, day)
    ]
    dropped = set()
    for room in mine:
        for other in others:
            if (
                room in (other["rooms"] or all_rooms)
                and _work(other) >= work
                and _strength(other, all_rooms) > strength
            ):
                dropped.add(room)
                break
    if not dropped:
        return plan["rooms"]
    left = [r for r in mine if r not in dropped]
    return left or None


def future_due_days(
    plan: dict[str, Any], first: date, last: date, last_done: date | None, moved_to: date | None
) -> list[date]:
    """Days from `first` to `last` the plan is expected to run, assuming each run happens."""
    out = []
    rep = plan["repeat"]
    if rep["type"] == "interval" and rep.get("from_last_run") and last_done:
        day = last_done + timedelta(days=rep["every"])
        if moved_to and moved_to > last_done:
            day = moved_to
        while day < first:
            day += timedelta(days=rep["every"])
        while day <= last:
            out.append(day)
            day += timedelta(days=rep["every"])
        return out
    day = first
    while day <= last:
        if is_due(plan, day, None, moved_to):
            out.append(day)
        day += timedelta(days=1)
    return out


def calendar(
    plans: list[dict[str, Any]],
    *,
    today: date,
    weeks: int,
    last_done: dict[str, str],
    moved: dict[str, str],
    history: list[dict[str, Any]],
    today_runs: dict[str, dict[str, Any]],
    rooms_by_robot: dict[str, list[str]],
    auto: bool,
) -> list[dict[str, Any]]:
    """Calendar from Monday of this week, `weeks` weeks long.

    Each day is {"date": "YYYY-MM-DD", "items": [{"plan": id, "status": ...}]}.
    Past days come from history, today from the live runs, the future from
    the plan rules.
    """
    start = today - timedelta(days=today.weekday())
    end = start + timedelta(days=7 * weeks - 1)
    by_day: dict[date, list[dict[str, Any]]] = {start + timedelta(days=i): [] for i in range(7 * weeks)}

    for entry in history:
        d = parse_day(entry.get("date"))
        if d and start <= d < today:
            by_day[d].append(
                {"plan": entry["plan"], "status": entry["result"], "detail": entry.get("detail") or "", "note": bool(entry.get("note"))}
            )

    enabled = [p for p in plans if p.get("enabled")]
    for plan in plans:
        run = today_runs.get(plan["id"])
        if run:
            by_day[today].append(
                {"plan": plan["id"], "status": run["state"], "detail": run.get("detail") or "", "note": bool(run.get("note"))}
            )

    # future (and today, if nothing has happened yet)
    expected: dict[date, list[dict[str, Any]]] = {}
    for plan in enabled:
        days = future_due_days(
            plan, today, end, parse_day(last_done.get(plan["id"])), parse_day(moved.get(plan["id"]))
        )
        for i, d in enumerate(days):
            if d == today and plan["id"] in today_runs:
                continue
            expected.setdefault(d, []).append({"plan": plan, "first": i == 0})
    for d, items in expected.items():
        same_day = [it["plan"] for it in items]
        for it in items:
            plan = it["plan"]
            item: dict[str, Any] = {"plan": plan["id"], "status": PLANNED}
            if not auto:
                item["status"] = OFF
            elif (it["first"] and plan.get("skip_next")) or skipped_on(plan, d):
                item.update(status=SKIPPED, detail="Skipped by you", by_you=True)
            elif effective_rooms(plan, same_day, rooms_by_robot.get(plan["robot"], []), d) is None:
                item.update(status=SKIPPED, detail="Another plan already cleans these rooms that day")
            by_day[d].append(item)

    return [{"date": d.isoformat(), "items": items} for d, items in sorted(by_day.items())]


def next_run_text(
    plan: dict[str, Any], today: date, last_done: date | None, moved_to: date | None
) -> str | None:
    """The next day this plan runs, as an ISO date, looking up to 60 days ahead."""
    days = future_due_days(plan, today, today + timedelta(days=60), last_done, moved_to)
    if plan.get("skip_next") and days:
        days = days[1:]
    days = [d for d in days if not skipped_on(plan, d)]
    return days[0].isoformat() if days else None


def format_message(template: str, **values: Any) -> str:
    """Fill {robot}, {plan}, {rooms}, {area}, {time}; unknown placeholders stay as they are."""

    class Keep(dict):
        def __missing__(self, key: str) -> str:
            return "{" + key + "}"

    try:
        return template.format_map(Keep(**{k: ("" if v is None else v) for k, v in values.items()}))
    except (ValueError, IndexError):
        return template
