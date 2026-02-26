import type { ReactNode } from "react";
import Link from "next/link";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="container">
      <header className="nav">
        <div className="brand">ChatSystem</div>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link href="/pricing">Pricing</Link>
          <Link href="/bots">Dashboard</Link>
          <Link href="/billing" className="btn">Billing</Link>
        </nav>
      </header>
      <main>
        <h1>{title}</h1>
        {children}
      </main>
    </div>
  );
}
