import { SubscriptionCard } from "../../../components/dashboard/SubscriptionCard";

export default function BillingPage() {
  return (
    <main className="grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Billing & Subscription</h2>
        <p style={{ color: "var(--muted)" }}>Manage payment method, invoices, and subscription seats.</p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th align="left">Invoice</th><th align="left">Date</th><th align="left">Amount</th><th align="left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>INV-2408</td><td>2026-08-01</td><td>$99.00</td><td>Paid</td></tr>
            <tr><td>INV-2407</td><td>2026-07-01</td><td>$99.00</td><td>Paid</td></tr>
          </tbody>
        </table>
      </section>
      <SubscriptionCard plan="Growth" seats={8} renewsAt="Aug 30, 2026" />
    </main>
  );
}
