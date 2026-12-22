/**
 * Finding where on its path the robot was. Matched by position, not by counting, as Valetudo thins
 * out older parts of the path, which shifts the points' indexes. Lanes run right next to each other
 * and to the walls, so the newest point that fits wins, not the nearest one overall: an older lane or
 * the room's edge can be a few centimetres closer than the stretch the robot is really on.
 */
export function nearestOnPath(path: number[], x: number, y: number, window = 1500): number {
  const n = path.length / 2;
  const stop = Math.max(0, n - window);
  let best = -1;
  let bestD = Infinity;
  for (let i = n - 1; i >= stop; i--) {
    const d = Math.hypot(path[2 * i] - x, path[2 * i + 1] - y);
    if (d <= 6) return i; // on the path itself: the newest such point
    if (d < bestD) {
      bestD = d;
      best = i;
    }
    // close to it a moment ago and moving away again (going back in time): that's where it was
    if (bestD <= 25 && d > bestD + 50) return best;
  }
  return bestD < 35 ? best : -1;
}

/** Length of a route in cm, starting from (x, y). */
export function routeLength(x: number, y: number, pts: [number, number][]): number {
  let len = 0;
  let px = x;
  let py = y;
  for (const [qx, qy] of pts) {
    len += Math.hypot(qx - px, qy - py);
    px = qx;
    py = qy;
  }
  return len;
}

/** A route this much longer than the straight way can't be real: the match went wrong. */
export function plausibleRoute(x: number, y: number, pts: [number, number][]): boolean {
  if (!pts.length) return true;
  const [tx, ty] = pts[pts.length - 1];
  const straight = Math.hypot(tx - x, ty - y);
  return routeLength(x, y, pts) <= straight * 2 + 150;
}

/** The last few points of a path: where it ended at one moment, to find that spot again later. */
export function pathAnchor(path: number[]): number[] {
  return path.slice(Math.max(0, path.length - 8));
}

/**
 * Where a path ended when `anchor` was taken, as an index into the current path: found by the exact
 * points, not by counting, as the robot thins out older parts of its path (shifting the indexes) and
 * the last point Valetudo adds is the robot's own position, which isn't kept. -1: not found.
 */
export function findAnchor(path: number[], anchor: number[]): number {
  const n = path.length / 2;
  const m = anchor.length / 2;
  const stop = Math.max(0, n - 4000);
  for (let a = m - 1; a >= 0; a--) {
    const ax = anchor[2 * a];
    const ay = anchor[2 * a + 1];
    for (let i = n - 1; i >= stop; i--) {
      if (Math.abs(path[2 * i] - ax) <= 1 && Math.abs(path[2 * i + 1] - ay) <= 1) {
        return Math.min(n - 1, i + (m - 1 - a)); // the points that came after it then
      }
    }
  }
  return -1;
}
