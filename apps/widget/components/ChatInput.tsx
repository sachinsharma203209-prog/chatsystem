import { useState } from "react";

export function ChatInput({ onSubmit }: { onSubmit: (message: string) => void }) {
  const [text, setText] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onSubmit(text.trim());
        setText("");
      }}
    >
      <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Type a message..." />
      <button type="submit">Send</button>
    </form>
  );
}
