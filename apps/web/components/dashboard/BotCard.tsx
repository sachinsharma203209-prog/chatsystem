export function BotCard({ id, name, status = "active" }: { id: string; name: string; status?: string }) {
  return (
    <article className="card">
      <h3 style={{ marginTop: 0 }}>{name}</h3>
      <p style={{ color: "var(--muted)", margin: "6px 0" }}>ID: {id}</p>
      <p style={{ marginBottom: 0 }}>
        Status: <strong style={{ color: status === "active" ? "var(--success)" : "var(--muted)" }}>{status}</strong>
      </p>
    </article>
  );
}
