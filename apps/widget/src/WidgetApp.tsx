import { ChatWindow } from "../components/ChatWindow";

export function WidgetApp({ botId }: { botId: string }) {
  return <ChatWindow botId={botId} />;
}
