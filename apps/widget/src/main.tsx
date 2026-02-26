import { createRoot } from "react-dom/client";
import { WidgetApp } from "./WidgetApp";
import "../styles/theme.css";

const scriptTag = document.currentScript as HTMLScriptElement | null;
const botIdFromTag = scriptTag?.dataset.botId ?? "unknown";

const mountId = `chat-widget-root-${botIdFromTag}`;
const existing = document.getElementById(mountId);
const node = existing ?? Object.assign(document.createElement("div"), { id: mountId });
if (!existing) document.body.appendChild(node);

createRoot(node).render(<WidgetApp botId={botIdFromTag} />);
