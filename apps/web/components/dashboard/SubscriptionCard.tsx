export function SubscriptionCard({ plan, seats, renewsAt }: { plan: string; seats: number; renewsAt: string }) {
  return (
    <section className="card">
      <h3 style={{ marginTop: 0 }}>Subscription</h3>
      <p><strong>{plan}</strong> plan · {seats} seats</p>
      <p style={{ color: "var(--muted)" }}>Renews on {renewsAt}</p>
      <button className="btn">Manage billing</button>
    </section>
  );
}
