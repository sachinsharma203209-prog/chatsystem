export function MessageList({ messages }: { messages: string[] }) {
  if (messages.length === 0) return <div className="widget-empty">No messages yet</div>;
  return (
    <ul>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}
