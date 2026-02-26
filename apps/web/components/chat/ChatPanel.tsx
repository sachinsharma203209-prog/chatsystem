export function ChatPanel() {
  return (
    <section className="card">
      <h3 style={{ marginTop: 0 }}>Live Chat Preview</h3>
      <p style={{ color: "var(--muted)" }}>User: How do I reset my password?</p>
      <p><strong>Bot:</strong> Go to Settings → Security and choose “Reset password”.</p>
    </section>
  );
}
