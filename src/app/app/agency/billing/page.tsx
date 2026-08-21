"use client";
import React from "react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/overlays";
import { Button } from "@/components/ui/Button";
import { CLIENTS } from "@/lib/demo-data";

export default function AgencyBillingPage() {
  const toast = useToast();
  const [extraSeats, setExtraSeats] = React.useState(0);
  const totalSeats = CLIENTS.reduce((s, c) => s + c.seats, 0) + extraSeats;
  const usedPct = Math.round(CLIENTS.reduce((s, c) => s + c.usagePct, 0) / CLIENTS.length);

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      <header>
        <h1 className="text-h1">Agency Billing & Usage</h1>
        <p className="mt-1 text-small text-text-muted">Plan, seats and usage rolled up across every client.</p>
      </header>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <p className="text-h3">Agency plan</p>
          <p className="text-small text-text-muted">{totalSeats} seats across {CLIENTS.length} clients</p>
        </div>
        <Button onClick={() => { setExtraSeats((n) => n + 5); toast({ tone: "success", text: "5 seats added — $95/mo" }); }}>Buy seats</Button>
      </Card>

      <Card className="p-6">
        <SectionLabel className="mb-3">Average usage</SectionLabel>
        <div className="h-3 rounded-badge bg-border">
          <div className="h-full rounded-badge bg-secondary" style={{ width: `${usedPct}%` }} />
        </div>
        <p className="mt-2 text-small text-text-muted">{usedPct}% of quota used, averaged across clients.</p>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-border p-5"><SectionLabel>Invoices</SectionLabel></div>
        <ul className="divide-y divide-border">
          {["2026-08-01", "2026-07-01", "2026-06-01"].map((date) => (
            <li key={date} className="flex items-center justify-between p-4">
              <span className="text-small tabular-nums text-text-muted">{date}</span>
              <span className="text-small font-semibold tabular-nums">$1,240.00</span>
              <button onClick={() => toast({ tone: "info", text: "Invoice PDF downloading…" })} className="text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">Download</button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
