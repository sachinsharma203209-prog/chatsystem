import { useState } from "react";
import { ChatInput } from "./ChatInput";
import { MessageList } from "./MessageList";

export function ChatWindow({ botId }: { botId: string }) {
  const [messages, setMessages] = useState<string[]>([]);

  return (
    <div className="widget-window">
      <MessageList messages={messages} />
      <ChatInput onSubmit={(message) => setMessages((current) => [...current, `[${botId}] ${message}`])} />
    </div>
  );
}
