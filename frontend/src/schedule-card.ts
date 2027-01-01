import { LitElement, html, css, nothing, type PropertyValues, type TemplateResult } from "lit";
import { presetLabel } from "./labels";
import type { Hass } from "./types";
import type { DayItem, NotifyCfg, Plan, PlanView, Schedule, ScheduleCardConfig, ScheduleRobot } from "./schedule-types";

const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MANUAL_COLOR = "var(--secondary-text-color, #9e9e9e)"; // cleaning started by hand
const COLORS = ["var(--primary-color)", "#ffb74d", "#ce93d8", "#81c784", "#4db6ac", "#f06292", "#a1887f", "#90a4ae"];

const STATUS: Record<string, string> = {
  planned: "Planned",
  done: "Done",
  partial: "Done, some rooms missed",
  missed: "Missed",
  skipped: "Skipped",
  moved: "Moved to the next day",
  waiting: "Waiting",
  running: "Cleaning now",
  paused: "Paused, someone came home",
  stopped: "Stopped",
  error: "Error",
  off: "Off, auto cleaning is off",
};

const ON_RETURN: [string, string, string][] = [
  ["resume", "Pause, dock, and finish later", "Goes home now. When everyone has left again it cleans only the rooms that are left."],
  ["finish", "Finish this room, then dock", "The rest is cleaned next time the house is empty."],
  ["restart", "Stop, dock, and start over later", "Runs the whole plan again once the house is empty."],
  ["ignore", "Keep cleaning", "People at home only matter for starting."],
];

// what the modes are called here: spelled out, so each button says exactly what happens
const MODE_LABEL: Record<string, string> = {
  vacuum: "Vacuum",
  mop: "Mop",
  vacuum_and_mop: "Vacuum and mop",
  vacuum_then_mop: "Vacuum, then mop",
};
const modeLabel = (m: string) => MODE_LABEL[m] ?? presetLabel(m);

// how the modes are listed: simplest first, the two-pass one last
const MODE_ORDER = ["vacuum", "mop", "vacuum_and_mop", "vacuum_then_mop"];
const byModeOrder = (a: string, b: string) =>
  (MODE_ORDER.indexOf(a) + 1 || 99) - (MODE_ORDER.indexOf(b) + 1 || 99);

const NOTIFY: [keyof Plan["notify"], string, string][] = [
  ["reminder", "Reminder on cleaning days", "So floors can be cleared before it starts"],
  ["start", "Cleaning started", "When the robot leaves the dock"],
  ["end", "Cleaning finished or stopped", "Also if it stops with an error"],
];

function parseDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function dayName(iso: string, today?: string): string {
  const d = parseDate(iso);
  const name = `${WD[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  if (today && iso === today) return `Today, ${name}`;
  if (today) {
    const t = parseDate(today);
    t.setDate(t.getDate() + 1);
    if (t.getTime() === d.getTime()) return `Tomorrow, ${name}`;
  }
  return name;
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

function serviceLabel(service: string): string {
  const name = service.replace(/^notify\./, "");
  if (name === "persistent_notification") return "HA notification";
  return name
    .replace(/^mobile_app_/, "")
    .replace(/_/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
}

export class MqttScheduleCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _data: { state: true },
    _error: { state: true },
    _day: { state: true },
    _filter: { state: true },
    _draft: { state: true },
    _draftErr: { state: true },
    _dialog: { state: true },
    _confirmDelete: { state: true },
    _busy: { state: true },
    _saveState: { state: true },
    _resumeOpen: { state: true },
  };

  hass?: Hass;
  private _config?: ScheduleCardConfig;
  private _data?: Schedule;
  private _error?: string;
  private _day?: string;
  private _filter = "all";
  private _draft?: Plan;
  private _draftErr?: string;
  private _dialog: "" | "edit" = "";
  private _confirmDelete = false;
  private _busy = "";
  // auto-saving the plan being edited
  private _saveState: "" | "saving" | "saved" | "error" = "";
  private _saveTimer?: number;
  private _saving = false;
  private _saveAgain = false;
  private _dirty = false;
  private _createdHere = false; // the new plan was created by this editor (Discard deletes it)
  private _savedJson = ""; // the plan as last saved, so a change event that changes nothing saves nothing
  private _unsub?: Promise<() => void>;

  static getConfigElement() {
    return document.createElement("mqtt-schedule-card-editor");
  }

  static getStubConfig() {
    return { weeks: 3 };
  }

  setConfig(config: ScheduleCardConfig) {
    this._config = { weeks: 3, ...config };
    if (this._unsub) {
      this._unsubscribe();
      if (this.isConnected) this._subscribe();
    }
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hass && !this._unsub) this._subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubscribe();
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("hass") && this.hass && !this._unsub && this.isConnected) this._subscribe();
  }

  protected updated() {
    const dlg = this.renderRoot.querySelector<HTMLDialogElement>("dialog");
    if (dlg && this._dialog && !dlg.open) {
      dlg.classList.remove("closing");
      dlg.showModal();
    }
  }

  private _subscribe() {
    if (!this.hass) return;
    this._unsub = this.hass.connection.subscribeMessage<Schedule>(
      (msg) => {
        this._data = msg;
        this._error = undefined;
      },
      { type: "mqtt_vacuum_hub/schedule/subscribe", weeks: this._config?.weeks ?? 3 },
    );
    this._unsub.catch((err) => {
      this._error = err?.message ?? String(err);
      this._unsub = undefined;
    });
  }

  private _unsubscribe() {
    this._unsub?.then((u) => u()).catch(() => undefined);
    this._unsub = undefined;
  }

  private async _ws(msg: Record<string, unknown>, busy = ""): Promise<unknown> {
    if (!this.hass) return;
    this._busy = busy;
    try {
      return await this.hass.callWS({ ...msg, type: `mqtt_vacuum_hub/schedule/${msg.type}` });
    } finally {
      this._busy = "";
    }
  }

  private _sentResume = "";
  private _resumeOpen = false;

  private _tomorrow(): string {
    const t = parseDate(this._data!.today);
    t.setDate(t.getDate() + 1);
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  }

  /**
   * Save the "turn back on" date. Only a day after today counts: on iPhone the date picker opens
   * on today and reports it straight away, and today would turn auto cleaning back on at once.
   */
  private _setResume(input: HTMLInputElement) {
    const value = input.value;
    if (!value || value < this._tomorrow() || value === this._data?.auto_resume || value === this._sentResume) return;
    this._sentResume = value;
    void this._ws({ type: "auto", on: false, resume: value }).catch((err) => this._toast((err as Error).message ?? String(err)));
  }

  private _toast(message: string) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  // ------------------------------------------------------------ helpers

  private get _robots(): ScheduleRobot[] {
    const all = this._data?.robots ?? [];
    const pick = this._config?.robots;
    return pick?.length ? all.filter((r) => pick.includes(r.entry_id)) : all;
  }

  private get _plans(): PlanView[] {
    const ids = new Set(this._robots.map((r) => r.entry_id));
    return (this._data?.plans ?? []).filter((p) => this._robotsOf(p).some((r) => ids.has(r)));
  }

  private _color(planId: string): string {
    if (planId.startsWith("manual:")) return MANUAL_COLOR;
    const i = (this._data?.plans ?? []).findIndex((p) => p.id === planId);
    return COLORS[(i < 0 ? 0 : i) % COLORS.length];
  }

  private _robot(id: string): ScheduleRobot | undefined {
    return this._data?.robots.find((r) => r.entry_id === id);
  }

  private _robotsOf(plan: Plan): string[] {
    return plan.robots?.length ? plan.robots : plan.robot ? [plan.robot] : [];
  }

  /** A room's name; rooms are "robot/segment", as two robots can use the same numbers. */
  private _roomName(id: string): string {
    const [robot, seg] = id.includes("/") ? id.split("/", 2) : ["", id];
    return this._robot(robot)?.rooms[seg] ?? `Room ${seg}`;
  }

  private _roomNames(plan: Plan, rooms?: string[] | null): string {
    const list = rooms ?? plan.rooms;
    if (!list.length) return "Whole home";
    return list.map((r) => this._roomName(r.includes("/") ? r : `${plan.robot}/${r}`)).join(", ");
  }

  private _rule(plan: Plan, withPresence = true): string {
    const parts: string[] = [];
    const r = plan.repeat;
    if (r.type === "interval") parts.push(r.every === 1 ? "Every day" : `Every ${r.every} days`);
    else parts.push(r.days.length === 7 ? "Every day" : r.days.map((d) => WD[d]).join(", "));
    if (plan.mode.operation_mode) parts.push(modeLabel(plan.mode.operation_mode));
    parts.push(this._roomNames(plan));
    if (withPresence && plan.presence.only_when_away) parts.push("when nobody's home");
    return parts.filter(Boolean).join(" · ");
  }

  /** One short status for the compact plan row. */
  private _shortNext(plan: PlanView): { text: string; warn: boolean } {
    if (!plan.enabled) return { text: "Off", warn: false };
    if (!this._data?.auto) return { text: "Paused", warn: true };
    const run = plan.today;
    const name = plan.next ? dayName(plan.next, this._data.today) : "";
    const soon = /^(Today|Tomorrow)\b/.exec(name)?.[1];
    const next = plan.next
      ? `${soon ?? `Next ${name}`}${plan.skip_next ? " (skipped)" : ""}`
      : "Nothing planned";
    if (run?.state === "running") return { text: "Cleaning now", warn: false };
    if (run?.state === "paused") return { text: "Today: paused", warn: true };
    if (run?.state === "waiting") {
      const someoneHome = plan.presence.only_when_away && this._peopleHome(plan).length > 0;
      return someoneHome
        ? { text: "Today: waiting", warn: true }
        : { text: `Today ${plan.window.start}–${plan.window.end}`, warn: false };
    }
    if (run && ["done", "partial", "skipped", "missed", "moved", "error"].includes(run.state)) {
      const label =
        run.state === "done" ? "Done today" : run.state === "moved" ? "Moved" : `Today: ${STATUS[run.state]?.toLowerCase()}`;
      return { text: `${label} · ${next}`, warn: ["partial", "missed", "error"].includes(run.state) };
    }
    return { text: next, warn: false };
  }

  private _nextText(plan: PlanView): string {
    if (!plan.enabled) return "Off";
    if (!this._data?.auto) return "Paused, auto cleaning is off";
    const run = plan.today;
    if (run?.state === "running") return "Cleaning now";
    if (run?.state === "paused") return "Paused, continues when the house is empty";
    if (run?.state === "waiting") {
      const someoneHome = plan.presence.only_when_away && this._peopleHome(plan).length > 0;
      return someoneHome
        ? `Today, waiting for an empty house until ${plan.window.end}`
        : `Today, ${plan.window.start}–${plan.window.end}`;
    }
    const done = run && ["done", "partial", "skipped", "missed", "moved", "error"].includes(run.state)
      ? `Today: ${STATUS[run.state]?.toLowerCase()} · `
      : "";
    if (!plan.next) return `${done}Nothing planned`;
    return `${done}Next: ${dayName(plan.next, this._data.today)}${plan.skip_next ? " (next one skipped)" : ""}`;
  }

  /** Everyone in Home Assistant. */
  private _persons(): string[] {
    return Object.keys(this.hass?.states ?? {})
      .filter((e) => e.startsWith("person."))
      .sort();
  }

  /** Who must be away for this plan: its own choice, or everyone. */
  private _planPeople(plan: Plan): string[] {
    return plan.presence.people?.length ? plan.presence.people : this._persons();
  }

  private _peopleHome(plan: Plan): string[] {
    if (!this.hass) return [];
    return this._planPeople(plan)
      .filter((p) => this.hass!.states[p]?.state === "home")
      .map((p) => String(this.hass!.states[p]?.attributes.friendly_name ?? p));
  }

  // ------------------------------------------------------------ render

  protected render() {
    if (!this._config || !this.hass) return nothing;
    if (this._error)
      return html`<ha-card><div class="msg">Couldn't load the schedule: ${this._error}<br />Is MQTT Vacuum Hub installed and set up?</div></ha-card>`;
    if (!this._data) return html`<ha-card><div class="msg">Loading…</div></ha-card>`;
    const d = this._data;
    if (!d.robots.length)
      return html`<ha-card><div class="msg">No robots yet. Add one under Settings → Devices & services.</div></ha-card>`;
    const plans = this._plans;
    const on = plans.filter((p) => p.enabled).length;
    const robots = this._robots;
    return html`
      <ha-card>
        <div class="header">
          <div class="icon"><ha-icon icon="mdi:calendar-clock"></ha-icon></div>
          <div class="title">
            <div class="name">${this._config.title || "Cleaning schedule"}</div>
            <div class="sub">
              ${robots.length > 1 ? `${robots.length} vacuums · ` : ""}${plans.length
                ? `${on} of ${plans.length} plan${plans.length === 1 ? "" : "s"} on`
                : "No plans yet"}
            </div>
          </div>
          <button class="square" aria-label="New plan" title="New plan" @click=${() => this._newPlan()}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>

        ${this._renderAuto()} ${this._renderToday()}
        ${robots.length > 1
          ? html`<div class="chips">
              ${[["all", "All vacuums"], ...robots.map((r) => [r.entry_id, r.name])].map(
                ([id, label]) =>
                  html`<button class="chip ${this._filter === id ? "on" : ""}" aria-pressed=${this._filter === id} @click=${() => (this._filter = id)}>
                    ${label}
                  </button>`,
              )}
            </div>`
          : nothing}
        ${this._renderCalendar()}
        <hr class="divider" />
        ${this._renderPlans()}
      </ha-card>
      ${this._renderDialog()}
    `;
  }

  private _renderAuto() {
    const d = this._data!;
    const status = d.auto
      ? "On"
      : d.auto_resume
        ? `Off until ${dayName(d.auto_resume, d.today)}`
        : "Off";
    const showResume = !d.auto && this._resumeOpen;
    return html`
      <div class="auto ${d.auto ? "" : "off"}">
        <div class="grow auto-text">
          <span class="row-title">Auto cleaning</span>
          ${d.auto
            ? html`<span class="row-sub">· ${status}</span>`
            : html`<button
                class="row-sub link"
                aria-expanded=${showResume ? "true" : "false"}
                @click=${() => (this._resumeOpen = !this._resumeOpen)}
              >
                · ${status}<ha-icon icon=${showResume ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
              </button>`}
        </div>
        <ha-switch
          aria-label="Auto cleaning"
          .checked=${d.auto}
          @change=${(e: Event) => {
            const on = (e.target as HTMLInputElement).checked;
            this._resumeOpen = !on;
            void this._ws({ type: "auto", on });
          }}
        ></ha-switch>
      </div>
      ${showResume
        ? html`<div class="resume">
            <label for="resume">Turn back on automatically</label>
            <input
              id="resume"
              type="date"
              min=${this._tomorrow()}
              .value=${d.auto_resume ?? ""}
              @change=${(e: Event) => this._setResume(e.target as HTMLInputElement)}
              @blur=${(e: Event) => this._setResume(e.target as HTMLInputElement)}
            />
            ${d.auto_resume
              ? html`<button class="small" @click=${() => this._ws({ type: "auto", on: false, resume: null })}>No date</button>`
              : nothing}
          </div>`
        : nothing}
    `;
  }

  private _renderToday() {
    const d = this._data!;
    if (!d.auto) return nothing;
    const plans = this._plans;
    const running = plans.find((p) => p.today?.state === "running");
    if (running) {
      return html`<div class="banner info">
        <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        <div class="grow">
          <div class="banner-title">Cleaning now: ${running.name}</div>
          <div class="banner-sub">${this._robotNames(running)} · ${this._roomNames(running, running.today?.rooms ?? null)}</div>
        </div>
      </div>`;
    }
    const paused = plans.find((p) => p.today?.state === "paused");
    const waiting = plans.find((p) => p.today?.state === "waiting" && p.presence.only_when_away && this._peopleHome(p).length);
    const plan = paused ?? waiting;
    if (!plan) return nothing;
    const home = this._peopleHome(plan);
    const who = home.length ? `${home.join(" and ")} ${home.length === 1 ? "is" : "are"} home. ` : "";
    return html`<div class="banner warn">
      <ha-icon icon="mdi:account-multiple-outline"></ha-icon>
      <div class="grow">
        <div class="banner-title">${paused ? "Paused: someone came home" : "Today: waiting for an empty house"}</div>
        <div class="banner-sub">
          ${who}"${plan.name}" ${paused ? "continues" : "starts"} when everyone has left, until ${plan.window.end}.
        </div>
      </div>
    </div>`;
  }

  private _visible(item: DayItem): boolean {
    if (item.manual) {
      const shown = this._robots.some((r) => r.entry_id === item.robot);
      return shown && (this._filter === "all" || this._filter === item.robot);
    }
    const plan = this._plans.find((p) => p.id === item.plan);
    if (!plan) return false;
    return this._filter === "all" || this._robotsOf(plan).includes(this._filter);
  }

  private _renderMark(item: DayItem) {
    const col = this._color(item.plan);
    if (item.status === "missed" || item.status === "error")
      return html`<ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>`;
    if (item.status === "partial")
      return html`<span class="dot" style="border-color:var(--warning-color, #ffa600);background:${col};opacity:.75"></span>`;
    if (item.status === "moved")
      return html`<ha-icon class="mark-icon" icon="mdi:arrow-right" style="color:${col}"></ha-icon>`;
    const hollow = ["skipped", "off", "paused", "stopped"].includes(item.status);
    const faded = item.status === "done";
    const pulse = item.status === "running";
    return html`<span
      class="dot ${pulse ? "pulse" : ""}"
      style="border-color:${col};background:${hollow ? "transparent" : col};opacity:${faded ? 0.45 : 1}"
    ></span>`;
  }

  private _renderCalendar() {
    const d = this._data!;
    const day = this._day ?? d.today;
    const sel = d.calendar.find((c) => c.date === day);
    const items = (sel?.items ?? []).filter((i) => this._visible(i));
    // as tall as the busiest day, so the box doesn't change size as you tap between days
    return html`
      <div class="cal ${d.auto ? "" : "dim"}">
        <div class="grid">
          ${WD.map((w) => html`<span class="wd">${w}</span>`)}
          ${d.calendar.map((c) => {
            const past = c.date < d.today;
            const marks = c.items.filter((i) => this._visible(i));
            return html`<button
              class="day ${c.date === day ? "sel" : ""} ${c.date === d.today ? "today" : ""} ${past ? "past" : ""}"
              aria-label=${dayName(c.date)}
              aria-pressed=${c.date === day}
              @click=${() => (this._day = c.date)}
            >
              <span class="num">${parseDate(c.date).getDate()}</span>
              <span class="marks">${marks.slice(0, 4).map((m) => this._renderMark(m))}</span>
            </button>`;
          })}
        </div>
        <div class="legend">
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color)"></span>Planned</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--primary-color);opacity:.45"></span>Done</span>
          <span><span class="dot" style="border-color:var(--primary-color)"></span>Skipped</span>
          <span><span class="dot" style="background:var(--primary-color);border-color:var(--warning-color, #ffa600);opacity:.75"></span>Rooms missed</span>
          <span><ha-icon class="mark-icon" icon="mdi:arrow-right"></ha-icon>Moved</span>
          <span><ha-icon class="mark-icon" icon="mdi:alert" style="color:var(--warning-color, #ffa600)"></ha-icon>Missed</span>
          <span><span class="dot" style="background:${MANUAL_COLOR};border-color:${MANUAL_COLOR}"></span>By hand</span>
        </div>
        <div class="dayinfo">
          <div class="dayinfo-title">${dayName(day, d.today)}</div>
          ${items.length
            ? items.map((it) => {
                if (it.manual) return this._renderManualItem(it);
                const plan = this._plans.find((p) => p.id === it.plan)!;
                const bad = ["missed", "error", "partial"].includes(it.status);
                const byYou = it.status === "skipped" && (it.by_you || it.detail === "Skipped by you");
                const postponed = it.status === "moved" && (it.by_you || it.detail === "Postponed by you");
                const open = day >= d.today && ["planned", "waiting", "paused"].includes(it.status);
                const can = open || (day >= d.today && byYou);
                const canPostpone = open || (day >= d.today && postponed);
                return html`<div class="item">
                  <span class="dot solid" style="background:${this._color(it.plan)};border-color:${this._color(it.plan)}"></span>
                  <span class="grow">
                    <span class="item-name">${plan.name}</span>
                    ${this._robotTag(plan)}
                  </span>
                  ${it.status === "planned"
                    ? it.detail
                      ? html`<span class="st"><small>${it.detail}</small></span>`
                      : nothing
                    : html`<span class="st ${bad ? "bad" : it.status === "done" ? "ok" : ""}" title=${it.detail ?? ""}
                        >${postponed ? "Postponed" : (STATUS[it.status] ?? it.status)}${it.detail && !byYou && !postponed
                          ? html`<br /><small>${it.detail}</small>`
                          : nothing}</span
                      >`}
                  ${can
                    ? html`<button
                        class="small ${byYou ? "on" : ""}"
                        ?disabled=${this._busy === `skip:${it.plan}`}
                        @click=${() => this._skipDay(it.plan, day, !byYou)}
                      >
                        ${byYou ? "Undo skip" : "Skip"}
                      </button>`
                    : nothing}
                  ${canPostpone
                    ? html`<button
                        class="small ${postponed ? "on" : ""}"
                        title=${postponed ? "Clean on this day after all" : "Move this clean to the next day"}
                        ?disabled=${this._busy === `postpone:${it.plan}`}
                        @click=${() => this._postponeDay(it.plan, day, !postponed)}
                      >
                        ${postponed ? "Undo postpone" : "Postpone"}
                      </button>`
                    : nothing}
                </div>`;
              })
            : html`<div class="item muted">
                <span class="grow">Nothing planned</span>
              </div>`}
        </div>
      </div>
    `;
  }

  private _renderPlans() {
    const plans = this._plans.filter((p) => this._filter === "all" || this._robotsOf(p).includes(this._filter));
    if (!plans.length)
      return html`<button class="empty" @click=${() => this._newPlan()}>
        <ha-icon icon="mdi:calendar-plus"></ha-icon>
        <span>Add your first plan</span>
      </button>`;
    return html`<div class="plans">
      ${plans.map((p) => {
        const status = this._shortNext(p);
        const robots = this._robotNames(p);
        return html`<div class="plan ${p.enabled && this._data!.auto ? "" : "dim"}">
          <span class="dot solid plan-dot" style="background:${this._color(p.id)};border-color:${this._color(p.id)}"></span>
          <button class="plan-main" @click=${() => this._edit(p)} aria-label="Edit ${p.name}">
            <div class="plan-name">${p.name}</div>
            <div class="plan-rule">
              ${p.presence.only_when_away
                ? html`<ha-icon icon="mdi:home-export-outline" title="Only when nobody's home"></ha-icon>`
                : nothing}
              <span>${this._rule(p, false)}</span>
            </div>
            <div class="plan-next">
              <span class=${status.warn ? "warn" : ""}>${status.text}</span>
              ${robots ? html`<span class="sep">·</span><span class="robots">${robots}</span>` : nothing}
            </div>
          </button>
          <div class="plan-side">
            <ha-switch
              aria-label="${p.name} on"
              .checked=${p.enabled}
              @change=${(e: Event) => this._ws({ type: "enable", plan_id: p.id, enabled: (e.target as HTMLInputElement).checked })}
            ></ha-switch>
            <button
              class="small"
              ?disabled=${this._busy === p.id || p.today?.state === "running"}
              @click=${() => this._runNow(p)}
            >
              Run now
            </button>
          </div>
        </div>`;
      })}
    </div>`;
  }

  // ------------------------------------------------------------ actions

  private _robotNames(plan: Plan): string {
    const total = this._data?.robots?.length ?? 0;
    if (total > 1 && this._robotsOf(plan).length >= total) return "All robots";
    const names = this._robotsOf(plan).map((r) => this._robot(r)?.name).filter(Boolean) as string[];
    return names.length < 2 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  }

  /** Cleaning started by hand: shown in the day list, but it has nothing to skip. */
  private _renderManualItem(it: DayItem) {
    const robot = it.robot ? this._robot(it.robot) : undefined;
    const bad = it.status === "error" || it.status === "partial";
    return html`<div class="item">
      <span class="dot solid" style="background:${MANUAL_COLOR};border-color:${MANUAL_COLOR}"></span>
      <span class="grow">
        <span class="item-name">Started by hand</span>
        ${robot && this._robots.length > 1
          ? html`<span class="robot-tag"><ha-icon icon="mdi:robot-vacuum"></ha-icon>${robot.name}</span>`
          : nothing}
      </span>
      <span class="st ${bad ? "bad" : it.status === "done" ? "ok" : ""}"
        >${STATUS[it.status] ?? it.status}${it.detail ? html`<br /><small>${it.detail}</small>` : nothing}</span
      >
    </div>`;
  }

  private _robotTag(plan: Plan) {
    const names = this._robotNames(plan);
    if (!names) return nothing;
    return html`<span class="robot-tag"><ha-icon icon="mdi:robot-vacuum"></ha-icon>${names}</span>`;
  }

  private async _skipDay(planId: string, date: string, skip: boolean) {
    try {
      await this._ws({ type: "skip_day", plan_id: planId, date, skip }, `skip:${planId}`);
    } catch (err) {
      this._toast((err as Error).message ?? String(err));
    }
  }

  private async _postponeDay(planId: string, date: string, postpone: boolean) {
    try {
      await this._ws({ type: "postpone_day", plan_id: planId, date, postpone }, `postpone:${planId}`);
    } catch (err) {
      this._toast((err as Error).message ?? String(err));
    }
  }

  private async _runNow(p: PlanView) {
    try {
      await this._ws({ type: "run_now", plan_id: p.id }, p.id);
      this._toast(`Started "${p.name}"`);
    } catch (err) {
      this._toast((err as Error).message ?? String(err));
    }
  }

  private _newPlan() {
    if (!this._data) return;
    const robot = this._filter !== "all" ? this._filter : this._robots[0]?.entry_id;
    const plan = clone(this._data.new_plan);
    plan.robot = robot ?? plan.robot;
    plan.robots = plan.robot ? [plan.robot] : [];
    plan.repeat.start = this._data.today;
    const modes = this._robot(plan.robot)?.modes ?? [];
    if (modes.includes("vacuum")) plan.mode.operation_mode = "vacuum";
    plan.id = "";
    plan.name = "";
    this._draft = this._complete(plan);
    this._open("edit");
  }

  private _edit(p: PlanView) {
    const { next: _n, today: _t, ...plan } = p;
    this._draft = this._complete(clone(plan as Plan));
    this._open("edit");
    this._savedJson = JSON.stringify(this._draft);
  }

  private _open(which: "edit") {
    this._saveState = "";
    this._dirty = false;
    this._createdHere = false;
    this._savedJson = "";
    this._draftErr = undefined;
    this._confirmDelete = false;
    this._dialog = which;
  }

  /** A new plan that hasn't been added yet: it only exists in this editor. */
  private _unsaved(): boolean {
    return !!this._draft && !this._draft.id;
  }

  /** Save a new plan, then close. Stays open if saving fails. */
  private async _add() {
    this._dirty = true;
    await this._autosave();
    if (this._saveState === "saved") this._close();
  }

  private _close() {
    // a new plan is only kept with "Add plan"; closing any other way leaves nothing behind
    if (this._dirty && !this._unsaved()) void this._autosave(); // keep the last change
    const dlg = this.renderRoot.querySelector<HTMLDialogElement>("dialog");
    if (!dlg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dlg?.close();
      this._dialog = "";
      return;
    }
    dlg.classList.add("closing");
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      dlg.classList.remove("closing");
      dlg.close();
      this._dialog = "";
    };
    dlg.addEventListener("animationend", done, { once: true });
    setTimeout(done, 400);
  }

  /** Save the plan being edited a moment after the last change, so there's no Save button. */
  private _queueSave() {
    this._dirty = true;
    window.clearTimeout(this._saveTimer);
    if (this._unsaved()) return; // a new plan waits for "Add plan"
    this._saveTimer = window.setTimeout(() => void this._autosave(), 600);
  }

  private async _autosave() {
    window.clearTimeout(this._saveTimer);
    if (!this._draft || !this.hass || !this._dirty) return;
    if (this._saving) {
      this._saveAgain = true; // save again once this one is done, with the newest changes
      return;
    }
    this._saving = true;
    this._dirty = false;
    this._saveState = "saving";
    const plan = clone(this._draft);
    const isNew = !plan.id;
    const json = JSON.stringify(plan);
    if (!isNew && json === this._savedJson) {
      this._saving = false; // nothing actually changed
      this._saveState = this._saveState === "saving" ? "saved" : this._saveState;
      return;
    }
    if (isNew) delete (plan as Partial<Plan>).id;
    if (!plan.name.trim()) plan.name = this._roomNames(plan);
    try {
      const saved = await this.hass.callWS<Plan>({ type: "mqtt_vacuum_hub/schedule/save", plan });
      if (isNew && saved?.id && this._draft) {
        // the new plan exists now: later changes update it instead of making another one
        this._draft = { ...this._draft, id: saved.id };
        this._createdHere = true;
      }
      this._draftErr = undefined;
      this._saveState = "saved";
      this._savedJson = JSON.stringify(this._draft);
    } catch (err) {
      this._draftErr = (err as Error).message ?? String(err);
      this._saveState = "error";
      this._dirty = true; // try again with the next change
    } finally {
      this._saving = false;
    }
    if (this._saveAgain) {
      this._saveAgain = false;
      this._dirty = true;
      await this._autosave();
    }
  }

  private async _delete() {
    window.clearTimeout(this._saveTimer);
    const discard = this._createdHere || !this._draft?.id;
    if (!discard && !this._confirmDelete) {
      this._confirmDelete = true;
      return;
    }
    this._dirty = false;
    this._saveAgain = false;
    while (this._saving) await new Promise((r) => setTimeout(r, 50));
    if (this._draft?.id) await this._ws({ type: "delete", plan_id: this._draft.id });
    this._close();
  }

  /** Fill anything missing, so the editor never trips over an incomplete plan. */
  private _complete(p: Plan): Plan {
    const base = this._data!.new_plan;
    const out = { ...clone(base), ...p } as Plan;
    out.repeat = { ...base.repeat, ...p.repeat, days: p.repeat?.days ?? [] };
    out.mode = { ...base.mode, ...p.mode };
    out.window = { ...base.window, ...p.window };
    out.presence = { ...base.presence, ...p.presence };
    out.robots = p.robots?.length ? [...p.robots] : p.robot ? [p.robot] : [];
    out.rooms = (p.rooms ?? []).map((r) => (r.includes("/") ? r : `${out.robots[0]}/${r}`));
    out.notify = { ...base.notify, ...p.notify };
    for (const k of Object.keys(base.notify) as (keyof Plan["notify"])[])
      out.notify[k] = { ...base.notify[k], ...p.notify?.[k], to: p.notify?.[k]?.to ?? [] };
    return out;
  }

  private _set(mut: (p: Plan) => void) {
    if (!this._draft) return;
    const p = clone(this._draft);
    mut(p);
    this._draft = p;
    this._queueSave();
  }

  // ------------------------------------------------------------ dialogs

  private _renderDialog() {
    if (!this._dialog) return nothing;
    return html`<dialog
      @cancel=${(e: Event) => {
        e.preventDefault();
        this._close();
      }}
      @click=${(e: MouseEvent) => e.target === e.currentTarget && this._close()}
    >
      <div class="dialog-body">${this._renderEditor()}</div>
    </dialog>`;
  }

  private _saveText(): string {
    if (this._unsaved()) return this._saveState === "error" ? "Not added yet" : "Not added until you tap Add plan";
    return {
      "": "Changes are saved as you go",
      saving: "Saving…",
      saved: "Saved",
      error: "Not saved yet",
    }[this._saveState];
  }

  private _dlgHeader(title: string, sub?: string) {
    return html`<div class="dlg-header">
      <button class="close" aria-label="Close" @click=${() => this._close()}><ha-icon icon="mdi:close"></ha-icon></button>
      <div class="grow">
        <div class="dlg-title">${title}</div>
        ${sub ? html`<div class="dlg-sub ${this._saveState}" role="status">${sub}</div>` : nothing}
      </div>
    </div>`;
  }

  private _switchRow(label: string, checked: boolean, onChange: (v: boolean) => void, sub?: string) {
    return html`<label class="switch-row">
      <span class="grow">${label}${sub ? html`<small>${sub}</small>` : nothing}</span>
      <ha-switch .checked=${checked} @change=${(e: Event) => onChange((e.target as HTMLInputElement).checked)}></ha-switch>
    </label>`;
  }

  private _seg(options: [string, string][], value: string | null, pick: (v: string) => void) {
    return html`<div class="seg">
      ${options.map(
        ([v, l]) => html`<button class=${v === value ? "on" : ""} aria-pressed=${v === value} @click=${() => pick(v)}>${l}</button>`,
      )}
    </div>`;
  }

  private _select(label: string, value: string | null, options: string[], pick: (v: string | null) => void, fmt = presetLabel) {
    return html`<label class="field">
      <span>${label}</span>
      <select @change=${(e: Event) => pick((e.target as HTMLSelectElement).value || null)}>
        <option value="" ?selected=${!value}>Default</option>
        ${options.map((o) => html`<option value=${o} ?selected=${o === value}>${fmt(o)}</option>`)}
      </select>
    </label>`;
  }

  private _upcoming(p: Plan): string {
    const today = this._data!.today;
    const start = parseDate(p.repeat.start || today);
    const t = parseDate(today);
    const out: string[] = [];
    const d = new Date(t);
    for (let i = 0; i < 60 && out.length < 3; i++, d.setDate(d.getDate() + 1)) {
      let due: boolean;
      if (p.repeat.type === "weekly") due = p.repeat.days.includes((d.getDay() + 6) % 7);
      else {
        const diff = Math.round((d.getTime() - start.getTime()) / 86400000);
        due = diff >= 0 && diff % p.repeat.every === 0;
      }
      if (due) out.push(`${WD[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]}`);
    }
    return out.length ? `Next runs: ${out.join(", ")}` : "";
  }

  private _renderEditor(): TemplateResult {
    const p = this._draft!;
    const robots = this._robots;
    const picked = robots.filter((r) => p.robots.includes(r.entry_id));
    const union = (f: (r: ScheduleRobot) => string[]) => [...new Set(picked.flatMap(f))];
    const modes = union((r) => r.modes).sort(byModeOrder);
    const fans = union((r) => r.fan_speeds);
    const water = union((r) => r.water);
    const mops = (r: ScheduleRobot) => r.modes.some((m) => m.includes("mop")) || (!r.modes.length && r.water.length > 0);
    const noMop = picked.filter((r) => !mops(r)).map((r) => r.name);
    const wantsMop = (p.mode.operation_mode ?? "").includes("mop");
    const toggleRobot = (id: string) =>
      this._set((x) => {
        const on = x.robots.includes(id);
        if (on && x.robots.length === 1) return; // a plan needs a robot
        x.robots = on ? x.robots.filter((r) => r !== id) : [...x.robots, id];
        x.robot = x.robots[0];
        x.rooms = x.rooms.filter((r) => x.robots.includes(r.split("/")[0]));
      });
    const services = Object.keys(this.hass!.services?.notify ?? {})
      .filter((s) => s !== "send_message")
      .map((s) => `notify.${s}`)
      .sort();
    const persons = this._persons();
    const chosen = this._planPeople(p);
    const togglePerson = (e: string) => {
      const next = chosen.includes(e) ? chosen.filter((x) => x !== e) : [...chosen, e];
      if (!next.length) return; // someone has to be picked
      // everyone ticked is stored as "everyone", so people added later are included too
      this._set((x) => (x.presence.people = next.length === persons.length ? [] : next.sort()));
    };
    return html`
      ${this._dlgHeader(p.id && !this._createdHere ? "Edit plan" : "New plan", this._saveText())}

      <label class="field">
        <span>Name</span>
        <input .value=${p.name} placeholder="For example: Kitchen, mop" @input=${(e: Event) => this._set((x) => (x.name = (e.target as HTMLInputElement).value))} />
      </label>
      ${robots.length > 1
        ? html`<section>
            <h2>Vacuums</h2>
            <div class="chips">
              ${robots.map((r) => {
                const on = p.robots.includes(r.entry_id);
                return html`<button class="chip ${on ? "on" : ""}" aria-pressed=${on} @click=${() => toggleRobot(r.entry_id)}>
                  <ha-icon icon="mdi:robot-vacuum"></ha-icon>${r.name}
                </button>`;
              })}
            </div>
            ${p.robots.length > 1 ? html`<p class="hint">Each cleans its own rooms. You get one message for all of them.</p>` : nothing}
          </section>`
        : nothing}

      <section>
        <h2>Repeat</h2>
        ${this._seg(
          [
            ["interval", "Every N days"],
            ["weekly", "On weekdays"],
          ],
          p.repeat.type,
          (v) => this._set((x) => (x.repeat.type = v as "interval" | "weekly")),
        )}
        ${p.repeat.type === "interval"
          ? html`<div class="every">
                <span>Every</span>
                <button class="step" aria-label="Fewer days" @click=${() => this._set((x) => (x.repeat.every = Math.max(1, x.repeat.every - 1)))}>−</button>
                <span class="count">${p.repeat.every}</span>
                <button class="step" aria-label="More days" @click=${() => this._set((x) => (x.repeat.every = Math.min(60, x.repeat.every + 1)))}>+</button>
                <span>${p.repeat.every === 1 ? "day" : "days"}, starting</span>
                <input
                  type="date"
                  .value=${p.repeat.start ?? this._data!.today}
                  @change=${(e: Event) => this._set((x) => (x.repeat.start = (e.target as HTMLInputElement).value || null))}
                />
              </div>
              <p class="hint">Any weekday. ${this._upcoming(p)}</p>
              ${this._switchRow(
                `If a run is moved, count the next ${p.repeat.every} days from when it actually ran`,
                p.repeat.from_last_run,
                (v) => this._set((x) => (x.repeat.from_last_run = v)),
              )}`
          : html`<div class="weekdays">
              ${WD.map((w, i) => {
                const on = p.repeat.days.includes(i);
                return html`<button
                  class=${on ? "on" : ""}
                  aria-pressed=${on}
                  @click=${() =>
                    this._set((x) => (x.repeat.days = on ? x.repeat.days.filter((d) => d !== i) : [...x.repeat.days, i].sort()))}
                >
                  ${w}
                </button>`;
              })}
            </div>`}
      </section>

      <section>
        <h2>Rooms</h2>
        <div class="chips">
          <button class="chip ${p.rooms.length ? "" : "on"}" aria-pressed=${!p.rooms.length} @click=${() => this._set((x) => (x.rooms = []))}>
            Whole home
          </button>
        </div>
        ${picked.map((robot) => {
          const rooms = Object.entries(robot.rooms).sort((a, b) => a[1].localeCompare(b[1]));
          return html`${picked.length > 1 ? html`<div class="sub-title">${robot.name}</div>` : nothing}
            <div class="chips">
              ${rooms.map(([seg, name]) => {
                const id = `${robot.entry_id}/${seg}`;
                const i = p.rooms.indexOf(id);
                return html`<button
                  class="chip ${i >= 0 ? "on" : ""}"
                  aria-pressed=${i >= 0}
                  @click=${() => this._set((x) => (x.rooms = i >= 0 ? x.rooms.filter((r) => r !== id) : [...x.rooms, id]))}
                >
                  ${i >= 0 && p.rooms.length > 1 ? html`<span class="order">${i + 1}</span>` : nothing}${name}
                </button>`;
              })}
            </div>`;
        })}
        ${!p.rooms.length && picked.length > 1 ? html`<p class="hint">Each robot cleans all of its own rooms.</p>` : nothing}
        ${p.rooms.length > 1 ? html`<p class="hint">Cleaned in the order you picked them.</p>` : nothing}
      </section>

      <section>
        <h2>How</h2>
        ${modes.length
          ? html`<div class="seg modes">
              ${modes.map((m) => {
                const on = m === p.mode.operation_mode;
                return html`<button class=${on ? "on" : ""} aria-pressed=${on} @click=${() => this._set((x) => (x.mode.operation_mode = m))}>
                  ${modeLabel(m)}
                </button>`;
              })}
            </div>`
          : nothing}
        ${wantsMop && noMop.length
          ? html`<p class="hint">
              ${noMop.join(" and ")} can't mop, so
              ${p.mode.operation_mode === "mop" ? "it sits this one out" : "it vacuums only"}. The calendar notes it.
            </p>`
          : nothing}
        ${this._switchRow(
          "Skip rooms another plan already cleans that day",
          p.skip_overlap,
          (v) => this._set((x) => (x.skip_overlap = v)),
          "When the other plan does at least the same, like a whole-home mop on the day of a kitchen mop",
        )}
        <div class="three">
          ${fans.length
            ? this._select("Suction", p.mode.fan_speed, fans, (v) => this._set((x) => (x.mode.fan_speed = v)))
            : nothing}
          ${water.length && p.mode.operation_mode !== "vacuum"
            ? this._select("Water", p.mode.water_usage, water, (v) => this._set((x) => (x.mode.water_usage = v)))
            : nothing}
          <label class="field">
            <span>Passes</span>
            <select @change=${(e: Event) => this._set((x) => (x.mode.iterations = Number((e.target as HTMLSelectElement).value)))}>
              ${[1, 2, 3].map((n) => html`<option value=${n} ?selected=${n === p.mode.iterations}>${n}×</option>`)}
            </select>
          </label>
        </div>
      </section>

      <section>
        <h2>When</h2>
        <div class="two">
          <label class="field">
            <span>Earliest start</span>
            <input type="time" .value=${p.window.start} @change=${(e: Event) => this._set((x) => (x.window.start = (e.target as HTMLInputElement).value || "00:00"))} />
          </label>
          <label class="field">
            <span>Latest start</span>
            <input type="time" .value=${p.window.end} @change=${(e: Event) => this._set((x) => (x.window.end = (e.target as HTMLInputElement).value || "23:59"))} />
          </label>
        </div>
      </section>

      <section>
        <h2>People at home</h2>
        ${this._switchRow("Clean only when none of these people are home", p.presence.only_when_away, (v) =>
          this._set((x) => (x.presence.only_when_away = v)),
        )}
        ${p.presence.only_when_away
          ? html`${persons.length
                ? html`<div class="chips">
                      ${persons.map((e) => {
                        const st = this.hass!.states[e];
                        const on = chosen.includes(e);
                        return html`<button class="chip ${on ? "on" : ""}" aria-pressed=${on} @click=${() => togglePerson(e)}>
                          ${String(st?.attributes.friendly_name ?? e)} · ${st?.state === "home" ? "home" : "away"}
                        </button>`;
                      })}
                    </div>
                    <p class="hint">
                      ${p.presence.people?.length
                        ? "It waits until all the people picked here are away."
                        : "Everyone is picked, also people you add to Home Assistant later."}
                    </p>`
                : html`<p class="hint">No people in Home Assistant yet. Add them under Settings → People.</p>`}
              <div class="sub-title">If someone comes home while it cleans</div>
              <div class="radios">
                ${ON_RETURN.map(([v, title, sub]) => {
                  const on = p.presence.on_return === v;
                  return html`<button class="radio ${on ? "on" : ""}" aria-pressed=${on} @click=${() => this._set((x) => (x.presence.on_return = v))}>
                    <span class="ring"><span></span></span>
                    <span class="grow"><b>${title}</b><small>${sub}</small></span>
                  </button>`;
                })}
              </div>
              <label class="field">
                <span>If the house is never empty before the latest start</span>
                <select @change=${(e: Event) => this._set((x) => (x.presence.if_never_empty = (e.target as HTMLSelectElement).value))}>
                  ${[
                    ["tomorrow", "Try again tomorrow"],
                    ["run_anyway", "Clean anyway at the latest start"],
                    ["skip", "Skip this run"],
                  ].map(([v, l]) => html`<option value=${v} ?selected=${v === p.presence.if_never_empty}>${l}</option>`)}
                </select>
              </label>`
          : nothing}
      </section>

      <section>
        <h2>Notifications</h2>
        ${NOTIFY.map(([key, title, sub]) => this._renderNotify(key, title, sub, p.notify[key], services))}
        <p class="hint">
          {robot}, {task} (vacuum, mop, vacuum and mop…), {rooms}, {plan}, {area} and {time} are filled in.
        </p>
      </section>

      ${this._draftErr ? html`<div class="err">${this._draftErr}</div>` : nothing}
      <div class="actions">
        ${!p.id
          ? html`<button class="outline" @click=${() => this._close()}>Cancel</button>
              <span class="grow"></span>
              <button class="primary" ?disabled=${this._saveState === "saving"} @click=${() => this._add()}>Add plan</button>`
          : html`${this._createdHere
                ? html`<button class="danger" @click=${() => this._delete()}>Discard</button>`
                : html`<button class="danger" @click=${() => this._delete()}>${this._confirmDelete ? "Tap again to delete" : "Delete"}</button>`}
              <span class="grow"></span>
              <button class="primary" @click=${() => this._close()}>Done</button>`}
      </div>
    `;
  }

  private _renderNotify(key: keyof Plan["notify"], title: string, sub: string, cfg: NotifyCfg, services: string[]) {
    const set = (mut: (c: NotifyCfg) => void) => this._set((x) => mut(x.notify[key]));
    return html`<div class="notify">
      ${this._switchRow(title, cfg.enabled, (v) => set((c) => (c.enabled = v)), key === "reminder" && cfg.enabled ? undefined : sub)}
      ${cfg.enabled
        ? html`${key === "reminder"
              ? html`<label class="field inline">
                  <span>Send at</span>
                  <input type="time" .value=${cfg.time ?? "07:30"} @change=${(e: Event) => set((c) => (c.time = (e.target as HTMLInputElement).value))} />
                </label>`
              : nothing}
            <input aria-label="Message" .value=${cfg.message} @input=${(e: Event) => set((c) => (c.message = (e.target as HTMLInputElement).value))} />
            <div class="chips">
              <span class="hint">Send to</span>
              ${services.length
                ? services.map((s) => {
                    const on = cfg.to.includes(s);
                    return html`<button class="chip ${on ? "on" : ""}" aria-pressed=${on} @click=${() => set((c) => (c.to = on ? c.to.filter((t) => t !== s) : [...c.to, s]))}>
                      ${serviceLabel(s)}
                    </button>`;
                  })
                : html`<span class="hint">No notify services found. Install the Home Assistant app on your phone.</span>`}
            </div>`
        : nothing}
    </div>`;
  }

  static styles = css`
    :host {
      --mvh-fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      --mvh-fill-2: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      --mvh-outline: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
      --mvh-on-primary: var(--text-primary-color, #fff);
      --mvh-soft: color-mix(in srgb, var(--primary-color) 16%, transparent);
      --mvh-warn: var(--warning-color, #ffa600);
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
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
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--mvh-soft);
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
    }
    .square {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 0;
      background: var(--mvh-fill);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }
    .square:hover {
      background: var(--mvh-fill-2);
    }
    .auto {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--mvh-fill);
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 4px 12px;
      min-height: 40px;
      box-sizing: border-box;
      transition: background 0.2s, border-color 0.2s;
    }
    .auto.off {
      background: color-mix(in srgb, var(--mvh-warn) 12%, transparent);
      border-color: color-mix(in srgb, var(--mvh-warn) 60%, transparent);
    }
    .auto-text {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      white-space: nowrap;
    }
    .row-title {
      font-size: 14px;
      font-weight: 500;
    }
    .row-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
    }
    button.row-sub.link {
      border: 0;
      background: none;
      font: inherit;
      font-size: 12px;
      color: var(--secondary-text-color);
      padding: 6px 0;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      cursor: pointer;
    }
    button.row-sub.link ha-icon {
      --mdc-icon-size: 16px;
    }
    .resume {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: -6px;
      font-size: 13px;
    }
    .resume label {
      flex: 1;
    }
    input,
    select {
      font: inherit;
      font-size: 14px;
      min-height: 40px;
      box-sizing: border-box;
      border-radius: 8px;
      border: 1px solid var(--mvh-outline);
      background: var(--mvh-fill);
      color: var(--primary-text-color);
      padding: 0 10px;
      color-scheme: light dark;
    }
    select option {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .banner {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      border-radius: 12px;
      padding: 10px 14px;
      --mdc-icon-size: 22px;
    }
    .banner.warn {
      background: color-mix(in srgb, var(--mvh-warn) 14%, transparent);
    }
    .banner.warn ha-icon {
      color: var(--mvh-warn);
    }
    .banner.info {
      background: var(--mvh-soft);
    }
    .banner.info ha-icon {
      color: var(--primary-color);
    }
    .banner-title {
      font-size: 14px;
      font-weight: 500;
    }
    .banner-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 3px;
      line-height: 1.45;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .chip {
      min-height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-sizing: border-box;
    }
    .chip.on {
      background: var(--mvh-soft);
      border-color: var(--primary-color);
    }
    .chip.static {
      cursor: default;
    }
    .order {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-size: 11px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .cal {
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: opacity 0.2s;
    }
    .cal.dim {
      opacity: 0.5;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }
    .wd {
      font-size: 11px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .day {
      min-height: 52px;
      border-radius: 10px;
      border: 2px solid transparent;
      background: var(--mvh-fill);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 0;
    }
    .day.past {
      opacity: 0.7;
    }
    .day.today {
      border-color: var(--mvh-outline);
    }
    .day.today .num {
      font-weight: 700;
    }
    .day.sel {
      background: var(--mvh-soft);
      border-color: var(--primary-color);
    }
    .num {
      font-size: 14px;
      font-weight: 500;
    }
    .marks {
      display: flex;
      gap: 3px;
      height: 11px;
      align-items: center;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      box-sizing: border-box;
      border: 1.5px solid var(--primary-color);
      display: inline-block;
      flex-shrink: 0;
    }
    .dot.big {
      width: 10px;
      height: 10px;
    }
    .dot.pulse {
      animation: pulse 1.4s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        transform: scale(1.5);
        opacity: 0.6;
      }
    }
    .mark-icon {
      --mdc-icon-size: 11px;
      width: 11px;
      height: 11px;
      display: inline-flex;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend > span {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .robot-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      --mdc-icon-size: 13px;
    }
    .item .grow {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .item-name {
      font-size: 13px;
    }
    .item .small {
      margin-left: 4px;
    }
    .dayinfo {
      box-sizing: border-box;
      background: var(--mvh-fill);
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .dayinfo-title {
      font-size: 13px;
      font-weight: 500;
    }
    .item {
      min-height: 40px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }
    .item.muted {
      color: var(--secondary-text-color);
    }
    .st {
      color: var(--secondary-text-color);
      text-align: right;
    }
    .st small {
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .st.bad {
      color: var(--mvh-warn);
    }
    .st.ok {
      color: var(--primary-text-color);
    }
    hr.divider {
      border: 0;
      border-top: 1px solid var(--divider-color, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      margin: 2px 0;
      width: 100%;
    }
    .plans {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .plan {
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 8px 10px 8px 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      transition: opacity 0.2s;
    }
    .plan.dim {
      opacity: 0.6;
    }
    .dot.plan-dot {
      width: 12px;
      height: 12px;
      flex: none;
    }
    .plan-main {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      text-align: left;
      padding: 2px 0;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .plan-name {
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan-rule,
    .plan-next {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      margin-top: 2px;
    }
    .plan-rule {
      color: var(--secondary-text-color);
    }
    .plan-rule span,
    .plan-next .robots {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan-rule ha-icon {
      --mdc-icon-size: 14px;
      flex: none;
    }
    .plan-next .warn {
      color: var(--mvh-warn);
    }
    .plan-next .sep,
    .plan-next .robots {
      color: var(--secondary-text-color);
    }
    .plan-side {
      flex: none;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
    .next {
      font-size: 12px;
    }
    .small {
      min-height: 32px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
      font-size: 12px;
      white-space: nowrap;
    }
    .small.on {
      border-color: var(--primary-color);
      background: var(--mvh-soft);
    }
    .empty {
      border: 1px dashed var(--mvh-outline);
      border-radius: 12px;
      background: transparent;
      min-height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--secondary-text-color);
    }

    /* dialog, the same as the vacuum card's */
    dialog {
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
    dialog[open] {
      animation: dialog-in 0.25s cubic-bezier(0.2, 0, 0, 1);
    }
    dialog.closing {
      animation: dialog-out 0.18s ease-in forwards;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.45);
      animation: fade-in 0.25s ease-out;
    }
    dialog.closing::backdrop {
      animation: fade-out 0.18s ease-in forwards;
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
    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }
    @keyframes fade-out {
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
      padding: 12px 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .dlg-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: -8px;
    }
    .dlg-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
      transition: color 0.2s;
    }
    .dlg-sub.saved {
      color: var(--success-color, #43a047);
    }
    .dlg-sub.error {
      color: var(--error-color, #db4437);
    }
    .dlg-title {
      font-size: 20px;
      font-weight: 500;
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
    section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    h2 {
      margin: 0;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .hint {
      margin: 0;
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.45;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .field > span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .field.inline {
      flex-direction: row;
      align-items: center;
      gap: 10px;
    }
    .field.inline > span {
      font-size: 13px;
      color: inherit;
    }
    .seg {
      display: flex;
      gap: 3px;
      padding: 3px;
      border-radius: 10px;
      background: var(--mvh-fill);
      flex-wrap: wrap;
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
    .seg.modes {
      flex-wrap: nowrap;
    }
    .seg.modes button {
      white-space: normal;
      line-height: 1.15;
      min-height: 44px;
      padding: 4px 6px;
      font-size: 12px;
      min-width: 0;
    }
    .chip ha-icon {
      --mdc-icon-size: 15px;
    }
    .every {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 14px;
    }
    .step {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 1px solid var(--mvh-outline);
      background: var(--mvh-fill);
      font-size: 18px;
    }
    .count {
      min-width: 26px;
      text-align: center;
      font-size: 18px;
      font-weight: 500;
    }
    .weekdays {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 6px;
    }
    .weekdays button {
      min-height: 44px;
      border-radius: 10px;
      border: 0;
      background: var(--mvh-fill);
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      padding: 0;
    }
    .weekdays button.on {
      background: var(--primary-color);
      color: var(--mvh-on-primary);
    }
    .switch-row {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 44px;
      font-size: 14px;
      cursor: pointer;
    }
    .switch-row small {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .two,
    .three {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .watch .chip {
      min-height: 30px;
    }
    .link {
      border: 0;
      background: none;
      color: var(--primary-color);
      font-size: 13px;
      padding: 6px;
    }
    .sub-title {
      font-size: 13px;
      font-weight: 500;
    }
    .radios {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .radio {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      text-align: left;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--mvh-outline);
      background: transparent;
    }
    .radio.on {
      border-color: var(--primary-color);
      background: var(--mvh-soft);
    }
    .radio b {
      display: block;
      font-size: 13px;
      font-weight: 500;
    }
    .radio small {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.4;
      margin-top: 2px;
    }
    .ring {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid var(--secondary-text-color);
      box-sizing: border-box;
      flex-shrink: 0;
      margin-top: 1px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ring span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .radio.on .ring {
      border-color: var(--primary-color);
    }
    .radio.on .ring span {
      background: var(--primary-color);
    }
    .notify {
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--mvh-fill);
      border-radius: 12px;
      padding: 4px 12px 12px;
    }
    .notify:not(:has(input)) {
      padding-bottom: 4px;
    }
    .err {
      color: var(--error-color, #db4437);
      font-size: 13px;
    }
    .actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .actions button {
      min-height: 44px;
      padding: 0 16px;
      border-radius: 10px;
      font-size: 14px;
    }
    .danger {
      border: 0;
      background: transparent;
      color: var(--error-color, #db4437);
      padding: 0 8px !important;
    }
    .outline {
      border: 1px solid var(--mvh-outline);
      background: transparent;
    }
    .primary {
      border: 0;
      background: var(--primary-color);
      color: var(--mvh-on-primary);
      font-weight: 700;
      padding: 0 22px !important;
    }
    @media (max-width: 600px) {
      dialog {
        width: 100vw;
        max-width: 100vw;
        height: 100%;
        max-height: 100%;
        margin: 0;
        border-radius: 0;
      }
      dialog[open] {
        animation: sheet-in 0.3s cubic-bezier(0.2, 0, 0, 1);
      }
      dialog.closing {
        animation: sheet-out 0.22s ease-in forwards;
      }
      .dialog-body {
        padding-top: max(12px, env(safe-area-inset-top));
        padding-bottom: max(24px, env(safe-area-inset-bottom));
        padding-left: max(20px, env(safe-area-inset-left));
        padding-right: max(20px, env(safe-area-inset-right));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      dialog[open],
      dialog.closing,
      dialog::backdrop,
      .dot.pulse {
        animation: none;
      }
    }
  `;
}
