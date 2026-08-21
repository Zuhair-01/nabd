"use client";
import Link from "next/link";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { KpiTile } from "@/components/ui/data";
import { CLIENTS } from "@/lib/demo-data";

export default function AgencyDashboardPage() {
  const totalSeats = CLIENTS.reduce((s, c) => s + c.seats, 0);
  const atRisk = CLIENTS.filter((c) => c.health === "at-risk").length;

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Agency Dashboard</h1>
        <p className="mt-1 text-small text-text-muted">One NABD. Every client.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiTile label="Clients" value={String(CLIENTS.length)} hint="active workspaces" />
        <KpiTile label="Total seats" value={String(totalSeats)} hint="across all clients" />
        <KpiTile label="At risk" value={String(atRisk)} deltaTone={atRisk > 0 ? "down" : "up"} hint="usage near limit" />
      </div>

      <Card>
        <div className="flex items-center justify-between border-b border-border p-5">
          <SectionLabel>Clients</SectionLabel>
          <Link href="/app/agency/clients" className="text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">
            Manage all
          </Link>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {CLIENTS.map((c) => (
            <Link key={c.id} href="/app/agency/clients">
              <Card interactive className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-small font-bold">{c.name}</p>
                  <span className={`h-2 w-2 rounded-badge ${c.health === "good" ? "bg-success" : "bg-accent"}`} />
                </div>
                <p className="mt-1 text-label text-text-muted">{c.plan} · {c.seats} seats</p>
                <div className="mt-2 h-1.5 rounded-badge bg-border">
                  <div
                    className="h-full rounded-badge"
                    style={{ width: `${c.usagePct}%`, background: c.usagePct > 85 ? "var(--color-accent)" : "var(--color-secondary)" }}
                  />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
