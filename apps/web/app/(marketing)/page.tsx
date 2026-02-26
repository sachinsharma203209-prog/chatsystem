import Link from "next/link";
import { AppShell } from "../../components/layout/AppShell";

export default function MarketingHomePage() {
  return (
    <AppShell title="AI chat infrastructure for SaaS teams">
      <section className="hero">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Build, launch, and scale support bots</h2>
          <p style={{ color: "var(--muted)" }}>
            Manage bots, train on your docs, embed chat widgets, and monitor conversations from one dashboard.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/pricing" className="btn primary">Start free trial</Link>
            <Link href="/bots" className="btn">View dashboard</Link>
          </div>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Why teams pick ChatSystem</h3>
          <ul>
            <li>Multi-workspace and role-based access</li>
            <li>RAG training from docs and website crawling</li>
            <li>Embeddable widget with bot-level routing</li>
            <li>Usage-based billing and seat controls</li>
          </ul>
        </div>
      </section>
    </AppShell>
  );
}
