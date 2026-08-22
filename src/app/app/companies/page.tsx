"use client";
import React from "react";
import { Card, SectionLabel, EmptyState } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { useSearch } from "@/components/shell/AppShell";
import type { SignalRow, CompanyRow } from "@/lib/db";

type Signal = SignalRow & { company: CompanyRow };

/** Real Companies — was entirely lib/demo-data.ts (fake Acme Corp/BetaCorp) until a frontend audit caught it. Aggregates real per-company signal counts and top score from the same GET /api/signals the Pulse Feed already uses. */
export default function CompaniesPage() {
  const query = useSearch();
  const [signals, setSignals] = React.useState<Signal[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/signals")
      .then((r) => r.json())
      .then((d) => {
        setSignals(d.signals ?? []);
        setLoading(false);
      });
  }, []);

  const companies = React.useMemo(() => {
    const byId = new Map<string, { company: CompanyRow; signalCount: number; topScore: number }>();
    for (const s of signals) {
      const existing = byId.get(s.company.id);
      if (existing) {
        existing.signalCount++;
        existing.topScore = Math.max(existing.topScore, s.score);
      } else {
        byId.set(s.company.id, { company: s.company, signalCount: 1, topScore: s.score });
      }
    }
    return Array.from(byId.values()).sort((a, b) => b.topScore - a.topScore);
  }, [signals]);

  const rows = companies.filter((c) => c.company.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h1 className="text-h1">Companies</h1>
        <p className="mt-1 text-small text-text-muted">Every real account with at least one real detected signal.</p>
      </header>

      {loading ? (
        <Card className="p-10 text-center text-small text-text-muted">Loading real data…</Card>
      ) : rows.length === 0 ? (
        <EmptyState
          title="No companies yet"
          description="Import real companies and scan for signals from the Pulse Feed."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ company, signalCount, topScore }) => (
            <Card key={company.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-h3">{company.name}</p>
                  <p className="mt-0.5 text-small text-text-muted">{company.location ?? company.domain}</p>
                </div>
                <ScoreRing score={topScore} size={40} />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-small text-text-muted">
                <span>{signalCount} signal{signalCount === 1 ? "" : "s"}</span>
                <span>
                  Top score: <span className="font-semibold tabular-nums text-text">{topScore}</span>
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!loading && rows.length === 0 && companies.length > 0 && <SectionLabel>No matches</SectionLabel>}
    </div>
  );
}
