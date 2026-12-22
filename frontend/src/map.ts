// Draws a Valetudo map on a canvas and turns taps back into rooms or map coordinates.

import type { RobotMap } from "./types";

export interface MapColors {
  floor: string;
  wall: string;
  rooms: string[];
  selected: string;
  text: string;
  labelBg: string;
  primary: string;
  path: string;
  noGo: string;
  noMop: string;
  warn: string;
  robot: string;
  carpet: string;
  ramp: string;
  threshold: string;
  curtain: string;
}

/** Map features worth a legend entry, in the order they're listed. */
export const FEATURES = [
  "no_go_area",
  "no_mop_area",
  "virtual_wall",
  "carpet",
  "ramp",
  "threshold",
  "curtain",
  "obstacle",
] as const;
export type Feature = (typeof FEATURES)[number];

export interface Overlay {
  selected: string[]; // segment ids, in cleaning order
  labels: Record<string, string>; // segment id -> label
  zones: [number, number, number, number][]; // cm
  draftZone: [number, number, number, number] | null;
  target: [number, number] | null; // cm
  iconRooms?: string[]; // rooms the card shows as an icon on top of the canvas instead of a text label
  skipRobot?: boolean; // the card draws the robot on its own layer, so it can glide between updates
}

/** Robot position in map centimetres, and heading in degrees, as Valetudo reports it. */
export interface Pose {
  x: number;
  y: number;
  angle: number;
}

interface Row {
  x0: number;
  x1: number;
  seg: string;
}

const PAD = 4; // pixels of map around the content

export interface ViewOptions {
  rotate?: 0 | 90 | 180 | 270; // clockwise
  mirrorX?: boolean; // flip left-right
  mirrorY?: boolean; // flip up-down
}

/** Affine map-pixel -> view coordinates: u = a*x + b*y + e, v = c*x + d*y + f. */
type Affine = [number, number, number, number, number, number];

export class MapView {
  private map: RobotMap;
  private minX = 0;
  private minY = 0;
  private w = 1;
  private h = 1;
  private rows = new Map<number, Row[]>();
  private segOrder: string[] = [];
  scale = 1;

  private m: Affine = [1, 0, 0, 0, 1, 0];
  private vw = 1; // view size, after rotation
  private vh = 1;

  constructor(map: RobotMap, opts: ViewOptions = {}) {
    this.map = map;
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (const layer of map.layers) {
      const p = layer.pixels;
      for (let i = 0; i < p.length; i += 3) {
        const x = p[i],
          y = p[i + 1],
          n = p[i + 2];
        if (x < minX) minX = x;
        if (x + n - 1 > maxX) maxX = x + n - 1;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (layer.type === "segment" && layer.segmentId != null) {
          let list = this.rows.get(y);
          if (!list) this.rows.set(y, (list = []));
          list.push({ x0: x, x1: x + n - 1, seg: String(layer.segmentId) });
        }
      }
      if (layer.type === "segment" && layer.segmentId != null) {
        this.segOrder.push(String(layer.segmentId));
      }
    }
    if (!isFinite(minX)) {
      minX = minY = 0;
      maxX = maxY = 1;
    }
    this.minX = minX - PAD;
    this.minY = minY - PAD;
    this.w = maxX - minX + 1 + PAD * 2;
    this.h = maxY - minY + 1 + PAD * 2;

    // Build the view transform: shift to the corner, mirror, then rotate.
    let [a, b, e] = [1, 0, -this.minX];
    let [c, d, f] = [0, 1, -this.minY];
    let w = this.w,
      h = this.h;
    if (opts.mirrorX) [a, b, e] = [-a, -b, w - e];
    if (opts.mirrorY) [c, d, f] = [-c, -d, h - f];
    const rot = opts.rotate ?? 0;
    if (rot === 90) {
      [a, b, e, c, d, f] = [-c, -d, h - f, a, b, e];
      [w, h] = [h, w];
    } else if (rot === 180) {
      [a, b, e, c, d, f] = [-a, -b, w - e, -c, -d, h - f];
    } else if (rot === 270) {
      [a, b, e, c, d, f] = [c, d, f, -a, -b, w - e];
      [w, h] = [h, w];
    }
    this.m = [a, b, e, c, d, f];
    this.vw = w;
    this.vh = h;
  }

  /** Screen position of the first entity of a type (robot_position, charger_location). */
  entityScreen(type: string): [number, number] | null {
    const e = this.map.entities.find((x) => x.type === type);
    if (!e || e.points.length < 2) return null;
    const ps = this.pixelSize;
    return this.toScreen(e.points[0] / ps, e.points[1] / ps);
  }

  /** Which legend-worthy features this map has. */
  features(): Feature[] {
    const have = new Set(this.map.entities.map((e) => e.type));
    return FEATURES.filter((f) => have.has(f));
  }

  /** Height/width of the drawn map. */
  get aspect(): number {
    return this.vh / this.vw;
  }

  get pixelSize(): number {
    return this.map.pixelSize || 5;
  }

  draw(canvas: HTMLCanvasElement, cssWidth: number, cssHeight: number, c: MapColors, o: Overlay) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    this.fit(cssWidth, cssHeight);
    const offX = this.offX;
    const offY = this.offY;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    ctx.save();
    const [ma, mb, me, mc, md, mf] = this.m;
    const k = this.scale;
    ctx.transform(k * ma, k * mc, k * mb, k * md, offX + k * me, offY + k * mf);

    const s = 1 / this.scale; // one CSS pixel in map pixels
    const fill = (pixels: number[], color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < pixels.length; i += 3) {
        // a hair wider so rows don't leave hairline gaps
        ctx.rect(pixels[i], pixels[i + 1], pixels[i + 2] + s * 0.2, 1 + s * 0.2);
      }
      ctx.fill();
    };

    for (const l of this.map.layers) if (l.type === "floor") fill(l.pixels, c.floor);
    for (const l of this.map.layers) {
      if (l.type !== "segment" || l.segmentId == null) continue;
      const id = String(l.segmentId);
      const sel = o.selected.includes(id);
      const idx = this.segOrder.indexOf(id);
      fill(l.pixels, sel ? c.selected : c.rooms[idx % c.rooms.length]);
    }
    for (const l of this.map.layers) if (l.type === "wall") fill(l.pixels, c.wall);

    const ps = this.pixelSize;
    const pts = (p: number[]) => {
      const out: [number, number][] = [];
      for (let i = 0; i + 1 < p.length; i += 2) out.push([p[i] / ps, p[i + 1] / ps]);
      return out;
    };
    const poly = (p: number[], stroke: string, fillC: string) => {
      const q = pts(p);
      if (q.length < 3) return;
      ctx.beginPath();
      q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = fillC;
      ctx.fill();
      ctx.lineWidth = 1.5 * s;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    };
    /** Polygon filled with diagonal stripes (spacing in screen px). */
    const hatch = (p: number[], color: string, spacing: number, angle: 1 | -1) => {
      const q = pts(p);
      if (q.length < 3) return;
      const xs = q.map((v) => v[0]);
      const ys = q.map((v) => v[1]);
      const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      ctx.save();
      ctx.beginPath();
      q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = withAlpha(color, 0.12);
      ctx.fill();
      ctx.clip();
      ctx.beginPath();
      const span = x1 - x0 + (y1 - y0);
      for (let t = -span; t <= span; t += spacing * s) {
        ctx.moveTo(x0 + t, angle > 0 ? y0 : y1);
        ctx.lineTo(x0 + t + (y1 - y0), angle > 0 ? y1 : y0);
      }
      ctx.lineWidth = 1.2 * s;
      ctx.strokeStyle = withAlpha(color, 0.55);
      ctx.stroke();
      ctx.restore();
    };
    const line = (p: number[], stroke: string, width: number, dash: number[] = []) => {
      const q = pts(p);
      if (q.length < 2) return;
      ctx.beginPath();
      q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.setLineDash(dash.map((d) => d * s));
      ctx.lineWidth = width * s;
      ctx.strokeStyle = stroke;
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.setLineDash([]);
    };

    let robot: { x: number; y: number; angle: number } | null = null;
    let charger: [number, number] | null = null;
    for (const e of this.map.entities) {
      switch (e.type) {
        case "path":
          if (!o.skipRobot) line(e.points, c.path, 1); // otherwise drawn with the robot, so it ends at the robot
          break;
        case "predicted_path":
          line(e.points, c.path, 1, [4, 4]);
          break;
        case "no_go_area":
          poly(e.points, c.noGo, withAlpha(c.noGo, 0.18));
          break;
        case "no_mop_area":
          poly(e.points, c.noMop, withAlpha(c.noMop, 0.18));
          break;
        case "active_zone":
          poly(e.points, c.primary, withAlpha(c.primary, 0.15));
          break;
        case "virtual_wall":
          line(e.points, c.noGo, 2.5);
          break;
        case "carpet":
          hatch(e.points, c.carpet, 5, 1);
          break;
        case "ramp":
          hatch(e.points, c.ramp, 7, -1);
          poly(e.points, c.ramp, "transparent");
          break;
        case "threshold":
          line(e.points, c.threshold, 3, [3, 2]);
          break;
        case "curtain":
          line(e.points, c.curtain, 2.5, [6, 3]);
          break;
        case "obstacle": {
          const [x, y] = pts(e.points)[0] ?? [];
          if (x != null) {
            ctx.beginPath();
            ctx.arc(x, y, 4 * s, 0, Math.PI * 2);
            ctx.fillStyle = c.warn;
            ctx.fill();
            ctx.lineWidth = 1.5 * s;
            ctx.strokeStyle = c.robot;
            ctx.stroke();
          }
          break;
        }
        case "charger_location":
          charger = pts(e.points)[0] ?? null;
          break;
        case "robot_position": {
          const p = pts(e.points)[0];
          if (p) robot = { x: p[0], y: p[1], angle: e.angle ?? 0 };
          break;
        }
      }
    }

    // user overlays: zones being set up
    for (const z of [...o.zones, ...(o.draftZone ? [o.draftZone] : [])]) {
      const [x1, y1, x2, y2] = z.map((v) => v / ps);
      ctx.fillStyle = withAlpha(c.primary, 0.18);
      ctx.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      ctx.setLineDash([5 * s, 4 * s]);
      ctx.lineWidth = 2 * s;
      ctx.strokeStyle = c.primary;
      ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      ctx.setLineDash([]);
    }

    if (charger) {
      const [x, y] = charger;
      ctx.beginPath();
      ctx.roundRect(x - 6 * s, y - 6 * s, 12 * s, 12 * s, 3 * s);
      ctx.fillStyle = c.labelBg;
      ctx.fill();
      ctx.lineWidth = 1.5 * s;
      ctx.strokeStyle = c.text;
      ctx.stroke();
      ctx.beginPath(); // lightning bolt
      ctx.moveTo(x + 1 * s, y - 4 * s);
      ctx.lineTo(x - 2.5 * s, y + 0.5 * s);
      ctx.lineTo(x + 0.5 * s, y + 0.5 * s);
      ctx.lineTo(x - 1 * s, y + 4 * s);
      ctx.strokeStyle = c.primary;
      ctx.stroke();
    }

    if (robot && !o.skipRobot) {
      const { x, y, angle } = robot as { x: number; y: number; angle: number };
      this.paintRobot(ctx, x, y, angle, s, c);
    }

    ctx.restore();

    // go-to pin in screen space so it always points down
    if (o.target) {
      const [x, y] = this.toScreen(o.target[0] / ps, o.target[1] / ps);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.arc(x, y - 14, 7, Math.PI * 0.8, Math.PI * 2.2);
      ctx.closePath();
      ctx.fillStyle = c.primary;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y - 14, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = c.robot;
      ctx.fill();
    }

    // room labels in screen space so they stay readable
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const l of this.map.layers) {
      if (l.type !== "segment" || l.segmentId == null || l.mid[0] == null) continue;
      const id = String(l.segmentId);
      const label = o.labels[id] ?? l.name ?? "";
      const [sx, sy] = this.toScreen(l.mid[0]! + 0.5, l.mid[1]! + 0.5);
      const order = o.selected.indexOf(id);
      if (o.iconRooms?.includes(id)) continue;
      if (label) {
        ctx.font = "500 12px Roboto, system-ui, sans-serif";
        const tw = ctx.measureText(label).width;
        ctx.fillStyle = c.labelBg;
        ctx.beginPath();
        ctx.roundRect(sx - tw / 2 - 6, sy - 10, tw + 12, 20, 10);
        ctx.fill();
        ctx.fillStyle = c.text;
        ctx.fillText(label, sx, sy + 0.5);
      }
      if (order >= 0) {
        const bx = sx + (label ? ctx.measureText(label).width / 2 + 12 : 0);
        ctx.beginPath();
        ctx.arc(bx, sy - 10, 10, 0, Math.PI * 2);
        ctx.fillStyle = c.primary;
        ctx.fill();
        ctx.fillStyle = c.robot;
        ctx.font = "700 11px Roboto, sans-serif";
        ctx.fillText(String(order + 1), bx, sy - 9.5);
      }
    }
  }

  /** Seasonal look for the robot: a Santa hat in December, a pumpkin in October. */
  decor: "santa" | "pumpkin" | null = null;

  /** The robot: flat like the dock marker, a white disc, dark laser sensor and a bumper arc in front. */
  private paintRobot(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, s: number, c: MapColors) {
    if (this.decor === "pumpkin") {
      this.paintPumpkin(ctx, x, y, angle, s, c);
      return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(((angle - 90) * Math.PI) / 180);
    ctx.beginPath();
    ctx.arc(0, 0, 8 * s, 0, Math.PI * 2);
    ctx.fillStyle = c.labelBg;
    ctx.fill();
    ctx.lineWidth = 1.5 * s;
    ctx.strokeStyle = c.text;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-1.2 * s, 0, 2.8 * s, 0, Math.PI * 2);
    ctx.fillStyle = c.text;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 5.6 * s, -0.9, 0.9);
    ctx.lineWidth = 1.8 * s;
    ctx.lineCap = "round";
    ctx.strokeStyle = c.primary;
    ctx.stroke();
    ctx.restore();
    if (this.decor === "santa") this.paintSantaHat(ctx, x, y, s);
  }

  /**
   * Undo the map's rotation and mirroring (the card's rotate and mirror settings) at the current
   * point, so what's drawn next is the right way up on screen. They only ever turn by quarter turns
   * and flip, so undoing them is the transpose.
   */
  private upright(ctx: CanvasRenderingContext2D) {
    const [ma, mb, , mc, md] = this.m;
    ctx.transform(ma, mb, mc, md, 0, 0);
  }

  /** A little Santa hat on top, always upright on screen, whichever way the robot or map is turned. */
  private paintSantaHat(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
    ctx.save();
    ctx.translate(x, y);
    this.upright(ctx);
    ctx.translate(0, -5 * s);
    ctx.rotate(0.18);
    // the red cap, flopping over to the right
    ctx.beginPath();
    ctx.moveTo(-7 * s, 0);
    ctx.bezierCurveTo(-6 * s, -8 * s, 0, -13 * s, 6 * s, -12 * s);
    ctx.bezierCurveTo(9 * s, -11.5 * s, 10 * s, -8 * s, 9.5 * s, -5.5 * s);
    ctx.bezierCurveTo(7 * s, -8.5 * s, 4.5 * s, -8 * s, 4 * s, -6 * s);
    ctx.lineTo(7 * s, 0);
    ctx.closePath();
    ctx.fillStyle = "#d32f2f";
    ctx.fill();
    ctx.lineWidth = 0.8 * s;
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.stroke();
    // white fur band and pompom
    ctx.beginPath();
    ctx.roundRect(-8.5 * s, -1.8 * s, 17 * s, 4 * s, 2 * s);
    ctx.fillStyle = "#fafafa";
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9.6 * s, -4.6 * s, 2.3 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /** The robot as a jack-o'-lantern: upright, with the bumper arc still showing which way it faces. */
  private paintPumpkin(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, s: number, c: MapColors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.save();
    this.upright(ctx);
    // ribbed body: overlapping lobes
    const lobes: [number, number, number][] = [
      [-4.2, 4.6, 8.2],
      [4.2, 4.6, 8.2],
      [0, 5.2, 8.6],
    ];
    ctx.lineWidth = 0.9 * s;
    ctx.strokeStyle = "#a84300";
    for (const [dx, rx, ry] of lobes) {
      ctx.beginPath();
      ctx.ellipse(dx * s, 0.6 * s, rx * s, ry * s * 0.9, 0, 0, Math.PI * 2);
      ctx.fillStyle = dx ? "#e66a00" : "#f57c00";
      ctx.fill();
      ctx.stroke();
    }
    // stem
    ctx.beginPath();
    ctx.moveTo(-1.2 * s, -6.4 * s);
    ctx.quadraticCurveTo(-0.6 * s, -10 * s, 2.4 * s, -10.6 * s);
    ctx.lineTo(2.6 * s, -9 * s);
    ctx.quadraticCurveTo(1 * s, -8.6 * s, 1.2 * s, -6.4 * s);
    ctx.closePath();
    ctx.fillStyle = "#558b2f";
    ctx.fill();
    // face
    ctx.fillStyle = "#3e1f00";
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sx * 1.4 * s, -0.6 * s);
      ctx.lineTo(sx * 4.4 * s, -0.6 * s);
      ctx.lineTo(sx * 2.9 * s, -3.4 * s);
      ctx.closePath();
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-4.6 * s, 2 * s);
    ctx.quadraticCurveTo(0, 6.4 * s, 4.6 * s, 2 * s);
    ctx.lineTo(2.4 * s, 3 * s);
    ctx.lineTo(1.2 * s, 2.2 * s);
    ctx.lineTo(0, 3.2 * s);
    ctx.lineTo(-1.2 * s, 2.2 * s);
    ctx.lineTo(-2.4 * s, 3 * s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // which way it's heading, on the map as it's turned
    ctx.rotate(((angle - 90) * Math.PI) / 180);
    ctx.beginPath();
    ctx.arc(0, 0, 10.5 * s, -0.7, 0.7);
    ctx.lineWidth = 1.8 * s;
    ctx.lineCap = "round";
    ctx.strokeStyle = c.primary;
    ctx.stroke();
    ctx.restore();
  }

  /** The robot's path up to (and including) point `upto`, in map pixels, for the robot layer. */
  trailPath(points: number[], upto: number, breaks?: Set<number>): Path2D {
    const ps = this.pixelSize;
    const path = new Path2D();
    const n = Math.min(points.length / 2, upto + 1);
    for (let i = 0; i < n; i++) {
      const x = points[2 * i] / ps;
      const y = points[2 * i + 1] / ps;
      if (i && !breaks?.has(i)) path.lineTo(x, y);
      else path.moveTo(x, y); // a new stretch: it moved here without recording
    }
    return path;
  }

  /**
   * Draw the robot's path and the robot on a separate canvas on top of the map. Cheap enough to run
   * every frame: `trail` is the path already behind the robot (built once per map update) and `tail`
   * the newest stretch, in map centimetres, ending where the robot is drawn.
   */
  drawRobotLayer(
    canvas: HTMLCanvasElement,
    cssWidth: number,
    cssHeight: number,
    c: MapColors,
    pose: Pose | null,
    trail: Path2D | null = null,
    tail: [number, number][] = [],
  ) {
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(cssWidth * dpr);
    const h = Math.round(cssHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    this.fit(cssWidth, cssHeight);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    const [ma, mb, me, mc, md, mf] = this.m;
    const k = this.scale;
    ctx.transform(k * ma, k * mc, k * mb, k * md, this.offX + k * me, this.offY + k * mf);
    const ps = this.pixelSize;
    const s = 1 / this.scale;
    ctx.lineWidth = s;
    ctx.strokeStyle = c.path;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (trail) ctx.stroke(trail);
    if (tail.length > 1) {
      ctx.beginPath();
      tail.forEach(([x, y], i) => (i ? ctx.lineTo(x / ps, y / ps) : ctx.moveTo(x / ps, y / ps)));
      ctx.stroke();
    }
    if (pose) this.paintRobot(ctx, pose.x / ps, pose.y / ps, pose.angle, s, c);
  }

  /** Screen position (CSS px) of a point in map centimetres. */
  cmToScreen(x: number, y: number): [number, number] {
    const ps = this.pixelSize;
    return this.toScreen(x / ps, y / ps);
  }

  /** Where each room's label goes, in screen space (CSS px inside the canvas). */
  labelSpots(): { id: string; x: number; y: number }[] {
    const out: { id: string; x: number; y: number }[] = [];
    for (const l of this.map.layers) {
      if (l.type !== "segment" || l.segmentId == null || l.mid[0] == null) continue;
      const [x, y] = this.toScreen(l.mid[0]! + 0.5, l.mid[1]! + 0.5);
      out.push({ id: String(l.segmentId), x, y });
    }
    return out;
  }

  /** Scale and centre the map in a box; called before drawing, and before laying out HTML on top. */
  fit(cssWidth: number, cssHeight: number) {
    this.scale = Math.min(cssWidth / this.vw, cssHeight / this.vh);
    this.offX = (cssWidth - this.vw * this.scale) / 2;
    this.offY = (cssHeight - this.vh * this.scale) / 2;
  }

  private offX = 0;
  private offY = 0;

  toScreen(px: number, py: number): [number, number] {
    const [a, b, e, c, d, f] = this.m;
    return [this.offX + (a * px + b * py + e) * this.scale, this.offY + (c * px + d * py + f) * this.scale];
  }

  /** Screen (CSS px inside the canvas) -> map pixel. */
  toPixel(sx: number, sy: number): [number, number] {
    const [a, b, e, c, d, f] = this.m;
    const u = (sx - this.offX) / this.scale - e;
    const v = (sy - this.offY) / this.scale - f;
    const det = a * d - b * c; // always ±1 here
    return [(d * u - b * v) / det, (-c * u + a * v) / det];
  }

  /** Screen -> centimetres, what Valetudo commands use. */
  toCm(sx: number, sy: number): [number, number] {
    const [px, py] = this.toPixel(sx, sy);
    return [Math.round(px * this.pixelSize), Math.round(py * this.pixelSize)];
  }

  // ---- room effects: glow while cleaning, sparkles when cleaned today, bubbles when mopped ----

  private _outlines = new Map<string, Path2D>();
  private _cells = new Map<string, number[]>();

  /** The border of a room as one path in map pixels, worked out once per map. */
  private outline(id: string): Path2D | null {
    const cached = this._outlines.get(id);
    if (cached) return cached;
    const layer = this.map.layers.find((l) => l.type === "segment" && String(l.segmentId) === id);
    if (!layer) return null;
    const p = layer.pixels;
    const filled = new Set<number>();
    const key = (x: number, y: number) => y * 100000 + x;
    for (let i = 0; i + 2 < p.length; i += 3) for (let x = p[i]; x < p[i] + p[i + 2]; x++) filled.add(key(x, p[i + 1]));
    const path = new Path2D();
    for (let i = 0; i + 2 < p.length; i += 3) {
      const [x0, y, n] = [p[i], p[i + 1], p[i + 2]];
      if (!filled.has(key(x0 - 1, y))) (path.moveTo(x0, y), path.lineTo(x0, y + 1));
      if (!filled.has(key(x0 + n, y))) (path.moveTo(x0 + n, y), path.lineTo(x0 + n, y + 1));
      // top and bottom edges, joined into runs
      for (const [dy, ey] of [[-1, y], [1, y + 1]] as const) {
        let start = -1;
        for (let x = x0; x <= x0 + n; x++) {
          const open = x < x0 + n && !filled.has(key(x, y + dy));
          if (open && start < 0) start = x;
          if (!open && start >= 0) {
            path.moveTo(start, ey);
            path.lineTo(x, ey);
            start = -1;
          }
        }
      }
    }
    this._outlines.set(id, path);
    return path;
  }

  /** Spots inside a room (map pixels), for sparkles and bubbles. */
  private cells(id: string): number[] {
    const cached = this._cells.get(id);
    if (cached) return cached;
    const layer = this.map.layers.find((l) => l.type === "segment" && String(l.segmentId) === id);
    const out: number[] = [];
    if (layer) {
      const p = layer.pixels;
      // every 3rd row, every 3rd pixel, away from the walls
      for (let i = 0; i + 2 < p.length; i += 3) {
        if (p[i + 1] % 3) continue;
        for (let x = p[i] + 2; x < p[i] + p[i + 2] - 2; x += 3) out.push(x, p[i + 1]);
      }
    }
    this._cells.set(id, out);
    return out;
  }

  /**
   * Very subtle room effects on their own canvas: a slow glowing pulse on the border of rooms being
   * cleaned, a few faint sparkles in rooms cleaned today, and drifting bubbles where it mopped.
   * `t` is in milliseconds; with `still` everything is drawn without motion.
   */
  drawEffects(
    canvas: HTMLCanvasElement,
    cssWidth: number,
    cssHeight: number,
    c: MapColors,
    fx: { glow: string[]; sparkle: string[]; bubble: string[] },
    t: number,
    still = false,
  ) {
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(cssWidth * dpr);
    const h = Math.round(cssHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    this.fit(cssWidth, cssHeight);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);
    const s = 1 / this.scale;

    // glow: soft wide line plus a thin one, breathing slowly
    if (fx.glow.length) {
      const pulse = still ? 0.6 : 0.5 + 0.5 * Math.sin((t / 2600) * Math.PI * 2);
      ctx.save();
      const [ma, mb, me, mc, md, mf] = this.m;
      const k = this.scale;
      ctx.transform(k * ma, k * mc, k * mb, k * md, this.offX + k * me, this.offY + k * mf);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const id of fx.glow) {
        const path = this.outline(id);
        if (!path) continue;
        ctx.strokeStyle = withAlpha(c.primary, 0.08 + 0.14 * pulse);
        ctx.lineWidth = 7 * s;
        ctx.stroke(path);
        ctx.strokeStyle = withAlpha(c.primary, 0.3 + 0.35 * pulse);
        ctx.lineWidth = 1.6 * s;
        ctx.stroke(path);
      }
      ctx.restore();
    }
    if (still) return;
    // white on dark maps; the theme colour on light ones, where white would vanish
    const ink = (a: number) => (!isLight(c.text) ? withAlpha(c.primary, a) : `rgba(255,255,255,${a.toFixed(3)})`);

    // a stable random number for each room, star and round
    const rnd = (a: string, b: number, c2: number) => {
      let x = 2166136261;
      for (const ch of `${a}:${b}:${c2}`) x = Math.imul(x ^ ch.charCodeAt(0), 16777619);
      return ((x >>> 0) % 10000) / 10000;
    };
    const spot = (id: string, i: number, round: number): [number, number] | null => {
      const cells = this.cells(id);
      if (!cells.length) return null;
      const j = Math.floor(rnd(id, i, round) * (cells.length / 2)) * 2;
      return this.toScreen(cells[j] + 0.5, cells[j + 1] + 0.5);
    };
    const count = (id: string, per: number, max: number) => {
      const area = this.map.layers.find((l) => String(l.segmentId) === id)?.area ?? 0; // cm²
      return Math.max(1, Math.min(max, Math.round(area / 10000 / per)));
    };

    // sparkles: tiny four-point stars that twinkle now and then
    for (const id of fx.sparkle) {
      const n = count(id, 3, 6);
      for (let i = 0; i < n; i++) {
        const period = 3600 + rnd(id, i, -1) * 2400;
        const phase = t / period + rnd(id, i, -2);
        const round = Math.floor(phase);
        const f = phase - round;
        const b = f < 0.3 ? Math.sin((f / 0.3) * Math.PI) : 0; // short twinkle, then a rest
        if (b <= 0.01) continue;
        const p = spot(id, i, round);
        if (!p) continue;
        const r = 5.2 * b;
        ctx.save();
        ctx.translate(p[0], p[1]);
        ctx.rotate(rnd(id, i, round + 7) * 0.8);
        ctx.fillStyle = ink(0.85 * b);
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
        ctx.restore();
      }
    }

    // bubbles: small rings drifting up and fading where it mopped
    for (const id of fx.bubble) {
      const n = count(id, 4, 5);
      for (let i = 0; i < n; i++) {
        const period = 5200 + rnd(id, i, -3) * 2600;
        const phase = t / period + rnd(id, i, -4);
        const round = Math.floor(phase);
        const f = phase - round;
        if (f > 0.7) continue; // resting between bubbles
        const g = f / 0.7;
        const p = spot(id, i + 50, round);
        if (!p) continue;
        const a = Math.sin(g * Math.PI) * 0.55;
        const r = 2.2 + 1.8 * rnd(id, i, round + 3);
        const x = p[0] + Math.sin(g * Math.PI * 2) * 1.5;
        const y = p[1] - g * 12;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = ink(a * 0.25);
        ctx.fill();
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = ink(a);
        ctx.stroke();
      }
    }
  }

  segmentAt(sx: number, sy: number): string | null {
    const [px, py] = this.toPixel(sx, sy);
    const y = Math.floor(py);
    const x = Math.floor(px);
    // allow a couple of pixels of slack so taps near a wall still hit the room
    for (const dy of [0, -1, 1, -2, 2]) {
      const row = this.rows.get(y + dy);
      if (!row) continue;
      for (const dx of [0, -1, 1, -2, 2]) {
        const hit = row.find((r) => x + dx >= r.x0 && x + dx <= r.x1);
        if (hit) return hit.seg;
      }
    }
    return null;
  }
}

/** Is a colour light (for picking what shows up on it)? Unknown formats count as dark. */
export function isLight(color: string): boolean {
  let r = 0, g = 0, b = 0;
  const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  const rgb = color.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1];
    [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  } else if (rgb) {
    [r, g, b] = [rgb[1], rgb[2], rgb[3]].map(Number);
  } else return false;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150;
}

export function withAlpha(color: string, alpha: number): string {
  const c = color.trim();
  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) hex = hex.split("").map((h) => h + h).join("");
    const n = parseInt(hex.slice(0, 6), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const [r, g, b] = m[1].split(",").map((v) => v.trim());
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return c;
}
