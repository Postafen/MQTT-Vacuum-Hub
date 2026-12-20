import { LitElement, html, css } from "lit";
import type { Hass, RobotInfo, VacuumCardConfig } from "./types";

export class MqttVacuumCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _robots: { state: true },
  };

  hass?: Hass;
  private _config?: VacuumCardConfig;
  private _robots: RobotInfo[] = [];
  private _loaded = false;

  setConfig(config: VacuumCardConfig) {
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
      {
        name: "robot",
        selector: {
          select: {
            mode: "dropdown",
            options: this._robots.map((r) => ({ value: r.entry_id, label: r.name })),
          },
        },
      },
      { name: "title", selector: { text: {} } },
    ];
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${schema}
        .computeLabel=${(s: { name: string }) => (s.name === "robot" ? "Robot" : "Title (optional)")}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length === 0
        ? html`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`
        : ""}
    `;
  }

  private _changed(ev: CustomEvent) {
    const config = { ...ev.detail.value } as VacuumCardConfig;
    if (!config.title) delete config.title;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  static styles = css`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;
}
