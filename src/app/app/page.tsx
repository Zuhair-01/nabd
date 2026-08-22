"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Activity, Flame, Gauge, Users } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Donut, KpiTile } from "@/components/ui/data";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import type { SignalRow, CompanyRow, ContactRow, SignalType } from "@/lib/db";

type Signal = SignalRow & { company: CompanyRow };
type Contact = ContactRow & { company: CompanyRow };

const TYPE_COLORS: Record<string, string> = {
  funding: "var(--color-secondary)",
  hiring: "var(--color-accent)",
  leadership: "var(--color-primary)",
  news: "var(--color-border-strong)",
  intent: "var(--color-success)",
  tech: "#6366f1",
  custom: "var(--color-text-muted)",
};

/**
 * Real Overview — was entirely lib/demo-data.ts (fake $2.45M "pipeline
 * impact", fake people) until a frontend audit caught it: the default
 * landing page was actively misrepresenting the state of the real business.
 * Every number here is computed from GET /api/signals + /api/contacts —
 * no invented deltas/sparklines either, since there's no historical
 * snapshot table to compute a real "+10% vs yesterday" from. "Pipeline
 * Impact $" is gone entirely — NABD's real schema has no deal/revenue
 * tracking anywhere, so a dollar figure here would be pure fiction; a real
 * signal-type breakdown donut replaces it instead.
 */
export default function OverviewPage() {
  const [signals, setSignals] = React.useState<Signal[]>([]);
  const [contacts, setContacts] = React.useState<Contact[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    Promise.all([
      fetch("/api/signals").then((r) => r.json()),
      fetch("/api/contacts").then((r) => r.json()),
    ]).then(([s, c]) => {
      setSignals(s.signals ?? []);
      setContacts(c.contacts ?? []);
      setLoading(false);
    });
  }, []);

  const hotCount = signals.filter((s) => s.score >= 70).length;
  const avgScore = signals.length ? Math.round(signals.reduce((sum, s) => sum + s.score, 0) / signals.length) : 0;
  const topSignals = [...signals].sort((a, b) => b.score - a.score).slice(0, 5);
  const recentSignals = [...signals]
    .sort((a, b) => new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime())
    .slice(0, 4);

  const byType = signals.reduce<Record<string, number>>((acc, s) => {
    acc[s.type] = (acc[s.type] ?? 0) + 1;
    return acc;
  }, {});
  const segments = Object.entries(byType).map(([type, value]) => ({
    label: type,
    value,
    color: TYPE_COLORS[type] ?? "var(--color-text-muted)",
  }));

  const kpis = [
    { label: "Real signals", value: String(signals.length), icon: Activity },
    { label: "High score (70+)", value: String(hotCount), icon: Flame },
    { label: "Avg NABD score", value: signals.length ? String(avgScore) : "—", icon: Gauge },
    { label: "Real contacts found", value: String(contacts.length), icon: Users },
  ];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Overview</h1>
          <p className="mt-1 text-small text-text-muted">Real companies, real free news signals, real Hunter.io contacts.</p>
        </div>
        <p className="text-label uppercase tracking-wide text-text-muted">FIT × SIGNAL × TIMING = OPPORTUNITY</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <KpiTile key={k.label} label={k.label} value={loading ? "…" : k.value} icon={<k.icon className="h-4 w-4" />} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-5">
            <SectionLabel>Recent signals</SectionLabel>
            <Link
              href="/app/pulse"
              className="inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
          {loading ? (
            <p className="p-5 text-small text-text-muted">Loading real data…</p>
          ) : recentSignals.length === 0 ? (
            <p className="p-5 text-small text-text-muted">No signals yet — import companies and scan from the Pulse Feed.</p>
          ) : (
            <ul className="divide-y divide-border">
              {recentSignals.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 transition-colors hover:bg-surface-hover focus-ring"
                    style={{ transitionDuration: "var(--duration-micro)" }}
                  >
                    <ScoreRing score={s.score} size={40} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-small font-semibold">
                        {s.company.name}
                        <span className="font-normal text-text-muted"> · {s.headline}</span>
                      </p>
                    </div>
                    <div className="hidden shrink-0 items-center gap-2 sm:flex">
                      <SignalPill type={s.type as SignalType} />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <SectionLabel className="mb-4">Top signals</SectionLabel>
            {topSignals.length === 0 ? (
              <p className="text-small text-text-muted">No real signals yet.</p>
            ) : (
              <ul className="space-y-3">
                {topSignals.map((s) => (
                  <li key={s.id} className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-small font-medium">{s.company.name}</p>
                      <p className="truncate text-label text-text-muted">{s.headline}</p>
                    </div>
                    <span className="text-small font-bold tabular-nums text-text">{s.score}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-5">
            <SectionLabel className="mb-4">Signals by type</SectionLabel>
            {segments.length === 0 ? (
              <p className="text-small text-text-muted">No real signals yet.</p>
            ) : (
              <div className="flex items-center gap-5">
                <Donut segments={segments} centerValue={String(signals.length)} centerLabel="signals" />
                <ul className="space-y-2">
                  {segments.map((s) => (
                    <li key={s.label} className="flex items-center gap-2 text-small capitalize text-text-muted">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-badge" style={{ background: s.color }} aria-hidden="true" />
                      {s.label}
                      <span className="ms-auto font-medium tabular-nums text-text">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
