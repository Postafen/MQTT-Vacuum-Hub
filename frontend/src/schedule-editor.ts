import { LitElement, html } from "lit";
import type { Hass, RobotInfo } from "./types";
import type { ScheduleCardConfig } from "./schedule-types";

const LABELS: Record<string, string> = {
  title: "Title (optional)",
  robots: "Vacuums (none picked = all)",
  weeks: "Weeks in the calendar",
};

export class MqttScheduleCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _robots: { state: true },
  };

  hass?: Hass;
  private _config?: ScheduleCardConfig;
  private _robots: RobotInfo[] = [];
  private _loaded = false;

  setConfig(config: ScheduleCardConfig) {
    this._config = config;
  }

  protected updated() {
    if (this.hass && !this._loaded) {
      this._loaded = true;
      this.hass
        .callWS<RobotInfo[]>({ type: "mqtt_vacuum_hub/robots" })
        .then((r) => (this._robots = r))
        .catch(() => (this._robots = []));
    }
  }

  protected render() {
    if (!this.hass || !this._config) return html``;
    const schema = [
      { name: "title", selector: { text: {} } },
      {
        name: "robots",
        selector: {
          select: {
            multiple: true,
            mode: "list",
            options: this._robots.map((r) => ({ value: r.entry_id, label: r.name })),
          },
        },
      },
      { name: "weeks", selector: { number: { min: 1, max: 6, mode: "slider" } } },
    ];
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ weeks: 3, ...this._config }}
        .schema=${schema}
        .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
        @value-changed=${(e: CustomEvent) => {
          const config = { ...this._config, ...e.detail.value };
          if (!config.robots?.length) delete config.robots;
          if (!config.title) delete config.title;
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
        }}
      ></ha-form>
    `;
  }
}
