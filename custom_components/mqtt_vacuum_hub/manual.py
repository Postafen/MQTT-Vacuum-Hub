"""Cleaning started by hand (from the card, Valetudo or the robot's button), for the calendar.

Plans keep their own runs. Anything a robot cleans while no plan is running it is recorded here,
so the schedule's calendar shows every cleaning, not only the planned ones.
"""

from __future__ import annotations

from typing import Any
from uuid import uuid4

BUSY = {"cleaning", "paused", "returning", "moving", "manual_control"}
READY = {"docked", "idle"}
JOB_FRESH_S = 120  # a clean command this recent says which rooms a run that starts now is for


def manual_id(entry: dict[str, Any]) -> str:
    return f"manual:{entry['id']}"


class ManualRuns:
    """Follows each robot's status and records the runs no plan started."""

    def __init__(self, entries: list[dict[str, Any]] | None = None) -> None:
        self.entries: list[dict[str, Any]] = list(entries or [])
        self._last: dict[str, str | None] = {}

    def active(self, robot_id: str) -> dict[str, Any] | None:
        return next((e for e in reversed(self.entries) if e["robot"] == robot_id and e["state"] == "running"), None)

    def update(
        self,
        robot_id: str,
        status: str | None,
        *,
        today: str,
        now_iso: str,
        planned: bool,
        job: dict[str, Any] | None = None,
        job_age: float | None = None,
    ) -> dict[str, Any] | None:
        """Feed a robot's status. Returns the run that just ended, if one did.

        `planned`: a plan is running this robot now, so this cleaning is the plan's.
        `job`: the last clean command sent through this integration, `job_age` seconds ago.
        """
        before = self._last.get(robot_id)
        self._last[robot_id] = status
        current = self.active(robot_id)
        if current is None:
            started = status == "cleaning" and before not in BUSY and before is not None
            if started and not planned:
                fresh = job is not None and job_age is not None and job_age <= JOB_FRESH_S
                self.entries.append(
                    {
                        "id": uuid4().hex[:10],
                        "robot": robot_id,
                        "date": today,
                        "started": now_iso,
                        "state": "running",
                        "rooms": (job or {}).get("segments") if fresh else None,
                    }
                )
            return None
        if planned:  # a plan took over this robot: its run is the plan's now
            self.entries.remove(current)
            return None
        if status in READY or status == "error":
            current["state"] = "error" if status == "error" else "done"
            current["ended"] = now_iso
            return current
        return None

    def prune(self, cutoff: str) -> None:
        self.entries = [e for e in self.entries if e.get("date", "") >= cutoff or e["state"] == "running"]

    def calendar_items(self, day: str, names: dict[str, dict[str, str]]) -> list[dict[str, Any]]:
        """This day's runs for the calendar. `names`: robot id -> {segment id: room name}."""
        items = []
        for e in self.entries:
            if e.get("date") != day:
                continue
            rooms = names.get(e["robot"], {})
            covered = e.get("cleaned") or e.get("rooms") or []
            parts = []
            # rooms picked by hand: say which got cleaned. The whole home: only what it missed.
            whole = not e.get("rooms")
            if covered and not (whole and e["state"] != "running"):
                parts.append(join_names([rooms.get(str(s), str(s)) for s in covered]))
            if e.get("area"):
                parts.append(f"{e['area']} m²")
            if e.get("missed"):
                parts.append("Couldn't reach " + join_names([rooms.get(str(s), str(s)) for s in e["missed"]]))
            status = {"running": "running", "done": "done", "partial": "partial", "error": "error"}[e["state"]]
            items.append(
                {
                    "plan": manual_id(e),
                    "status": status,
                    "detail": " · ".join(parts),
                    "note": False,
                    "manual": True,
                    "robot": e["robot"],
                }
            )
        return items


def join_names(names: list[str]) -> str:
    """Kitchen, Kitchen and Hallway, or Kitchen, Hallway and Office."""
    names = [n for n in names if n]
    if len(names) <= 1:
        return "".join(names)
    return ", ".join(names[:-1]) + " and " + names[-1]
