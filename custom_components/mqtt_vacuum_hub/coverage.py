"""How much of each room the robot has covered, worked out from its path.

Valetudo doesn't report cleaned area per room, but it does send the path the
robot drove. Tracing that path with the robot's cleaning width and comparing it
with each room's floor gives a good estimate. Pure, no Home Assistant.
"""

from __future__ import annotations

import math
from typing import Any

CLEAN_WIDTH_CM = 30  # what the robot cleans as it drives: roughly its brush and suction width
MAX_GAP_CM = 250  # a longer jump between path points is a relocalisation, not driving


class Coverage:
    """Map pixels the robot's path has covered during the current run."""

    def __init__(self) -> None:
        self.covered: set[tuple[int, int]] = set()
        self._ps = 5
        self._disk: list[tuple[int, int]] = []
        self._last: tuple[float, float] | None = None
        self._skip_before: tuple[float, float] | None = None

    def reset(self) -> None:
        self.covered = set()
        self._last: tuple[float, float] | None = None  # the last path point traced
        self._skip_before: tuple[float, float] | None = None  # a new run: ignore the path up to here

    def start_run(self, path: list[float]) -> None:
        """A new run starts: forget what's covered and ignore the path so far (it's the last run's)."""
        self.reset()
        if len(path) >= 2:
            self._skip_before = (path[-2], path[-1])

    @staticmethod
    def _find(path: list[float], point: tuple[float, float]) -> int:
        """Index of `point` in the path, newest first. Found by position, not by counting: Valetudo
        thins out older parts of the path, which shifts the indexes of the points."""
        for i in range(len(path) // 2 - 1, -1, -1):
            if abs(path[2 * i] - point[0]) < 1 and abs(path[2 * i + 1] - point[1]) < 1:
                return i
        return -1

    def update(self, path: list[float], pixel_size: int) -> None:
        """Trace the part of the path that is new since the last update."""
        if pixel_size != self._ps or not self._disk:
            self._ps = pixel_size or 5
            r = max(1, round(CLEAN_WIDTH_CM / 2 / self._ps))
            self._disk = [(dx, dy) for dx in range(-r, r + 1) for dy in range(-r, r + 1) if dx * dx + dy * dy <= r * r]
            self.covered = set()
            self._last = None
        n = len(path) // 2
        if not n:
            return
        if self._skip_before is not None:
            j = self._find(path, self._skip_before)
            if j < 0:
                self._skip_before = None  # the last run's path is gone: this path is all the new run
                start = 0
            else:
                start = j
                if j == n - 1:
                    return  # nothing new yet
                self._skip_before = None
        elif self._last is not None:
            j = self._find(path, self._last)
            # not found: the path was cleared or reshaped; trace it all (covered only grows)
            start = j if j >= 0 else 0
        else:
            start = 0
        ps = self._ps
        max_gap = MAX_GAP_CM / ps
        self._stamp(path[2 * start] / ps, path[2 * start + 1] / ps)
        for i in range(start + 1, n):
            x0, y0 = path[2 * i - 2] / ps, path[2 * i - 1] / ps
            x1, y1 = path[2 * i] / ps, path[2 * i + 1] / ps
            if math.hypot(x1 - x0, y1 - y0) > max_gap:
                self._stamp(x1, y1)
                continue
            k = max(1, int(max(abs(x1 - x0), abs(y1 - y0))))
            for j in range(1, k + 1):
                self._stamp(x0 + (x1 - x0) * j / k, y0 + (y1 - y0) * j / k)
        self._last = (path[-2], path[-1])

    def _stamp(self, x: float, y: float) -> None:
        cx, cy = int(x), int(y)
        add = self.covered.add
        for dx, dy in self._disk:
            add((cx + dx, cy + dy))

    def rooms(self, layers: list[dict[str, Any]]) -> dict[str, float]:
        """Covered share (0 to 1) of each room on a compact map."""
        out: dict[str, float] = {}
        if not self.covered:
            return out
        covered = self.covered
        for layer in layers:
            if layer.get("type") != "segment" or layer.get("segmentId") is None:
                continue
            p = layer.get("pixels") or []
            total = hit = 0
            for i in range(0, len(p) - 2, 3):
                y = p[i + 1]
                for x in range(p[i], p[i] + p[i + 2]):
                    total += 1
                    if (x, y) in covered:
                        hit += 1
            if total:
                out[str(layer["segmentId"])] = round(hit / total, 3)
        return out
