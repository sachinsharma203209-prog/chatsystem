import { AppShell } from "../../../components/layout/AppShell";

const plans = [
  { name: "Starter", price: "$29", features: ["2 bots", "2k messages/mo", "1 workspace"] },
  { name: "Growth", price: "$99", features: ["10 bots", "30k messages/mo", "team seats"] },
  { name: "Scale", price: "Custom", features: ["Unlimited bots", "SLA", "SSO + audit logs"] }
];

export default function PricingPage() {
  return (
    <AppShell title="Simple pricing for every stage">
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
        {plans.map((plan) => (
          <article key={plan.name} className="card">
            <h3 style={{ marginTop: 0 }}>{plan.name}</h3>
            <p style={{ fontSize: 28, margin: "4px 0" }}>{plan.price}</p>
            <ul>
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <button className="btn primary">Choose {plan.name}</button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
