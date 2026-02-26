export default function TrainingPage() {
  return (
    <main className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
      <section className="card">
        <h3 style={{ marginTop: 0 }}>Knowledge sources</h3>
        <ul>
          <li>Website crawler</li>
          <li>Notion / Google Drive import</li>
          <li>PDF and docs upload</li>
        </ul>
      </section>
      <section className="card">
        <h3 style={{ marginTop: 0 }}>Training queue</h3>
        <p style={{ color: "var(--muted)" }}>No jobs pending. Last sync: 2 min ago.</p>
        <button className="btn primary">Start retraining</button>
      </section>
    </main>
  );
}
