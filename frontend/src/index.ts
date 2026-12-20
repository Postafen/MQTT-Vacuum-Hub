import { MqttVacuumCard } from "./vacuum-card";
import { MqttVacuumCardEditor } from "./editor";
import { MqttScheduleCard } from "./schedule-card";
import { MqttScheduleCardEditor } from "./schedule-editor";

const VERSION = "0.1.0";

if (!customElements.get("mqtt-vacuum-card")) customElements.define("mqtt-vacuum-card", MqttVacuumCard);
if (!customElements.get("mqtt-vacuum-card-editor"))
  customElements.define("mqtt-vacuum-card-editor", MqttVacuumCardEditor);

if (!customElements.get("mqtt-schedule-card")) customElements.define("mqtt-schedule-card", MqttScheduleCard);
if (!customElements.get("mqtt-schedule-card-editor"))
  customElements.define("mqtt-schedule-card-editor", MqttScheduleCardEditor);

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === "mqtt-vacuum-card")) {
  w.customCards.push({
    type: "mqtt-vacuum-card",
    name: "MQTT Vacuum card",
    description: "Live map of a Valetudo robot: tap rooms to clean them.",
    preview: false,
    documentationURL: "https://github.com/Postafen/MQTT-Vacuum-Hub",
  });
}
if (!w.customCards.some((c) => c.type === "mqtt-schedule-card")) {
  w.customCards.push({
    type: "mqtt-schedule-card",
    name: "MQTT Vacuum schedule",
    description: "Cleaning plans for your vacuums: calendar, presence rules and notifications.",
    preview: false,
    documentationURL: "https://github.com/Postafen/MQTT-Vacuum-Hub",
  });
}

console.info(`%c MQTT-VACUUM-HUB %c ${VERSION} `, "color:#fff;background:#03a9f4;font-weight:700", "");
