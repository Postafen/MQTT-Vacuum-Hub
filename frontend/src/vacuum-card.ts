import { findAnchor, pathAnchor, plausibleRoute } from "./path-match";
import { LitElement, html, css, nothing, type PropertyValues, type TemplateResult } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { type Pose, MapView, withAlpha, type Feature, type MapColors } from "./map";
import { dockLabel, formatMinutes, presetLabel, statusLabel } from "./labels";
import type { Hass, RobotInfo, RobotMap, RobotSummary, SubscribeEvent, VacuumCardConfig } from "./types";

type Mode = "rooms" | "zone" | "goto";

const OP = "OperationModeControlCapability";
const FAN = "FanSpeedControlCapability";
const WATER = "WaterUsageControlCapability";
// shorter preset names where space is tight (the suction choices next to Start)
const SHORT_PRESET: Record<string, string> = { medium: "Med", turbo: "Turbo", max_plus: "Max+" };
const TOP_UP_FROM = 95; // % on the dock from which charging is a top-up, not charging after a run
const MAP_ASPECT = 1.2; // map height / width, the same on every card unless map_shape is "fit"
const QUICK_MODES = ["vacuum", "mop", "vacuum_and_mop"];
const RUNNING = ["cleaning", "moving", "returning"];

export class MqttVacuumCard extends LitElement {
  static properties = {
    _docking: { state: true },
    hass: { attribute: false },
    _config: { state: true },
    _info: { state: true },
    _state: { state: true },
    _map: { state: true },
    _error: { state: true },
    _mode: { state: true },
    _selected: { state: true },
    _zones: { state: true },
    _draft: { state: true },
    _target: { state: true },
    _op: { state: true },
    _fan: { state: true },
    _water: { state: true },
    _iterations: { state: true },
    _thenMop: { state: true },
    _optionsOpen: { state: true },
    _moreOpen: { state: true },
    _viewMode: { state: true },
    _knob: { state: true },
    _speed: { state: true },
    _layout: { state: true },
  };

  hass?: Hass;
  private _config?: VacuumCardConfig;
  private _info?: RobotInfo;
  private _state?: RobotSummary;
  private _map?: RobotMap | null;
  private _error?: string;
  private _mode: Mode = "rooms";
  private _selected: string[] = [];
  private _zones: [number, number, number, number][] = [];
  private _draft: [number, number, number, number] | null = null;
  private _target: [number, number] | null = null;
  private _op?: string;
  private _fan?: string;
  private _water?: string;
  private _iterations = 1;
  private _thenMop = false;
  private _optionsOpen = false;
  private _moreOpen = false;
  private _viewMode: "map" | "cam" = "map";
  private _knob: [number, number] = [0, 0]; // joystick, -1..1 each way
  private _speed = 0.7;
  private _docking = false;
  private _barH = 0; // start bar height, so the joystick panel matches it
  private _stickTimer?: number;
  private _stickId: number | null = null;
  private _layout = "";
  private _zoneDrag: {
    i: number;
    kind: "move" | "resize";
    id: number;
    start: [number, number];
    orig: [number, number, number, number];
    fixed: [number, number];
  } | null = null;

  private _unsub?: Promise<() => void>;
  private _subscribedTo?: string;
  private _view?: MapView;
  private _resize?: ResizeObserver;
  private _pointer: { id: number; x: number; y: number; moved: boolean } | null = null;

  static getConfigElement() {
    return document.createElement("mqtt-vacuum-card-editor");
  }

  static getStubConfig() {
    return { type: "custom:mqtt-vacuum-card", seasonal_decor: true };
  }

  private _cameBack = false; // it left the dock since the card opened and hasn't been full since
  private _toppedUp = false; // full since it came back: resting, even while it tops itself up

  /** Whether the dock is charging the robot after a run, or only keeping it topped up. */
  private _trackCharge(s: RobotSummary) {
    if (s.status !== "docked") {
      this._cameBack = true;
      this._toppedUp = false;
      return;
    }
    if ((s.battery ?? 0) >= 100 || s.battery_status === "charged") {
      this._toppedUp = true;
      this._cameBack = false;
    } else if ((s.battery ?? 100) < TOP_UP_FROM) {
      // really low on the dock: it charges all the way up again, so show that until it's full
      this._toppedUp = false;
      this._cameBack = true;
    }
  }

  /** The robot's seasonal look, unless turned off: a Santa hat in December, a pumpkin in October. */
  private _decor(): "santa" | "pumpkin" | null {
    if (this._config?.seasonal_decor === false) return null;
    const month = new Date().getMonth();
    return month === 11 ? "santa" : month === 9 ? "pumpkin" : null;
  }

  setConfig(config: VacuumCardConfig) {
    this._config = { ...config };
    if (this._subscribedTo && config.robot && config.robot !== this._subscribedTo) this._unsubscribe();
  }

  getCardSize() {
    return 9;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback() {
    super.connectedCallback();
    this._subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    if (this._fxRaf) cancelAnimationFrame(this._fxRaf);
    this._fxRaf = 0;
    this._stickEnd();
    this._unsubscribe();
    this._resize?.disconnect();
    this._resize = undefined;
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("_state") && this._state) this._trackCharge(this._state);
    // Build the map view before rendering, so the HTML on top of the map (status badges,
    // room icons) is placed for the same map the canvas draws in this update.
    if (changed.has("_map") || changed.has("_config")) {
      this._view = this._map
        ? new MapView(this._map, {
            rotate: (Number(this._config?.rotate) || 0) as 0 | 90 | 180 | 270,
            mirrorX: !!this._config?.mirror_x,
            mirrorY: !!this._config?.mirror_y,
          })
        : undefined;
      if (this._view) this._view.decor = this._decor();
      const [w, h] = (this._layout || "").split("x").map(Number);
      if (this._view && w && h) this._view.fit(w, h);
    }
    if (changed.has("_map")) {
      this._mapVersion++;
      if (changed.has("_config") || !this._samples.length) this._snap(this._robotTarget());
      else this._glideTo(this._robotTarget());
    }
  }

  // ---- robot gliding between map updates -------------------------------------------------
  // Valetudo sends a new position every few seconds. The card keeps the last few positions with the
  // time each arrived, and shows the robot a little in the past: a bit more than the longest recent
  // gap between updates. So there is always a next position to move towards, the robot moves at the
  // speed it really had between two updates, following the path points in between, and only stops
  // when the real robot stopped. The path is drawn up to where the robot is shown.

  private _pose: Pose | null = null; // what's drawn now
  // positions as they arrived, with the way there and where the path ended then
  private _samples: { t: number; pose: Pose; route: [number, number][]; onPath: boolean; anchor: number[] }[] = [];
  private _cut = -1; // where the line behind the robot was last cut // positions as they arrived, with the way there
  private _pathLen = 0; // length of the path at the last update
  private _mapVersion = 0; // counts map updates, so the line behind is redrawn when the path changes
  private _cutKey = ""; // what the line behind was last drawn for
  private _gaps: number[] = []; // recent time between updates, ms
  private _arrived = 0; // when the newest update arrived
  private _delay = 0; // how far in the past the robot is shown, ms (eased towards its goal)
  private _trail: Path2D | null = null; // path already behind the robot
  private _trailEnd: [number, number] | null = null; // last point of _trail, where the tail starts
  private _tail: [number, number][] = []; // newest stretch of path, up to the robot
  private _raf = 0;
  private _lastFrame = 0;

  private _robotTarget(): Pose | null {
    const e = this._map?.entities.find((x) => x.type === "robot_position");
    if (!e || e.points.length < 2) return null;
    return { x: e.points[0], y: e.points[1], angle: e.angle ?? 0 };
  }

  private _pathKey = -1;
  private _pathCache: number[] = [];
  private _pathBreaks = new Set<number>(); // indexes where a new stretch of path starts

  private _pathPoints(): number[] {
    // some robots (Dreame, Mova) start a new path for each stretch, like the edge lap and then the
    // lanes: join them in order, or only the first stretch would show. Where one stretch ends and
    // the next starts, it moved without recording: no line is drawn there.
    const key = this._mapVersion;
    if (this._pathKey !== key || !this._map) {
      this._pathKey = key;
      const pts: number[] = [];
      this._pathBreaks = new Set();
      for (const e of this._map?.entities ?? []) {
        if (e.type !== "path" || !e.points.length) continue;
        if (pts.length) this._pathBreaks.add(pts.length / 2);
        pts.push(...e.points);
      }
      this._pathCache = pts;
    }
    return this._pathCache;
  }

  private _noGlide(): boolean {
    return this._config?.animations === false || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /** Show the robot where it is now, with its whole path, and forget the history. */
  private _snap(target: Pose | null) {
    const path = this._pathPoints();
    this._pose = target;
    this._arrived = performance.now();
    this._pathLen = path.length;
    this._samples = target ? [{ t: this._arrived, pose: target, route: [], onPath: false, anchor: pathAnchor(path) }] : [];
    this._cutKey = "";
    this._cut = -1;
    this._setTrail(path, path.length / 2 - 1, `snap:${this._mapVersion}`);
    this._tail = [];
  }

  /** The path drawn behind the robot: everything up to point `upto` of the current path. */
  private _setTrail(path: number[], upto: number, key: string) {
    if (key === this._cutKey && this._trail) return;
    this._cutKey = key;
    // not found: keep the last cut rather than jump to showing the whole path (that's the part
    // ahead of the robot too) and back
    if (upto < 0) upto = this._cut >= 0 && this._cut < path.length / 2 ? this._cut : path.length / 2 - 1;
    this._cut = upto;
    this._trail = this._view && upto >= 1 ? this._view.trailPath(path, upto, this._pathBreaks) : null;
    this._trailEnd = upto >= 0 ? [path[2 * upto], path[2 * upto + 1]] : null;
  }

  private _glideTo(target: Pose | null) {
    const now = performance.now();
    const path = this._pathPoints();
    const last = this._samples[this._samples.length - 1];
    const shrunk = path.length < this._pathLen * 0.5; // a new run started, the path was cleared
    this._pathLen = path.length;
    if (
      !target ||
      !last ||
      !this._view ||
      this._noGlide() ||
      shrunk ||
      Math.hypot(target.x - last.pose.x, target.y - last.pose.y) > 300 || // relocalised or carried: jump
      now - this._arrived > 30000 // first update in a long while
    ) {
      this._snap(target);
      return;
    }
    if (target.x === last.pose.x && target.y === last.pose.y && target.angle === last.pose.angle) {
      this._cutKey = ""; // same spot, but the path may have changed: redraw it
      return;
    }
    // the way it drove since the last position: the path it added since then. None added (on its way
    // home, say, which isn't recorded): straight there.
    const k = findAnchor(path, last.anchor);
    const route: [number, number][] = [];
    if (k >= 0) {
      for (let j = k + 1; j < path.length / 2; j++) {
        if (this._pathBreaks.has(j)) route.length = 0; // moved without recording: start from there
        route.push([path[2 * j], path[2 * j + 1]]);
      }
    }
    let onPath = route.length > 0;
    route.push([target.x, target.y]);
    if (!plausibleRoute(last.pose.x, last.pose.y, route)) {
      route.splice(0, route.length - 1);
      onPath = false;
    }
    this._gaps = [...this._gaps.slice(-5), now - this._arrived];
    this._arrived = now;
    // Even out the timing: updates arrive a little unevenly, which would make the robot rush and
    // crawl. Space them by the usual gap instead, staying close to when they really arrived.
    const avg = this._gaps.reduce((x, y) => x + y, 0) / this._gaps.length;
    const t = Math.max(now - avg * 0.5, Math.min(now + avg * 0.5, last.t + avg));
    this._samples = [...this._samples.slice(-8), { t, pose: target, route, onPath, anchor: pathAnchor(path) }];
    this._cutKey = "";
    if (!this._raf) {
      this._lastFrame = 0;
      this._raf = requestAnimationFrame(this._frame);
    }
  }

  private _frame = () => {
    this._raf = 0;
    const now = performance.now();
    const goal = Math.max(1500, Math.min(10000, Math.max(...this._gaps, 0) * 2));
    // change the delay gently: never so fast that the robot stalls or runs backwards
    const dt = this._lastFrame ? Math.min(100, now - this._lastFrame) : 16;
    this._lastFrame = now;
    this._delay = this._delay ? this._delay + Math.max(-0.3 * dt, Math.min(0.3 * dt, goal - this._delay)) : goal;
    const rt = now - this._delay;
    const ss = this._samples;
    const i = ss.findIndex((x) => x.t > rt);
    const path = this._pathPoints();
    let pose: Pose;
    let heading: number | null = null;
    if (i <= 0) {
      // caught up with the newest position (i = -1), or still before the first one (i = 0)
      const s0 = i === 0 ? ss[0] : ss[ss.length - 1];
      pose = { ...s0.pose };
      const upto = i === 0 ? findAnchor(path, s0.anchor) : path.length / 2 - 1;
      this._setTrail(path, upto, `${this._mapVersion}:${i}:${s0.t}`);
      this._tail = [];
    } else {
      const a = ss[i - 1];
      const b = ss[i];
      // the route between the two positions, as it was when b arrived
      const pts: [number, number][] = [[a.pose.x, a.pose.y], ...b.route];
      const cum = [0];
      for (let j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      const d = cum[cum.length - 1] * Math.max(0, Math.min(1, (rt - a.t) / (b.t - a.t)));
      let j = 1;
      while (j < pts.length - 1 && cum[j] < d) j++;
      const p0 = pts[j - 1];
      const p1 = pts[j];
      const f = Math.max(0, Math.min(1, (d - cum[j - 1]) / (cum[j] - cum[j - 1] || 1)));
      const x = p0[0] + (p1[0] - p0[0]) * f;
      const y = p0[1] + (p1[1] - p0[1]) * f;
      if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 2) heading = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI + 90;
      pose = { x, y, angle: b.pose.angle };
      // the line behind: the current path up to where it ended when a arrived
      this._setTrail(path, findAnchor(path, a.anchor), `${this._mapVersion}:${i}:${a.t}`);
      // the bit of line from there up to the robot, only where it really drove along its path
      this._tail = b.onPath ? [...pts.slice(0, j), [x, y]] : [];
    }
    // face the way it's moving, turning smoothly; when standing, the reported heading
    const prev = this._pose ?? pose;
    const want = heading ?? pose.angle;
    const da = ((want - prev.angle + 540) % 360) - 180; // the short way round
    pose.angle = prev.angle + da * 0.2;
    this._pose = pose;
    this._paintRobot(this._tail);
    const moving = i > 0 || Math.abs(da) > 0.5 || i === 0;
    if (moving) this._raf = requestAnimationFrame(this._frame);
  };

  // ---- room effects -----------------------------------------------------------------------

  private _fxRaf = 0;
  private _fxLast = 0;
  private _fxKey = "";

  /** Which rooms glow (being or about to be cleaned), sparkle (cleaned today) and bubble (mopped today). */
  private _effects(): { glow: string[]; sparkle: string[]; bubble: string[] } {
    const none = { glow: [], sparkle: [], bubble: [] };
    const s = this._state;
    if (!s || !this._map || this._config?.animations === false) return none;
    // only while it cleans (or has paused cleaning): not on the way home, when the job is done
    const busy = ["cleaning", "paused"].includes(s.status ?? "");
    let glow: string[] = [];
    if (busy) {
      glow = this._map.layers.filter((l) => l.type === "segment" && l.active && l.segmentId != null).map((l) => String(l.segmentId));
      if (!glow.length && s.status === "cleaning" && this._view) {
        // cleaning the whole home: glow the room it's in
        const pose = this._pose ?? this._robotTarget();
        if (pose) {
          const [x, y] = this._view.cmToScreen(pose.x, pose.y);
          const here = this._view.segmentAt(x, y);
          if (here) glow = [here];
        }
      }
    }
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const cleaned = s.cleaned_date === today ? s.cleaned_today ?? {} : {};
    const rooms = new Set(Object.keys(s.segments ?? {}));
    const sparkle = Object.keys(cleaned).filter((id) => rooms.has(id) && !glow.includes(id));
    const bubble = sparkle.filter((id) => cleaned[id] === "mop");
    return { glow, sparkle, bubble };
  }

  private _startEffects() {
    const fx = this._effects();
    const key = JSON.stringify(fx) + this._layout;
    const any = fx.glow.length || fx.sparkle.length;
    if (!any) {
      if (this._fxRaf) cancelAnimationFrame(this._fxRaf);
      this._fxRaf = 0;
      if (this._fxKey) this._paintEffects(fx, 0); // clear once
      this._fxKey = "";
      return;
    }
    this._fxKey = key;
    if (!this._fxRaf) this._fxRaf = requestAnimationFrame(this._fxFrame);
  }

  private _fxFrame = (now: number) => {
    this._fxRaf = 0;
    const fx = this._effects();
    if (!fx.glow.length && !fx.sparkle.length) return this._startEffects();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (now - this._fxLast >= 33 || still) {
      // about 30 frames a second is plenty for something this slow
      this._fxLast = now;
      this._paintEffects(fx, now, still);
    }
    if (!still) this._fxRaf = requestAnimationFrame(this._fxFrame);
  };

  private _paintEffects(fx: { glow: string[]; sparkle: string[]; bubble: string[] }, t: number, still = false) {
    const canvas = this.renderRoot.querySelector<HTMLCanvasElement>("canvas.fx-layer");
    const wrap = this.renderRoot.querySelector<HTMLElement>(".map-wrap");
    if (!canvas || !wrap || !this._view) return;
    if (!wrap.clientWidth || !wrap.clientHeight) return;
    this._view.drawEffects(canvas, wrap.clientWidth, wrap.clientHeight, this._colors(), fx, t, still);
  }

  /** Draw the robot layer and move the robot's status badge along with it. */
  private _paintRobot(tail: [number, number][] = this._tail) {
    this._tail = tail;
    const canvas = this.renderRoot.querySelector<HTMLCanvasElement>("canvas.robot-layer");
    const wrap = this.renderRoot.querySelector<HTMLElement>(".map-wrap");
    if (!canvas || !wrap || !this._view) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (!w || !h) return;
    const pose = this._pose ?? this._robotTarget();
    const line = this._trailEnd && tail.length ? [this._trailEnd, ...tail] : tail;
    this._view.drawRobotLayer(canvas, w, h, this._colors(), pose, this._trail, line);
    // the badge is placed for the newest position; shift it to where the robot is drawn
    const badge = this.renderRoot.querySelector<HTMLElement>(".badge.on-robot");
    const target = this._robotTarget();
    if (badge && pose && target) {
      const [px, py] = this._view.cmToScreen(pose.x, pose.y);
      const [tx, ty] = this._view.cmToScreen(target.x, target.y);
      badge.style.translate = `${(px - tx).toFixed(1)}px ${(py - ty).toFixed(1)}px`;
    }
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("hass")) this._subscribe();
    this._drawMap();
    this._startEffects();
    if (changed.has("_moreOpen")) {
      const dlg = this.renderRoot.querySelector<HTMLDialogElement>("dialog.more");
      if (dlg && this._moreOpen && !dlg.open) {
        dlg.classList.remove("closing");
        dlg.showModal();
      }
      if (dlg && !this._moreOpen && dlg.open) this._animateClose(dlg);
    }
    const bar = this.renderRoot.querySelector<HTMLElement>(".startbar");
    if (bar && !this._optionsOpen) {
      // the joystick panel takes the place of the start bar and the legend
      const legend = this.renderRoot.querySelector<HTMLElement>(".legend");
      this._barH = bar.offsetHeight + (legend ? legend.offsetHeight + 8 : 0); // 12px gap minus the legend's -4px margin
    }
    const wrap = this.renderRoot.querySelector(".map-wrap");
    if (wrap && !this._resize) {
      this._resize = new ResizeObserver(() => this._drawMap());
      this._resize.observe(wrap);
    }
  }

  // ------------------------------------------------------------ data

  private async _subscribe() {
    if (!this.hass || !this._config || this._unsub || !this.isConnected) return;
    let entryId = this._config.robot;
    if (!entryId) {
      try {
        const robots = await this.hass.callWS<RobotInfo[]>({ type: "mqtt_vacuum_hub/robots" });
        entryId = robots[0]?.entry_id;
      } catch (e) {
        this._error = "The MQTT Vacuum Hub integration isn't set up yet.";
        return;
      }
      if (!entryId) {
        this._error = "No robots set up yet. Add one under Settings › Devices & services.";
        return;
      }
    }
    if (this._unsub) return;
    this._subscribedTo = entryId;
    this._unsub = this.hass.connection.subscribeMessage<SubscribeEvent>((ev) => this._onEvent(ev), {
      type: "mqtt_vacuum_hub/subscribe",
      entry_id: entryId,
    });
    this._unsub.catch((err) => {
      this._error = err?.message ?? "Robot not found";
      this._unsub = undefined;
    });
  }

  private _unsubscribe() {
    this._unsub?.then((u) => u()).catch(() => undefined);
    this._unsub = undefined;
    this._subscribedTo = undefined;
  }

  private _onEvent(ev: SubscribeEvent) {
    if (ev.removed) {
      this._error = "This robot was removed.";
      return;
    }
    this._error = undefined;
    if (ev.info) this._info = ev.info;
    if (ev.map !== undefined) this._map = ev.map;
    if (ev.state) {
      const first = !this._state;
      this._state = ev.state;
      if (first) {
        const p = ev.state.presets;
        const op = p[OP]?.value ?? undefined;
        this._thenMop = op === "vacuum_then_mop";
        this._op = op === "vacuum_then_mop" ? "vacuum_and_mop" : op;
        // "off" isn't offered for a run: start from the lowest real suction instead
        const fanNow = p[FAN]?.value ?? undefined;
        this._fan = fanNow === "off" ? p[FAN]?.options.find((o) => o !== "off") : fanNow;
        this._water = p[WATER]?.value ?? undefined;
      }
    }
  }

  private async _send(command: string, params: Record<string, unknown> = {}) {
    if (!this.hass || !this._info) return;
    try {
      await this.hass.callWS({
        type: "mqtt_vacuum_hub/command",
        entry_id: this._info.entry_id,
        command,
        params,
      });
    } catch (err: any) {
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: `Robot: ${err?.message ?? err}` },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  // ------------------------------------------------------------ helpers

  private _has(cap: string) {
    return this._state?.capabilities.includes(cap) ?? false;
  }

  private _roomName(id: string) {
    return this._info?.area_names[id] ?? this._state?.segments[id] ?? `Room ${id}`;
  }

  private get _running() {
    return RUNNING.includes(this._state?.status ?? "");
  }

  private _cleanParams() {
    const p: Record<string, unknown> = { iterations: this._iterations };
    if (this._op) p.operation_mode = this._op === "vacuum_and_mop" && this._thenMop ? "vacuum_then_mop" : this._op;
    if (this._fan) p.fan_speed = this._fan;
    if (this._water && this._op !== "vacuum") p.water_usage = this._water;
    return p;
  }

  private async _start() {
    const st = this._state?.status;
    if (this._running && st !== "returning") return this._send("operation", { operation: "PAUSE" });
    if (st === "paused") return this._send("operation", { operation: "START" });
    if (this._mode === "goto") {
      if (!this._target) return;
      await this._send("go_to", { x: this._target[0], y: this._target[1] });
      this._target = null;
      return;
    }
    if (this._mode === "zone") {
      if (!this._zones.length) return;
      await this._send("clean_zones", { zones: this._zones, ...this._cleanParams() });
      this._zones = [];
      return;
    }
    if (this._selected.length) {
      await this._send("clean_segments", {
        segment_ids: this._selected,
        custom_order: true,
        ...this._cleanParams(),
      });
      this._selected = [];
      return;
    }
    // whole home: set presets, then start
    const p = this._cleanParams();
    if (p.operation_mode) await this._send("set_preset", { capability: OP, value: p.operation_mode });
    if (p.fan_speed) await this._send("set_preset", { capability: FAN, value: p.fan_speed });
    if (p.water_usage) await this._send("set_preset", { capability: WATER, value: p.water_usage });
    await this._send("operation", { operation: "START" });
  }

  // ------------------------------------------------------------ map

  private _colors(): MapColors {
    const cs = getComputedStyle(this);
    const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
    const text = v("--primary-text-color", "#212121");
    const primary = v("--primary-color", "#03a9f4");
    return {
      floor: withAlpha(text, 0.07),
      wall: withAlpha(text, 0.55),
      rooms: [
        "rgba(100, 140, 230, 0.38)",
        "rgba(110, 190, 120, 0.38)",
        "rgba(230, 120, 165, 0.38)",
        "rgba(230, 180, 70, 0.38)",
      ],
      selected: withAlpha(primary, 0.55),
      text,
      labelBg: v("--card-background-color", "#fff"),
      primary,
      path: withAlpha(text, 0.6),
      noGo: v("--error-color", "#db4437"),
      noMop: v("--info-color", "#039be5"),
      warn: v("--warning-color", "#ffa600"),
      robot: v("--card-background-color", "#fff"),
      carpet: text,
      ramp: v("--accent-color", "#ff9800"),
      threshold: withAlpha(text, 0.75),
      curtain: v("--purple-color", "#926bc7"),
    };
  }

  private _drawMap() {
    const canvas = this.renderRoot.querySelector<HTMLCanvasElement>("canvas.map");
    const wrap = this.renderRoot.querySelector<HTMLElement>(".map-wrap");
    if (!canvas || !wrap || !this._view) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (!w || !h) return;
    const labels: Record<string, string> = {};
    for (const id of Object.keys(this._state?.segments ?? {})) labels[id] = this._roomName(id);
    this._view.draw(canvas, w, h, this._colors(), {
      selected: this._mode === "rooms" ? this._selected : [],
      labels,
      zones: [],
      draftZone: this._draft,
      target: this._mode === "goto" ? this._target : null,
      iconRooms: this._iconRooms(),
      skipRobot: true,
    });
    this._paintRobot();
    // zone handles are HTML on top of the canvas; re-render them when the map size changes
    const layout = `${w}x${h}`;
    if (layout !== this._layout) this._layout = layout;
  }

  private _animateClose(dlg: HTMLDialogElement) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dlg.close();
      return;
    }
    dlg.classList.add("closing");
    const done = () => {
      dlg.classList.remove("closing");
      if (!this._moreOpen) dlg.close();
    };
    dlg.addEventListener("animationend", done, { once: true });
    setTimeout(() => dlg.open && dlg.classList.contains("closing") && done(), 400); // safety net
  }

  // ------------------------------------------------------------ zone editing

  /** A zone (cm) as a screen rectangle inside the map. */
  private _zoneRect(z: [number, number, number, number]) {
    const v = this._view!;
    const ps = v.pixelSize;
    const [x1, y1] = v.toScreen(z[0] / ps, z[1] / ps);
    const [x2, y2] = v.toScreen(z[2] / ps, z[3] / ps);
    return { left: Math.min(x1, x2), top: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1) };
  }

  private _wrapPos(ev: PointerEvent): [number, number] {
    const r = this.renderRoot.querySelector(".map-wrap")!.getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  }

  private _zoneDown(ev: PointerEvent, i: number, kind: "move" | "resize", corner?: "tl" | "tr" | "bl" | "br") {
    if (!this._view) return;
    ev.stopPropagation();
    ev.preventDefault();
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    const z = this._zones[i];
    const r = this._zoneRect(z);
    const opposite: Record<string, [number, number]> = {
      tl: [r.left + r.width, r.top + r.height],
      tr: [r.left, r.top + r.height],
      bl: [r.left + r.width, r.top],
      br: [r.left, r.top],
    };
    const [sx, sy] = this._wrapPos(ev);
    this._zoneDrag = {
      i,
      kind,
      id: ev.pointerId,
      start: this._view.toCm(sx, sy),
      orig: [...z] as [number, number, number, number],
      fixed: corner ? this._view.toCm(...opposite[corner]) : [0, 0],
    };
  }

  private _zoneMove(ev: PointerEvent) {
    const d = this._zoneDrag;
    if (!d || ev.pointerId !== d.id || !this._view) return;
    const [cx, cy] = this._view.toCm(...this._wrapPos(ev));
    let z: [number, number, number, number];
    if (d.kind === "move") {
      const dx = cx - d.start[0];
      const dy = cy - d.start[1];
      z = [d.orig[0] + dx, d.orig[1] + dy, d.orig[2] + dx, d.orig[3] + dy];
    } else {
      z = [d.fixed[0], d.fixed[1], cx, cy];
      if (Math.abs(z[2] - z[0]) < 25 || Math.abs(z[3] - z[1]) < 25) return; // keep a usable minimum size
    }
    this._zones = this._zones.map((old, j) => (j === d.i ? z : old));
  }

  private _zoneUp(ev: PointerEvent) {
    if (this._zoneDrag && ev.pointerId === this._zoneDrag.id) this._zoneDrag = null;
  }

  private _addZone() {
    if (!this._view || this._zones.length >= 5) return;
    const wrap = this.renderRoot.querySelector<HTMLElement>(".map-wrap");
    if (!wrap) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    const half = Math.min(w, h) * 0.15;
    // offset each new zone a little so they don't land exactly on top of each other
    const shift = this._zones.length * 18;
    const [x1, y1] = this._view.toCm(w / 2 - half + shift, h / 2 - half + shift);
    const [x2, y2] = this._view.toCm(w / 2 + half + shift, h / 2 + half + shift);
    this._zones = [...this._zones, [x1, y1, x2, y2]];
  }

  private _renderZones() {
    if (this._mode !== "zone" || !this._view || !this._layout) return nothing;
    return this._zones.map((z, i) => {
      const r = this._zoneRect(z);
      const corner = (c: "tl" | "tr" | "bl" | "br") =>
        html`<div class="handle ${c}" @pointerdown=${(e: PointerEvent) => this._zoneDown(e, i, "resize", c)}></div>`;
      return html`<div
        class="zone-box"
        style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"
        @pointerdown=${(e: PointerEvent) => this._zoneDown(e, i, "move")}
        @pointermove=${(e: PointerEvent) => this._zoneMove(e)}
        @pointerup=${(e: PointerEvent) => this._zoneUp(e)}
        @pointercancel=${(e: PointerEvent) => this._zoneUp(e)}
      >
        <span class="zone-label">${i + 1}</span>
        ${corner("tl")}${corner("tr")}${corner("bl")}${corner("br")}
        <button
          class="zone-del ${r.top < 44 ? "below" : ""}"
          aria-label="Delete zone ${i + 1}"
          @pointerdown=${(e: PointerEvent) => e.stopPropagation()}
          @click=${() => (this._zones = this._zones.filter((_, j) => j !== i))}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`;
    });
  }

  private _pos(ev: PointerEvent): [number, number] {
    const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  }

  private _onDown = (ev: PointerEvent) => {
    if (!this._view) return;
    const [x, y] = this._pos(ev);
    this._pointer = { id: ev.pointerId, x, y, moved: false };
    // Drawing by dragging is for mouse and pen; on touch screens a drag scrolls
    // the page, and zones are added with the "Add zone" button instead.
    if (this._mode === "zone" && ev.pointerType !== "touch") {
      (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
      const [cx, cy] = this._view.toCm(x, y);
      this._draft = [cx, cy, cx, cy];
    }
  };

  private _onMove = (ev: PointerEvent) => {
    if (!this._pointer || ev.pointerId !== this._pointer.id || !this._view) return;
    const [x, y] = this._pos(ev);
    if (Math.hypot(x - this._pointer.x, y - this._pointer.y) > 6) this._pointer.moved = true;
    if (this._mode === "zone" && this._draft) {
      const [cx, cy] = this._view.toCm(x, y);
      this._draft = [this._draft[0], this._draft[1], cx, cy];
    }
  };

  private _onUp = (ev: PointerEvent) => {
    if (!this._pointer || ev.pointerId !== this._pointer.id || !this._view) return;
    const [x, y] = this._pos(ev);
    const moved = this._pointer.moved;
    this._pointer = null;
    if (this._mode === "zone") {
      const d = this._draft;
      this._draft = null;
      if (d && moved && Math.abs(d[2] - d[0]) > 20 && Math.abs(d[3] - d[1]) > 20 && this._zones.length < 5) {
        this._zones = [...this._zones, d];
      }
      return;
    }
    if (moved) return;
    if (this._mode === "goto") {
      this._target = this._view.toCm(x, y);
      return;
    }
    const seg = this._view.segmentAt(x, y);
    if (!seg) return;
    this._selected = this._selected.includes(seg)
      ? this._selected.filter((s) => s !== seg)
      : [...this._selected, seg];
  };

  // ------------------------------------------------------------ render

  protected render() {
    if (this._error) return html`<ha-card><div class="msg">${this._error}</div></ha-card>`;
    if (!this._state || !this._info) return html`<ha-card><div class="msg">Connecting to robot…</div></ha-card>`;
    return html`<ha-card>${this._renderMain()}</ha-card>
      <dialog
        class="more"
        aria-label="${this._info.name}: dock, consumables and settings"
        @close=${() => (this._moreOpen = false)}
        @cancel=${(e: Event) => {
          e.preventDefault(); // Esc: animate out instead of vanishing
          this._moreOpen = false;
        }}
        @click=${(e: Event) => {
          if (e.target === e.currentTarget) this._moreOpen = false; // tap on the backdrop
        }}
      >
        <div class="dialog-body">${this._moreOpen ? this._renderMore() : nothing}</div>
      </dialog>`;
  }

  private _renderHeader(): TemplateResult {
    const s = this._state!;
    const running = this._running;
    const dock = dockLabel(s.dock_status);
    let line = statusLabel(s.status);
    if (s.status === "error" && s.error) line = s.error;
    else if (running && s.current.area != null)
      line += ` · ${(s.current.area / 10000).toFixed(1)} m² · ${formatMinutes(Math.round((s.current.time ?? 0) / 60))}`;
    else if (dock) line += ` · ${dock.toLowerCase()}`;
    return html`
      <div class="header">
        <div class="icon"><ha-icon icon="mdi:robot-vacuum"></ha-icon></div>
        <div class="title">
          <div class="name">${this._config?.title ?? this._info!.name}</div>
          <div class="sub">${s.online ? line : "Offline"}</div>
        </div>
        <div class="right">
          <div class="right-top">
          ${this._consChip()}
          ${s.battery != null
            ? html`<div class="battery"><ha-icon icon=${batteryIcon(s.battery, s.battery_status)}></ha-icon>${s.battery}%</div>`
            : nothing}
          </div>
        </div>
      </div>
    `;
  }

  private _renderMain(): TemplateResult {
    const s = this._state!;
    const modes: [Mode, string, string][] = [["rooms", "Rooms", "MapSegmentationCapability"]];
    if (this._has("ZoneCleaningCapability")) modes.push(["zone", "Zone", "ZoneCleaningCapability"]);
    if (this._has("GoToLocationCapability")) modes.push(["goto", "Go to", "GoToLocationCapability"]);
    // the same shape on every card (so cards side by side line up), unless set to fit the map
    const aspect =
      this._config?.map_shape === "fit"
        ? this._view
          ? Math.min(1.25, Math.max(0.5, this._view.aspect))
          : 0.7
        : MAP_ASPECT;

    const cam = this._camera();
    const canDrive = !!this._info!.manual_control;
    // the camera/drive view is there if there's a working camera, or if the robot can be driven by hand
    const offerCam = cam.ok || canDrive;
    const camView = this._viewMode === "cam" && offerCam;
    const tabs =
      modes.length > 1
        ? html`<div class="seg grow">
            ${modes.map(
              ([m, label]) => html`<button class=${this._mode === m ? "on" : ""} @click=${() => this._setMode(m)}>${label}</button>`
            )}
          </div>`
        : html`<div class="grow"></div>`;
    return html`
      ${this._renderHeader()}
      <div class="tabs-row">
        ${camView
          ? html`<div class="grow drive-title"><b>Manual control</b><span>${this._driveStatus()}</span></div>`
          : tabs}
        ${offerCam
          ? html`<div class="seg">
              <button class=${camView ? "" : "on"} aria-label="Show map" aria-pressed=${camView ? "false" : "true"} @click=${() => (this._viewMode = "map")}>
                <ha-icon icon="mdi:map-outline"></ha-icon>
              </button>
              <button
                class=${camView ? "on" : ""}
                aria-label=${cam.ok ? "Show camera" : "Drive by hand"}
                title=${cam.ok ? "Camera and joystick" : "Drive by hand"}
                aria-pressed=${camView ? "true" : "false"}
                @click=${() => (this._viewMode = "cam")}
              >
                <ha-icon icon=${cam.ok ? "mdi:video-outline" : "mdi:gamepad-variant-outline"}></ha-icon>
              </button>
            </div>`
          : nothing}
      </div>
      <div class="map-wrap" style="aspect-ratio: 1 / ${aspect}">
        ${camView
          ? cam.ok
            ? this._renderCamera(cam.stateObj)
            : this._renderNoVideo(cam.missing)
          : this._map
          ? html`<canvas
              class="map ${this._mode}"
              role="img"
              aria-label="Map of ${this._info!.name}. Tap rooms to select them."
              @pointerdown=${this._onDown}
              @pointermove=${this._onMove}
              @pointerup=${this._onUp}
              @pointercancel=${() => ((this._pointer = null), (this._draft = null))}
            ></canvas>
            <canvas class="fx-layer" aria-hidden="true"></canvas>
            <canvas class="robot-layer" aria-hidden="true"></canvas>`
          : html`<div class="msg">Waiting for the map…</div>`}
        ${camView ? nothing : this._renderRoomIcons()} ${camView ? nothing : this._renderBadges()}
        ${camView ? nothing : this._renderZones()}
        ${!camView && this._mode === "zone" && this._map && this._zones.length < 5
          ? html`<button class="map-btn" @click=${() => this._addZone()}>
              <ha-icon icon="mdi:plus"></ha-icon>Add zone
            </button>`
          : nothing}
      </div>
      ${cam.missing && !canDrive
        ? html`<div class="cam-note">Camera ${this._config!.camera_entity} is unavailable, showing the map.</div>`
        : nothing}
      ${camView ? nothing : this._renderLegend()}
      ${camView && this._info!.manual_control ? this._renderJoystick() : this._renderStartBar()} ${this._renderTiles()}
    `;
  }

  /** What the robot is doing, as a small animated badge. */
  private _robotBadge(): string | null {
    const s = this._state!;
    switch (s.status) {
      case "cleaning": {
        const op = s.presets[OP]?.value ?? "vacuum";
        if (op === "mop") return "mop";
        if (op === "vacuum_and_mop" || op === "vacuum_then_mop") return "both";
        return "vacuum";
      }
      case "returning":
        return "returning";
      case "paused":
        return "paused";
      case "error":
        return "error";
      case "manual_control":
        return "manual";
      case "moving":
        return "moving";
      case "docked": {
        // Charging after it comes back, until it's full once; then it rests until it leaves the
        // dock, also while it tops itself up (many robots let the battery drop to about 95% on
        // the dock, then charge again). Low on the dock is always charging. Some robots (Dreame,
        // Mova) report the battery status as "none" most of the time, so the level decides.
        const level = s.battery ?? 100;
        if (level >= 100 || s.battery_status === "charged") return "sleeping";
        if (level < TOP_UP_FROM) return "charging";
        return this._cameBack && !this._toppedUp ? "charging" : "sleeping";
      }
    }
    return null;
  }

  private _dockBadge(): string | null {
    switch (this._state!.dock_status) {
      case "emptying":
        return "emptying";
      case "cleaning":
        return "washing";
      case "drying":
        return "drying";
      case "error":
        return "dock-error";
    }
    return null;
  }

  private _renderBadges() {
    if (this._config?.animations === false || !this._view || !this._layout || !this._state) return nothing;
    const ICON: Record<string, string> = {
      charging: "mdi:lightning-bolt",
      vacuum: "mdi:fan",
      mop: "mdi:water",
      returning: "mdi:home-import-outline",
      paused: "mdi:pause",
      error: "mdi:alert",
      manual: "mdi:gamepad-variant-outline",
      moving: "mdi:navigation-variant",
      emptying: "mdi:arrow-collapse-down",
      washing: "mdi:water",
      drying: "mdi:heat-wave",
      "dock-error": "mdi:alert",
    };
    const LABEL: Record<string, string> = {
      charging: "Charging",
      sleeping: "Resting",
      vacuum: "Vacuuming",
      mop: "Mopping",
      both: "Vacuuming and mopping",
      returning: "Going home",
      paused: "Paused",
      error: "Error",
      manual: "Manual control",
      moving: "Moving",
      emptying: "Emptying dustbin",
      washing: "Washing mops",
      drying: "Drying mops",
      "dock-error": "Dock error",
    };
    const badge = (kind: string, pos: [number, number], side: "left" | "right") => {
      const inner =
        kind === "sleeping"
          ? html`<span class="z z1">z</span><span class="z z2">z</span><span class="z z3">Z</span>`
          : kind === "both"
            ? html`<ha-icon class="i-vacuum" icon="mdi:fan"></ha-icon><ha-icon class="i-drop" icon="mdi:water"></ha-icon>`
            : kind === "washing"
              ? html`<ha-icon icon="mdi:water"></ha-icon><span class="bubble b1"></span><span class="bubble b2"></span>`
              : html`<ha-icon icon=${ICON[kind]}></ha-icon>`;
      // up and to the side of the robot/dock, but always inside the map
      const [W, H] = this._layout.split("x").map(Number);
      let left = side === "left" ? pos[0] - 24 : pos[0] - 2;
      let top = pos[1] - 29;
      left = Math.max(4, Math.min(W - 30, left));
      if (top < 4) top = pos[1] + 8;
      top = Math.min(H - 30, top);
      return html`<div
        class="badge ${kind} ${side === "left" ? "on-robot" : ""}"
        style="left:${left}px;top:${top}px"
        role="img"
        aria-label=${LABEL[kind]}
        title=${LABEL[kind]}
      >
        ${inner}
      </div>`;
    };
    const robot = this._view.entityScreen("robot_position");
    const dock = this._view.entityScreen("charger_location");
    const rk = this._robotBadge();
    const dk = this._dockBadge();
    return html`${robot && rk ? badge(rk, robot, "left") : nothing}${dock && dk ? badge(dk, dock, "right") : nothing}`;
  }

  /** Rooms shown with their Home Assistant area icon instead of their name. */
  private _iconRooms(): string[] {
    if (!this._config?.room_icons) return [];
    const icons = this._info?.area_icons ?? {};
    return Object.keys(this._state?.segments ?? {}).filter((id) => icons[id]);
  }

  private _renderRoomIcons() {
    const ids = this._iconRooms();
    if (!ids.length || !this._view || !this._layout) return nothing;
    const icons = this._info!.area_icons!;
    const selected = this._mode === "rooms" ? this._selected : [];
    return this._view
      .labelSpots()
      .filter((p) => ids.includes(p.id))
      .map((p) => {
        const order = selected.indexOf(p.id);
        return html`<div class="room-icon" style="left:${p.x}px;top:${p.y}px" role="img" aria-label=${this._roomName(p.id)} title=${this._roomName(p.id)}>
          <ha-icon icon=${icons[p.id]}></ha-icon>
          ${order >= 0 ? html`<span class="room-order">${order + 1}</span>` : nothing}
        </div>`;
      });
  }

  private _renderLegend() {
    const feats = this._view?.features() ?? [];
    const LABEL: Record<Feature, string> = {
      no_go_area: "No-go zone",
      no_mop_area: "No-mop zone",
      virtual_wall: "Virtual wall",
      carpet: "Carpet",
      ramp: "Ramp",
      threshold: "Threshold",
      curtain: "Curtain",
      obstacle: "Obstacle",
    };
    return html`<div class="legend">
      ${feats.map((f) => html`<span><i class="sw ${f}"></i>${LABEL[f]}</span>`)}
    </div>`;
  }

  private _camera(): { ok: boolean; missing: boolean; stateObj?: any } {
    const id = this._config?.camera_entity;
    if (!id || !this.hass) return { ok: false, missing: false };
    const st = this.hass.states[id];
    if (!st || st.state === "unavailable") return { ok: false, missing: true };
    return { ok: true, missing: false, stateObj: st };
  }

  private _renderNoVideo(unavailable: boolean) {
    return html`<div class="cam no-video">
      <ha-icon icon="mdi:video-off-outline"></ha-icon>
      <span>${unavailable ? "Camera unavailable" : "No camera"}</span>
      <small>${unavailable ? "You can still drive with the joystick" : "Add one in the card settings, or just drive"}</small>
    </div>`;
  }

  private _renderCamera(stateObj: any) {
    if (customElements.get("ha-camera-stream"))
      return html`<ha-camera-stream class="cam" .hass=${this.hass} .stateObj=${stateObj} muted allow-exoplayer></ha-camera-stream>`;
    const pic = stateObj.attributes?.entity_picture;
    return pic
      ? html`<img class="cam" alt="Camera ${stateObj.attributes?.friendly_name ?? ""}" src=${`${pic}&t=${Math.floor(Date.now() / 5000)}`} />`
      : html`<div class="msg">No picture from the camera</div>`;
  }

  private _animUntil: Record<string, number> = {};
  private _lastLabel: Record<string, string> = {};

  /** A button label that animates only when its text changes, not when the button is first shown. */
  private _label(slot: string, text: string) {
    const prev = this._lastLabel[slot];
    if (prev !== undefined && prev !== text) this._animUntil[slot] = Date.now() + 400;
    this._lastLabel[slot] = text;
    const anim = Date.now() < (this._animUntil[slot] ?? 0);
    return keyed(text, html`<span class="start-label ${anim ? "anim" : ""}">${text}</span>`);
  }

  private async _dockFromDrive() {
    this._stickEnd();
    this._docking = true;
    try {
      await this._manual("dock");
    } finally {
      this._docking = false;
    }
  }

  private get _driving() {
    return this._state?.status === "manual_control";
  }

  private _driveStatus() {
    if (!this._info?.manual_control) return "Not supported by this robot";
    if (!this._driving) return this._state?.status === "docked" ? "Docked" : statusLabel(this._state?.status ?? null);
    const [x, y] = this._knob;
    if (Math.hypot(x, y) < 0.15) return "Ready";
    if (Math.abs(y) >= Math.abs(x)) return y < 0 ? "Moving forward" : "Moving back";
    return x > 0 ? "Turning right" : "Turning left";
  }

  private async _manual(action: "enable" | "disable" | "move" | "dock", velocity = 0, angle = 0) {
    if (!this.hass || !this._info) return;
    try {
      await this.hass.callWS({ type: "mqtt_vacuum_hub/manual", entry_id: this._info.entry_id, action, velocity, angle });
    } catch (err: any) {
      if (action !== "move")
        this.dispatchEvent(
          new CustomEvent("hass-notification", {
            detail: { message: `Robot: ${err?.message ?? err}` },
            bubbles: true,
            composed: true,
          })
        );
    }
  }

  private _sendStick() {
    const [x, y] = this._knob;
    // up on the stick = forward; sideways turns (Valetudo's own app uses ±120°)
    this._manual("move", Math.round(-y * this._speed * 100) / 100, Math.round(x * 120));
  }

  private _stickPos(ev: PointerEvent) {
    const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    let x = (ev.clientX - r.left - r.width / 2) / (r.width / 2 - 20);
    let y = (ev.clientY - r.top - r.height / 2) / (r.height / 2 - 20);
    const len = Math.hypot(x, y);
    if (len > 1) [x, y] = [x / len, y / len];
    this._knob = [x, y];
  }

  private _stickStart = (ev: PointerEvent) => {
    if (!this._driving) return;
    ev.preventDefault();
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    this._stickId = ev.pointerId;
    this._stickPos(ev);
    this._sendStick();
    clearInterval(this._stickTimer);
    // keep sending while held: the robot stops by itself when commands stop
    this._stickTimer = window.setInterval(() => this._sendStick(), 100);
  };

  private _stickMove = (ev: PointerEvent) => {
    if (ev.pointerId === this._stickId) this._stickPos(ev);
  };

  private _stickEnd = () => {
    if (this._stickTimer === undefined && this._stickId === null) return;
    clearInterval(this._stickTimer);
    this._stickTimer = undefined;
    this._stickId = null;
    this._knob = [0, 0];
    if (this._driving) this._manual("move", 0, 0);
  };

  private _stickKey = (ev: KeyboardEvent) => {
    if (!this._driving) return;
    const dir: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const d = dir[ev.key];
    if (!d) return;
    ev.preventDefault();
    if (ev.type === "keydown") {
      this._knob = d;
      if (this._stickTimer === undefined) {
        this._sendStick();
        this._stickTimer = window.setInterval(() => this._sendStick(), 100);
      }
    } else {
      this._stickEnd();
    }
  };

  private _renderJoystick() {
    const h = this._barH || 150;
    const size = h - 24;
    const knob = Math.round(size * 0.34);
    const travel = size / 2 - knob / 2 - 4;
    const [x, y] = this._knob;
    const driving = this._driving;
    return html`<div class="joy-panel" style="height:${h}px">
      <div
        class="joy ${driving ? "" : "off"}"
        style="width:${size}px;height:${size}px"
        tabindex="0"
        role="application"
        aria-label="Joystick. Drag, or use the arrow keys, to drive the robot."
        @pointerdown=${this._stickStart}
        @pointermove=${this._stickMove}
        @pointerup=${this._stickEnd}
        @pointercancel=${this._stickEnd}
        @keydown=${this._stickKey}
        @keyup=${this._stickKey}
        @blur=${this._stickEnd}
      >
        <ha-icon class="arr up" icon="mdi:chevron-up"></ha-icon>
        <ha-icon class="arr down" icon="mdi:chevron-down"></ha-icon>
        <ha-icon class="arr left" icon="mdi:chevron-left"></ha-icon>
        <ha-icon class="arr right" icon="mdi:chevron-right"></ha-icon>
        <div
          class="knob ${this._stickId !== null ? "held" : ""}"
          style="width:${knob}px;height:${knob}px;transform:translate(${x * travel}px, ${y * travel}px)"
        ></div>
      </div>
      <div class="joy-side">
        <div class="joy-hint">${driving ? "Drag to drive. Stops when you let go." : "Tap Drive to take control."}</div>
        <div class="seg inner small ${driving ? "" : "dim"}">
          ${(
            [
              ["Slow", 0.4],
              ["Normal", 0.7],
              ["Fast", 1],
            ] as [string, number][]
          ).map(
            ([l, v]) => html`<button class=${this._speed === v ? "on" : ""} @click=${() => (this._speed = v)}>${l}</button>`
          )}
        </div>
        <button
          class="start"
          ?disabled=${this._docking}
          @click=${async () => {
            if (driving) await this._dockFromDrive();
            else await this._manual("enable");
          }}
        >
          ${this._label("joy", this._docking ? "Docking…" : driving ? "Back to dock" : "Drive")}
        </button>
      </div>
    </div>`;
  }

  private _setMode(m: Mode) {
    this._mode = m;
    this._draft = null;
  }

  private _summary(): [string, string] {
    if (this._mode === "zone")
      return this._zones.length
        ? [
            `${this._zones.length} zone${this._zones.length > 1 ? "s" : ""}`,
            "drag a zone to move it, its corners to resize",
          ]
        : ["No zone yet", "tap Add zone, or drag on the map with a mouse"];
    if (this._mode === "goto")
      return this._target ? ["Go to point", "tap to move the pin"] : ["Go to point", "tap the map to place a pin"];
    if (this._selected.length)
      return [
        `${this._selected.length} room${this._selected.length > 1 ? "s" : ""}`,
        this._selected.map((id) => this._roomName(id)).join(" → "),
      ];
    return ["Whole home", "or tap rooms on the map"];
  }

  private _renderStartBar(): TemplateResult {
    const s = this._state!;
    const op = s.presets[OP];
    const quick = op ? QUICK_MODES.filter((m) => op.options.includes(m)) : [];
    const [title, sub] = this._summary();
    let label = "Start";
    if (this._running) label = "Pause";
    else if (s.status === "paused") label = "Resume";
    else if (this._mode === "goto") label = "Go";
    const showStop = this._running || s.status === "paused";
    const canStart =
      label !== "Start" && label !== "Go"
        ? true
        : this._mode === "zone"
          ? this._zones.length > 0
          : this._mode === "goto"
            ? !!this._target
            : true;

    const fan = s.presets[FAN];
    const water = s.presets[WATER];
    // no modes to pick (the robot mops whenever its mop is on): suction goes in their place
    // "off" is left out: a run with the suction off makes no sense. Only four fit next to Start.
    const fanQuick = (fan?.options ?? []).filter((o) => o !== "off");
    const fanUpFront = quick.length <= 1 && fanQuick.length > 1 && fanQuick.length <= 4;
    const mop = s.attachments?.mop;
    const optSummary = [
      fan && this._fan && !fanUpFront ? `${presetLabel(this._fan)} suction` : null,
      water && this._water && this._op !== "vacuum" && mop !== false ? `${presetLabel(this._water)} water` : null,
      `${this._iterations}×`,
    ]
      .filter(Boolean)
      .join(" · ");

    return html`
      <div class="startbar">
        <div class="summary"><b>${title}</b><span>${sub}</span>
          ${this._selected.length && this._mode === "rooms"
            ? html`<button class="text-btn" @click=${() => (this._selected = [])}>Clear</button>`
            : nothing}
          ${!quick.length && mop !== undefined && mop !== null
            ? html`<span class="mop-chip ${mop ? "on" : ""}" title=${mop ? "It mops as it vacuums" : "It only vacuums"}>
                <ha-icon icon=${mop ? "mdi:water" : "mdi:water-off-outline"}></ha-icon>${mop ? "Mop attached" : "No mop"}
              </span>`
            : nothing}
        </div>
        <div class="row">
          ${quick.length > 1
            ? html`<div class="seg inner">
                ${quick.map(
                  (m) => html`<button class=${this._op === m ? "on" : ""} @click=${() => (this._op = m)}>${presetLabel(m)}</button>`
                )}
              </div>`
            : fanUpFront
              ? html`<div class="seg inner" aria-label="Suction">
                  ${fanQuick.map(
                    (o) => html`<button class=${this._fan === o ? "on" : ""} title=${presetLabel(o)} @click=${() => (this._fan = o)}>
                      ${SHORT_PRESET[o] ?? presetLabel(o)}
                    </button>`
                  )}
                </div>`
              : html`<div class="spacer"></div>`}
          <button class="start ${showStop ? "with-stop" : ""}" ?disabled=${!canStart} @click=${this._start}>
            ${this._label("start", label)}
          </button>
          <div class="stop-wrap ${showStop ? "show" : ""}" ?inert=${!showStop}>
            <button
              class="stop"
              aria-label=${this._state?.status === "returning" ? "Stop" : "Stop and go home"}
              title=${this._state?.status === "returning" ? "Stop" : "Stop and go home"}
              @click=${() =>
                // ends the job and sends it home; on the way home already, it stops where it is
                this._send("operation", { operation: this._state?.status === "returning" ? "STOP" : "HOME" })}
            >
              <ha-icon icon="mdi:stop"></ha-icon>
            </button>
          </div>
        </div>
        <button class="options-toggle" aria-expanded=${this._optionsOpen ? "true" : "false"} @click=${() => (this._optionsOpen = !this._optionsOpen)}>
          <span>${optSummary}</span><b>${this._optionsOpen ? "Hide" : "Options"}</b>
        </button>
        <div class="options-wrap ${this._optionsOpen ? "open" : ""}" ?inert=${!this._optionsOpen}>
          <div class="options">
              ${fan && !fanUpFront ? this._optRow("Suction", fan.options, this._fan, (v) => (this._fan = v)) : nothing}
              ${water && this._op !== "vacuum"
                ? this._optRow("Water", water.options, this._water, (v) => (this._water = v))
                : nothing}
              ${this._optRow("Passes", ["1", "2", "3"], String(this._iterations), (v) => (this._iterations = Number(v)), (v) => `${v}×`)}
              ${op?.options.includes("vacuum_then_mop") && this._op === "vacuum_and_mop"
                ? this._optRow(
                    "Order",
                    ["together", "then"],
                    this._thenMop ? "then" : "together",
                    (v) => (this._thenMop = v === "then"),
                    (v) => (v === "then" ? "Vacuum first, then mop" : "Together")
                  )
                : nothing}
            </div>
        </div>
      </div>
    `;
  }

  private _optRow(
    label: string,
    options: string[],
    value: string | undefined,
    set: (v: string) => void,
    fmt: (v: string) => string = presetLabel
  ) {
    return html`<div class="opt">
      <span>${label}</span>
      <div class="seg inner small">
        ${options.map((o) => html`<button class=${value === o ? "on" : ""} @click=${() => set(o)}>${fmt(o)}</button>`)}
      </div>
    </div>`;
  }

  private _renderControls(): TemplateResult {
    const btn = (icon: string, label: string, fn: () => void, show = true) =>
      show
        ? html`<button class="ctl" @click=${fn}><ha-icon icon=${icon}></ha-icon><span>${label}</span></button>`
        : nothing;
    return html`<div class="controls">
      ${btn("mdi:stop", "Stop", () => this._send("operation", { operation: "STOP" }))}
      ${btn("mdi:home-import-outline", "Dock", () => this._send("operation", { operation: "HOME" }))}
      ${btn("mdi:map-marker-question-outline", "Locate", () => this._send("locate"), this._has("LocateCapability"))}
      ${btn("mdi:delete-empty-outline", "Empty bin", () => this._send("empty_dock"), this._has("AutoEmptyDockManualTriggerCapability"))}
    </div>`;
  }

  private _worstConsumable() {
    const parts = Object.values(this._state!.consumables)
      .map((c) => ({ ...c, pct: consumablePct(c) }))
      .filter((c) => c.pct != null)
      .sort((a, b) => a.pct! - b.pct!);
    const worst = parts[0];
    if (!worst || worst.pct! >= LOW_PCT) return null;
    return { name: worst.name, pct: worst.pct!, bad: worst.pct! <= 0 };
  }

  /** The dock tank that most needs attention: empty or full beats not inserted. */
  private _dockProblem() {
    const comps = this._state?.dock_components ?? {};
    let found: { name: string; pct: number; bad: boolean; text: string } | null = null;
    for (const [id, name] of DOCK_PARTS) {
      const [label, level] = DOCK_STATE[comps[id] ?? ""] ?? ["", "muted"];
      if (level === "bad") return { name, pct: 0, bad: true, text: `${name} ${label.toLowerCase()}` };
      if (level === "warn" && !found) found = { name, pct: 0, bad: false, text: `${name} not inserted` };
    }
    return found;
  }

  private _consChip() {
    const c = this._worstConsumable();
    const d = this._dockProblem();
    // the most urgent of the two: anything red first, then the dock (it stops cleaning), then low parts
    const w = d && (d.bad || !c?.bad) ? { ...d } : c ? { ...c, text: "" } : null;
    if (!w) return nothing;
    if (w.text) {
      return html`<button class="cons-chip ${w.bad ? "bad" : "warn"}" title=${w.text} aria-label=${w.text} @click=${() => (this._moreOpen = true)}>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${w.text}
      </button>`;
    }
    return html`<button
      class="cons-chip ${w.bad ? "bad" : "warn"}"
      title=${w.bad ? `${w.name} needs replacing` : `${w.name} ${w.pct}% left`}
      aria-label=${w.bad ? `${w.name} needs replacing` : `${w.name} ${w.pct}% left`}
      @click=${() => (this._moreOpen = true)}
    >
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon>${w.name}
    </button>`;
  }

  private _renderTiles() {
    const s = this._state!;
    const parts = Object.values(s.consumables)
      .map((c) => ({ ...c, pct: consumablePct(c) }))
      .filter((c) => c.pct != null)
      .sort((a, b) => a.pct! - b.pct!);
    const worst = parts[0];
    let consText = "All good";
    let consClass = "";
    if (worst && worst.pct! <= 0) {
      consText = `${worst.name}: replace`;
      consClass = "bad";
    } else if (worst && worst.pct! < LOW_PCT) {
      consText = `${worst.name} ${worst.pct}%`;
      consClass = "warn";
    }
    const hasDock = this._has("AutoEmptyDockManualTriggerCapability") || !!s.dock_status;
    const dockText = dockLabel(s.dock_status) ?? "Idle";
    return html`<div class="bottom-row">
      <button class="icon-btn" aria-label="Send to dock" title="Send to dock" ?disabled=${this._docking} @click=${() => (this._driving ? this._dockFromDrive() : this._send("operation", { operation: "HOME" }))}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${this._has("LocateCapability")
        ? html`<button class="icon-btn" aria-label="Locate robot" title="Locate robot" @click=${() => this._send("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`
        : nothing}
      <span class="spacer"></span>
      <button class="icon-btn" aria-label="Dock, consumables and settings" title="Dock, consumables and settings" @click=${() => (this._moreOpen = true)}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
    </div>`;
  }

  private _moreHint() {
    const s = this._state!;
    const parts = Object.values(s.consumables)
      .map((c) => ({ ...c, pct: consumablePct(c) }))
      .filter((c) => c.pct != null)
      .sort((a, b) => a.pct! - b.pct!);
    const worst = parts[0];
    if (worst && worst.pct! <= 0)
      return html`<span class="bad"><ha-icon icon="mdi:alert-circle"></ha-icon>${worst.name} needs replacing</span>`;
    if (worst && worst.pct! < LOW_PCT) return html`<span class="warn">${worst.name} ${worst.pct}%</span>`;
    return dockLabel(s.dock_status) ?? "";
  }

  private _renderDockParts() {
    const comps = this._state?.dock_components ?? {};
    const parts = DOCK_PARTS.filter(([id]) => comps[id]);
    if (!parts.length) return nothing;
    return html`<div class="dock-parts">
      ${parts.map(([id, name, icon]) => {
        const [label, level] = DOCK_STATE[comps[id]] ?? [comps[id], "muted"];
        return html`<div class="dock-part lvl-${level}">
          <span class="dock-part-icon"><ha-icon icon=${icon}></ha-icon></span>
          <span class="dock-part-text"><span>${name}</span><span class="dock-part-state">${label}</span></span>
          ${level === "bad" ? html`<ha-icon class="cons-alert" icon="mdi:alert-circle" aria-hidden="true"></ha-icon>` : nothing}
        </div>`;
      })}
    </div>`;
  }

  private _renderMore(): TemplateResult {
    const s = this._state!;
    const toggles: [string, string][] = [
      ["CarpetModeControlCapability", "Carpet boost"],
      ["ObstacleAvoidanceControlCapability", "Obstacle avoidance"],
      ["PetObstacleAvoidanceControlCapability", "Pet waste detection"],
      ["KeyLockCapability", "Child lock"],
    ];
    const cons = Object.entries(s.consumables);
    return html`
      <div class="header">
        <div class="title"><div class="name">${this._info!.name}</div><div class="sub">${statusLabel(s.status)}</div></div>
        <button class="close" aria-label="Close" @click=${() => (this._moreOpen = false)}><ha-icon icon="mdi:close"></ha-icon></button>
      </div>

      ${this._has("AutoEmptyDockManualTriggerCapability") || s.dock_status || Object.keys(s.dock_components ?? {}).length
        ? html`<h3 id="sec-dock">Dock</h3>
            <div class="rowline"><span>Status</span><span class="muted">${dockLabel(s.dock_status) ?? "Idle"}</span></div>
            ${this._renderDockParts()}
            ${this._has("AutoEmptyDockManualTriggerCapability")
              ? html`<div class="rowline"><span>Empty the dustbin now</span><button class="small-btn" @click=${() => this._send("empty_dock")}>Empty</button></div>`
              : nothing}`
        : nothing}

      ${cons.length
        ? html`<h3 id="sec-consumables">Consumables</h3>
            ${cons.map(([id, c]) => {
              const pct = consumablePct(c);
              const empty = (c.value ?? 1) <= 0 || pct === 0;
              const low = pct != null ? pct < LOW_PCT : (c.value ?? 0) < 600;
              const valueText =
                c.unit === "%" ? `${c.value ?? "–"}%` : pct != null ? `${pct}% · ${formatMinutes(c.value)}` : formatMinutes(c.value);
              return html`<div class="cons">
                <div class="cons-main">
                  <div class="cons-top">
                    <span>${c.name}</span>
                    ${empty
                      ? html`<ha-icon class="cons-alert" icon="mdi:alert-circle" title="Needs replacing" aria-label="Needs replacing"></ha-icon>`
                      : nothing}
                    <span class="cons-val ${empty ? "bad" : low ? "warn" : "muted"}">${valueText}</span>
                  </div>
                  ${pct != null ? html`<div class="bar"><div class=${low ? "low" : ""} style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>` : nothing}
                </div>
                <button class="small-btn" @click=${() => this._confirmReset(id, c.name)}>Reset</button>
              </div>`;
            })}`
        : nothing}

      <h3 id="sec-settings">Robot settings</h3>
      ${s.carpet_sensor_mode
        ? this._settingSeg("On carpets", s.carpet_sensor_mode.options, s.carpet_sensor_mode.value, (v) =>
            this._send("set_carpet_sensor_mode", { value: v })
          )
        : nothing}
      ${toggles
        .filter(([cap]) => cap in s.toggles)
        .map(
          ([cap, label]) => html`<div class="rowline">
            <span>${label}</span>
            <ha-switch .checked=${s.toggles[cap]} @change=${(e: Event) => this._send("set_toggle", { capability: cap, value: (e.target as HTMLInputElement).checked })}></ha-switch>
          </div>`
        )}
      ${s.volume != null
        ? html`<div class="rowline">
            <span>Volume</span>
            <input type="range" min="0" max="100" .value=${String(s.volume)} aria-label="Volume"
              @change=${(e: Event) => this._send("set_volume", { value: Number((e.target as HTMLInputElement).value) })} />
          </div>`
        : nothing}
      ${s.total.count != null
        ? html`<h3>Totals</h3>
            <div class="stats">
              <div><span>Area</span><b>${s.total.area != null ? Math.round(s.total.area / 10000) : "–"} m²</b></div>
              <div><span>Cleanups</span><b>${s.total.count}</b></div>
              <div><span>Run time</span><b>${s.total.time != null ? Math.round(s.total.time / 3600) : "–"} h</b></div>
            </div>`
        : nothing}
      ${!this._info!.has_rest
        ? html`<p class="note">Mop washing and drying, wash temperature and more need the robot's address. Add it in the integration's settings.</p>`
        : nothing}
    `;
  }

  private _settingSeg(label: string, options: string[], value: string | null, set: (v: string) => void) {
    return html`<div class="rowline">
      <span>${label}</span>
      <div class="seg inner small">
        ${options.map((o) => html`<button class=${value === o ? "on" : ""} @click=${() => set(o)}>${presetLabel(o)}</button>`)}
      </div>
    </div>`;
  }

  private _confirmReset(id: string, name: string) {
    if (confirm(`Reset ${name}? Do this after replacing or cleaning it.`)) this._send("reset_consumable", { consumable: id });
  }

  static styles = css`
    :host {
      --mvh-fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      --mvh-fill-2: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      --mvh-on-primary: var(--text-primary-color, #fff);
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .msg {
      padding: 24px 8px;
      text-align: center;
      color: var(--secondary-text-color);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      color: var(--primary-color);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .title {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-size: 17px;
      font-weight: 500;
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }
    .right-top {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .battery {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 14px;
      font-weight: 500;
      --mdc-icon-size: 20px;
    }
    .pill {
      font-size: 12px;
      font-weight: 500;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--mvh-fill-2);
    }
    .pill.ok {
      background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
      color: var(--success-color, #43a047);
    }
    .pill.run {
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      color: var(--primary-color);
    }
    .pill.err {
      background: color-mix(in srgb, var(--error-color) 18%, transparent);
      color: var(--error-color);
    }
    .seg {
      display: flex;
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: var(--mvh-fill);
    }
    .seg button {
      flex: 1;
      min-height: 36px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      padding: 0 8px;
      white-space: nowrap;
    }
    .seg button.on {
      background: var(--primary-color);
      color: var(--mvh-on-primary);
    }
    .seg.inner {
      background: var(--card-background-color, var(--ha-card-background));
    }
    .seg.small button {
      min-height: 32px;
      font-size: 12px;
    }
    .map-wrap {
      position: relative;
      width: 100%;
      border-radius: 12px;
      overflow: hidden;
      background: var(--mvh-fill);
    }
    canvas.fx-layer,
    canvas.robot-layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    canvas.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      /* let a vertical swipe scroll the dashboard; taps still select rooms */
      touch-action: pan-y;
    }
    canvas.map.rooms {
      cursor: pointer;
    }
    canvas.map.zone,
    canvas.map.goto {
      cursor: crosshair;
    }
    .zone-box {
      position: absolute;
      box-sizing: border-box;
      border: 2px dashed var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      cursor: move;
      touch-action: none;
    }
    .zone-label {
      position: absolute;
      left: 6px;
      top: 4px;
      font-size: 11px;
      font-weight: 700;
      color: var(--primary-color);
    }
    .handle {
      position: absolute;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--primary-color);
      box-sizing: border-box;
      touch-action: none;
    }
    .handle::after {
      /* bigger invisible area so it's easy to grab with a finger */
      content: "";
      position: absolute;
      inset: -14px;
    }
    .handle.tl {
      left: -8px;
      top: -8px;
      cursor: nwse-resize;
    }
    .handle.br {
      right: -8px;
      bottom: -8px;
      cursor: nwse-resize;
    }
    .handle.tr {
      right: -8px;
      top: -8px;
      cursor: nesw-resize;
    }
    .handle.bl {
      left: -8px;
      bottom: -8px;
      cursor: nesw-resize;
    }
    .zone-del {
      position: absolute;
      left: calc(50% - 14px);
      top: -40px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      background: var(--error-color, #db4437);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
    }
    .zone-del.below {
      top: auto;
      bottom: -40px;
    }
    .zone-del::after {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .options-wrap {
      display: grid;
      grid-template-rows: 0fr;
      margin-top: -10px;
      transition: grid-template-rows 0.25s ease, margin-top 0.25s ease;
    }
    .options-wrap.open {
      grid-template-rows: 1fr;
      margin-top: 0;
    }
    .options-wrap > .options {
      min-height: 0;
      overflow: hidden;
    }
    dialog.more {
      border: 0;
      padding: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      width: min(560px, calc(100vw - 32px));
      max-height: calc(100vh - 64px);
      border-radius: var(--ha-dialog-border-radius, 24px);
      background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
    }
    dialog.more[open] {
      animation: dialog-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    dialog.more.closing {
      animation: dialog-out 0.18s ease-in forwards;
    }
    dialog.more::backdrop {
      background: rgba(0, 0, 0, 0.45);
      animation: backdrop-in 0.25s ease-out;
    }
    dialog.more.closing::backdrop {
      animation: backdrop-out 0.18s ease-in forwards;
    }
    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: translateY(24px) scale(0.96);
      }
    }
    @keyframes dialog-out {
      to {
        opacity: 0;
        transform: translateY(24px) scale(0.96);
      }
    }
    @keyframes backdrop-in {
      from {
        opacity: 0;
      }
    }
    @keyframes backdrop-out {
      to {
        opacity: 0;
      }
    }
    @keyframes sheet-in {
      from {
        transform: translateY(100%);
      }
    }
    @keyframes sheet-out {
      to {
        transform: translateY(100%);
      }
    }
    .dialog-body {
      padding: 16px 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .close {
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .close:hover {
      background: var(--mvh-fill);
    }
    @media (max-width: 600px) {
      dialog.more {
        width: 100vw;
        max-width: 100vw;
        height: 100%;
        max-height: 100%;
        margin: 0;
        border-radius: 0;
      }
      /* on phones it slides up from the bottom, like Home Assistant's own pop-ups */
      dialog.more[open] {
        animation: sheet-in 0.3s cubic-bezier(0.2, 0, 0, 1);
      }
      dialog.more.closing {
        animation: sheet-out 0.22s ease-in forwards;
      }
      /* keep clear of the iPhone notch / Dynamic Island and the home bar */
      .dialog-body {
        padding-top: max(16px, env(safe-area-inset-top));
        padding-bottom: max(24px, env(safe-area-inset-bottom));
        padding-left: max(20px, env(safe-area-inset-left));
        padding-right: max(20px, env(safe-area-inset-right));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .options-wrap {
        transition: none;
      }
      dialog.more[open],
      dialog.more.closing,
      dialog.more::backdrop {
        animation: none;
      }
    }
    .room-icon {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--mvh-label-bg, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      --mdc-icon-size: 15px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    }
    .room-order {
      position: absolute;
      top: -7px;
      right: -10px;
      min-width: 16px;
      height: 16px;
      border-radius: 8px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .badge {
      position: absolute;
      width: 26px;
      height: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      color: var(--primary-color);
      --mdc-icon-size: 20px;
      /* no background: a thin outline in the card colour keeps it readable on any room */
      filter: drop-shadow(0 0 1px var(--card-background-color, #fff))
        drop-shadow(0 0 1px var(--card-background-color, #fff))
        drop-shadow(0 0 2px var(--card-background-color, #fff));
    }
    .badge.charging {
      color: var(--warning-color, #ffa600);
    }
    .badge.charging ha-icon {
      --mdc-icon-size: 16px;
      animation: zap 2.4s ease-in-out infinite;
    }
    .badge.sleeping {
      color: var(--primary-text-color);
    }
    .z {
      position: absolute;
      font-weight: 700;
      opacity: 0;
      animation: zzz 3s ease-in-out infinite;
    }
    .z1 {
      font-size: 10px;
      left: 15px;
      top: 12px;
    }
    .z2 {
      font-size: 11px;
      left: 9px;
      top: 6px;
      animation-delay: 1s;
    }
    .z3 {
      font-size: 16px;
      left: 3px;
      top: -1px;
      animation-delay: 2s;
    }
    .badge.vacuum ha-icon,
    .badge.both .i-vacuum {
      animation: spin 1.2s linear infinite;
    }
    .badge.both .i-vacuum {
      --mdc-icon-size: 18px;
      margin-right: -4px;
    }
    .badge.both .i-drop {
      --mdc-icon-size: 13px;
      color: var(--info-color, #039be5);
      animation: drip 1.4s ease-in infinite;
      align-self: flex-end;
    }
    .badge.mop ha-icon,
    .badge.washing ha-icon {
      color: var(--info-color, #039be5);
      animation: drip 1.4s ease-in infinite;
    }
    .badge.returning ha-icon {
      animation: bob 1.2s ease-in-out infinite;
    }
    .badge.paused {
      animation: fade 1.6s ease-in-out infinite;
    }
    .badge.error,
    .badge.dock-error {
      color: var(--error-color, #db4437);
      animation: shake 1.2s ease-in-out infinite;
    }
    .badge.emptying ha-icon {
      animation: drop-in 0.9s ease-in infinite;
    }
    .badge.drying ha-icon {
      color: var(--warning-color, #ffa600);
      animation: rise 1.6s ease-in-out infinite;
    }
    .badge.moving ha-icon,
    .badge.manual ha-icon {
      animation: bob 0.9s ease-in-out infinite;
    }
    .bubble {
      position: absolute;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      border: 1.5px solid var(--info-color, #039be5);
      box-sizing: border-box;
      opacity: 0;
      animation: bubble 1.8s ease-out infinite;
    }
    .b1 {
      left: 4px;
      bottom: 4px;
    }
    .b2 {
      right: 4px;
      bottom: 6px;
      animation-delay: 0.9s;
    }
    @keyframes pulse {
      50% {
        transform: scale(1.25);
      }
    }
    /* a small bolt that flickers on twice, like a spark, then glows softly */
    @keyframes zap {
      0%,
      100% {
        opacity: 0.55;
        transform: scale(0.9);
        filter: none;
      }
      8% {
        opacity: 1;
        transform: scale(1.15) rotate(-6deg);
        filter: drop-shadow(0 0 3px currentColor);
      }
      13% {
        opacity: 0.45;
        transform: scale(0.95);
      }
      18% {
        opacity: 1;
        transform: scale(1.1) rotate(4deg);
        filter: drop-shadow(0 0 4px currentColor);
      }
      40% {
        opacity: 0.85;
        transform: scale(1);
        filter: drop-shadow(0 0 1px currentColor);
      }
    }
    @keyframes zzz {
      0% {
        opacity: 0;
        transform: translate(2px, 3px);
      }
      25%,
      70% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate(-2px, -4px);
      }
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes drip {
      0% {
        transform: translateY(-3px);
        opacity: 0;
      }
      30% {
        opacity: 1;
      }
      100% {
        transform: translateY(4px);
        opacity: 0;
      }
    }
    @keyframes bob {
      50% {
        transform: translateY(-3px);
      }
    }
    @keyframes fade {
      50% {
        opacity: 0.45;
      }
    }
    @keyframes shake {
      0%,
      60%,
      100% {
        transform: translateX(0);
      }
      70% {
        transform: translateX(-2px);
      }
      80% {
        transform: translateX(2px);
      }
      90% {
        transform: translateX(-1px);
      }
    }
    @keyframes drop-in {
      0% {
        transform: translateY(-4px);
        opacity: 0.35;
      }
      40% {
        opacity: 1;
      }
      100% {
        transform: translateY(3px);
        opacity: 0.35;
      }
    }
    @keyframes rise {
      0% {
        transform: translateY(3px);
        opacity: 0.3;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateY(-3px);
        opacity: 0.3;
      }
    }
    @keyframes bubble {
      0% {
        transform: translateY(0) scale(0.6);
        opacity: 0;
      }
      30% {
        opacity: 1;
      }
      100% {
        transform: translateY(-14px) scale(1.1);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .badge,
      .badge *,
      .z {
        animation: none !important;
      }
      .z {
        opacity: 1;
      }
    }
    .legend {
      display: flex;
      /* one line, kept even with nothing to explain, so every card has the same gap; a long legend
         scrolls sideways instead of making the card taller */
      flex-wrap: nowrap;
      height: 14px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      white-space: nowrap;
      gap: 4px 14px;
      margin-top: -4px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend::-webkit-scrollbar {
      display: none;
    }
    .legend span {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .sw {
      display: inline-block;
      width: 12px;
      height: 10px;
      border-radius: 2px;
      box-sizing: border-box;
    }
    .sw.no_go_area {
      border: 1.5px solid var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 20%, transparent);
    }
    .sw.no_mop_area {
      border: 1.5px solid var(--info-color, #039be5);
      background: color-mix(in srgb, var(--info-color, #039be5) 20%, transparent);
    }
    .sw.virtual_wall {
      height: 3px;
      background: var(--error-color, #db4437);
    }
    .sw.carpet {
      background: repeating-linear-gradient(45deg, color-mix(in srgb, var(--primary-text-color) 55%, transparent) 0 1px, transparent 1px 4px);
    }
    .sw.ramp {
      border: 1px solid var(--accent-color, #ff9800);
      background: repeating-linear-gradient(-45deg, var(--accent-color, #ff9800) 0 1px, transparent 1px 5px);
    }
    .sw.threshold {
      height: 3px;
      background: repeating-linear-gradient(90deg, var(--primary-text-color) 0 3px, transparent 3px 5px);
    }
    .sw.curtain {
      height: 3px;
      background: repeating-linear-gradient(90deg, var(--purple-color, #926bc7) 0 6px, transparent 6px 9px);
    }
    .sw.obstacle {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--warning-color, #ffa600);
    }
    .map-btn {
      position: absolute;
      right: 8px;
      top: 8px;
      min-height: 36px;
      border: 0;
      border-radius: 18px;
      padding: 0 14px 0 10px;
      background: var(--card-background-color);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 4px;
      --mdc-icon-size: 18px;
    }
    .startbar {
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 12px;
    }
    .summary {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
    }
    .summary b {
      font-weight: 500;
      white-space: nowrap;
    }
    .summary span.mop-chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      align-self: center;
      padding: 2px 8px 2px 6px;
      border-radius: 999px;
      background: var(--mvh-fill);
      font-size: 11px;
      overflow: visible;
    }
    .mop-chip ha-icon {
      --mdc-icon-size: 14px;
    }
    .mop-chip.on ha-icon {
      color: var(--primary-color);
    }
    .summary span {
      flex: 1;
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .text-btn {
      border: 0;
      background: transparent;
      color: var(--primary-color);
      font-size: 12px;
      font-weight: 500;
      padding: 4px;
    }
    .row {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .row .seg {
      flex: 1;
      min-width: 0; /* shrink on a narrow phone rather than push Start off the card */
    }
    .row .seg {
      gap: 2px;
    }
    .row .seg button {
      flex: 1 1 auto;
      min-width: 0;
      padding: 0 3px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row .start {
      flex: none;
    }
    .row .start.with-stop {
      min-width: 80px; /* room for Stop beside it */
      padding: 0 12px;
    }
    .spacer {
      flex: 1;
    }
    .start {
      min-width: 96px;
      min-height: 46px;
      border: 0;
      border-radius: 10px;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-size: 15px;
      font-weight: 700;
      padding: 0 16px;
    }
    .start[disabled] {
      opacity: 0.45;
      cursor: default;
    }
    .options-toggle {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 32px;
      border: 0;
      background: transparent;
      padding: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
      text-align: left;
    }
    .options-toggle span {
      flex: 1;
    }
    .options-toggle b {
      color: var(--primary-color);
      font-weight: 500;
    }
    .options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .opt {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .opt > span {
      width: 64px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .opt .seg {
      flex: 1;
    }
    .controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
      grid-auto-flow: column;
      gap: 6px;
    }
    .ctl {
      min-height: 52px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      font-size: 11px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      --mdc-icon-size: 20px;
    }
    .dock-parts {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin: 4px 0 8px;
    }
    .dock-part {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      min-width: 0;
    }
    .dock-part-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .dock-part-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
      font-size: 14px;
    }
    .dock-part-state {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .dock-part.lvl-ok .dock-part-state {
      color: var(--success-color, #43a047);
    }
    .dock-part.lvl-ok .dock-part-icon {
      color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
    }
    .dock-part.lvl-warn .dock-part-state,
    .dock-part.lvl-warn .dock-part-icon {
      color: var(--warning-color, #ffa600);
    }
    .dock-part.lvl-warn .dock-part-icon {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
    }
    .dock-part.lvl-bad .dock-part-state,
    .dock-part.lvl-bad .dock-part-icon {
      color: var(--error-color, #db4437);
    }
    .dock-part.lvl-bad .dock-part-icon {
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
    }
    .cons-chip {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      border: 0;
      border-radius: 999px;
      padding: 2px 8px 2px 5px;
      font-size: 11px;
      font-weight: 500;
      max-width: 150px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      --mdc-icon-size: 14px;
    }
    .cons-chip.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
      color: var(--warning-color, #ffa600);
    }
    .cons-chip.bad {
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
      color: var(--error-color, #db4437);
    }
    .bottom-row .spacer {
      flex: 1;
    }
    .tabs-row {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .tabs-row .seg:not(.grow) button {
      width: 44px;
      flex: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 20px;
    }
    .grow {
      flex: 1;
    }
    .drive-title {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 0 4px;
      min-height: 42px;
    }
    .drive-title b {
      font-weight: 500;
      font-size: 14px;
    }
    .drive-title span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .cam {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
      display: block;
    }
    .cam.no-video {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      color: rgba(255, 255, 255, 0.75);
      font-size: 14px;
      --mdc-icon-size: 36px;
    }
    .cam.no-video small {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
    }
    .cam-note {
      font-size: 12px;
      color: var(--warning-color, #ffa600);
      margin-top: -4px;
    }
    .joy-panel {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px;
      border-radius: 12px;
      background: var(--mvh-fill);
    }
    .joy {
      position: relative;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--card-background-color);
      border: 2px solid var(--divider-color);
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
      cursor: grab;
      outline: none;
      --mdc-icon-size: 22px;
    }
    .joy:focus-visible {
      border-color: var(--primary-color);
    }
    .joy.off {
      opacity: 0.45;
      cursor: default;
    }
    .arr {
      position: absolute;
      color: var(--secondary-text-color);
    }
    .arr.up {
      top: 4px;
    }
    .arr.down {
      bottom: 4px;
    }
    .arr.left {
      left: 4px;
    }
    .arr.right {
      right: 4px;
    }
    .knob {
      border-radius: 50%;
      background: var(--primary-color);
      transition: transform 0.18s cubic-bezier(0.2, 0, 0, 1);
      pointer-events: none;
    }
    .knob.held {
      transition: none;
    }
    .joy-side {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .joy-hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .joy-side .start {
      min-height: 42px;
    }
    .seg.dim {
      opacity: 0.45;
    }
    .bottom-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: -2px;
    }
    .icon-btn {
      flex-shrink: 0;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 20px;
    }
    .icon-btn:hover {
      background: var(--mvh-fill-2);
    }
    .start {
      overflow: hidden;
    }
    .start-label.anim {
      display: inline-block;
      animation: label-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    @keyframes label-in {
      from {
        opacity: 0;
        transform: translateY(60%);
      }
    }
    .stop-wrap {
      display: flex;
      flex: none; /* never squeezed away by a full row (four suction choices and Pause) */
      width: 0;
      margin-left: -8px; /* cancels the row gap while hidden */
      opacity: 0;
      transform: scale(0.6);
      overflow: hidden;
      transition: width 0.25s cubic-bezier(0.2, 0, 0, 1), margin-left 0.25s cubic-bezier(0.2, 0, 0, 1),
        opacity 0.2s ease, transform 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    .stop-wrap.show {
      width: 46px;
      margin-left: 0;
      opacity: 1;
      transform: scale(1);
    }
    @media (prefers-reduced-motion: reduce) {
      .start-label {
        animation: none;
      }
      .stop-wrap {
        transition: none;
      }
    }
    .stop {
      flex-shrink: 0;
      width: 46px;
      min-height: 46px;
      border: 0;
      border-radius: 10px;
      background: var(--card-background-color);
      color: var(--error-color, #db4437);
      display: flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 22px;
    }
    .more-row {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 14px;
      min-height: 40px;
      padding: 0 4px 0 8px;
      border: 0;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 12px;
      text-align: left;
      --mdc-icon-size: 16px;
    }
    .more-row:hover {
      color: var(--primary-text-color);
    }
    .mi {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mi.warn {
      color: var(--warning-color, #ffa600);
    }
    .mi.bad {
      color: var(--error-color, #db4437);
    }
    .mi-end {
      margin-left: auto;
      display: inline-flex;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .tile {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 60px;
      padding: 10px;
      border: 0;
      border-radius: 12px;
      background: var(--mvh-fill);
      text-align: left;
      overflow: hidden;
      transition: background 0.15s ease;
    }
    .tile:hover {
      background: var(--mvh-fill-2);
    }
    .tile-icon {
      flex-shrink: 0;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      color: var(--primary-color);
      --mdc-icon-size: 20px;
    }
    .tile.busy .tile-icon {
      animation: tile-glow 2s ease-in-out infinite;
    }
    .tile.t-warn .tile-icon {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
      color: var(--warning-color, #ffa600);
    }
    .tile.t-bad .tile-icon {
      background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      color: var(--error-color, #db4437);
    }
    .tile-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .tile-text b {
      font-size: 13px;
      font-weight: 500;
    }
    .tile-text > span {
      font-size: 11px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tile-bar {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 6px;
      height: 3px;
      border-radius: 2px;
      background: var(--mvh-fill-2);
    }
    .tile-bar i {
      display: block;
      height: 3px;
      border-radius: 2px;
      background: var(--success-color, #43a047);
    }
    .tile-bar i.warn {
      background: var(--warning-color, #ffa600);
    }
    .tile-bar i.bad {
      background: var(--error-color, #db4437);
    }
    @keyframes tile-glow {
      50% {
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .tile.busy .tile-icon {
        animation: none;
      }
    }
    .links {
      border-top: 1px solid var(--divider-color);
    }
    .link {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      border: 0;
      background: transparent;
      padding: 0;
      text-align: left;
      font-size: 14px;
    }
    .link > span:first-child {
      flex: 1;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .warn {
      color: var(--warning-color, #ffa600);
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .back {
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 10px;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    h3 {
      margin: 8px 0 0;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .rowline {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 48px;
      border-bottom: 1px solid var(--divider-color);
      font-size: 14px;
    }
    .rowline input[type="range"] {
      width: 50%;
      accent-color: var(--primary-color);
    }
    .small-btn {
      min-height: 36px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: transparent;
      font-size: 12px;
    }
    .cons {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .cons-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .cons-top {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .cons-top > span:first-child {
      flex: 1;
    }
    .cons-alert {
      color: var(--error-color, #db4437);
      --mdc-icon-size: 16px;
    }
    .bad {
      color: var(--error-color, #db4437);
      display: inline-flex;
      align-items: center;
      gap: 4px;
      --mdc-icon-size: 16px;
    }
    .bar {
      height: 6px;
      border-radius: 3px;
      background: var(--mvh-fill-2);
    }
    .bar > div {
      height: 6px;
      border-radius: 3px;
      background: var(--success-color, #43a047);
    }
    .bar > div.low {
      background: var(--warning-color, #ffa600);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .stats > div {
      background: var(--mvh-fill);
      border-radius: 10px;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
    }
    .stats span {
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .note {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin: 0;
    }
  `;
}

const LOW_PCT = 15;

// Dock tanks as Valetudo reports them: a state, not a level.
const DOCK_PARTS: [string, string, string][] = [
  ["water_tank_clean", "Clean water", "mdi:water"],
  ["water_tank_dirty", "Dirty water", "mdi:water-outline"],
  ["detergent", "Detergent", "mdi:bottle-tonic-outline"],
  ["dustbag", "Dust bag", "mdi:delete-variant"],
];
const DOCK_STATE: Record<string, [string, "ok" | "warn" | "bad" | "muted"]> = {
  ok: ["OK", "ok"],
  empty: ["Empty", "bad"],
  full: ["Full", "bad"],
  missing: ["Not inserted", "warn"],
  unknown: ["Unknown", "muted"],
};

/** Remaining life in %, or null when we don't know the part's full lifetime. */
function consumablePct(c: { value: number | null; unit: "%" | "min"; max: number | null }): number | null {
  if (c.value == null) return null;
  if (c.unit === "%") return Math.max(0, Math.round(c.value));
  if (!c.max) return null;
  return Math.max(0, Math.min(100, Math.round((c.value / c.max) * 100)));
}

function batteryIcon(level: number, status: string | null): string {
  const r = Math.max(10, Math.min(100, Math.round(level / 10) * 10));
  if (status === "charging") return r === 100 ? "mdi:battery-charging-100" : `mdi:battery-charging-${r}`;
  return r === 100 ? "mdi:battery" : `mdi:battery-${r}`;
}
