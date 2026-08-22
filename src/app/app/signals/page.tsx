"use client";
import React from "react";
import { Download } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { FilterChipBar } from "@/components/ui/data";
import { useSearch } from "@/components/shell/AppShell";
import type { SignalRow, CompanyRow, SignalType } from "@/lib/db";

type Signal = SignalRow & { company: CompanyRow };

function relativeTime(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(ms / (60 * 60 * 1000));
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

/** Real Signals Library — was entirely lib/demo-data.ts (fake "prospects") until a frontend audit caught it. Same real GET /api/signals the Pulse Feed uses, presented as a filterable/exportable table instead of cards. */
export default function SignalsLibraryPage() {
  const query = useSearch();
  const toast = useToast();
  const [type, setType] = React.useState("all");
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

  const rows = signals
    .filter((s) => {
      const q = query.trim().toLowerCase();
      if (q && !`${s.headline} ${s.company.name} ${s.type}`.toLowerCase().includes(q)) return false;
      if (type !== "all") return s.type === type;
      return true;
    })
    .sort((a, b) => b.score - a.score);

  const types = ["all", "funding", "hiring", "leadership", "news", "tech"];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Signals Library</h1>
          <p className="mt-1 text-small text-text-muted">Browse, search and export every real detected signal.</p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Download className="h-4 w-4" />}
          onClick={() => {
            const csv = ["headline,company,score,type", ...rows.map((r) => `"${r.headline.replace(/"/g, '""')}",${r.company.name},${r.score},${r.type}`)].join("\n");
            const blob = new Blob([csv], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "nabd-signals.csv";
            a.click();
            URL.revokeObjectURL(url);
            toast({ tone: "success", text: `Exported ${rows.length} real signals` });
          }}
        >
          Export
        </Button>
      </header>

      <FilterChipBar
        filters={types.map((t) => ({ id: t, label: t === "all" ? "All" : t }))}
        active={type}
        onChange={setType}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-start">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                {["Score", "Type", "Headline", "Company", "Detected"].map((h) => (
                  <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr><td colSpan={5} className="p-10 text-center text-small text-text-muted">Loading real data…</td></tr>
              ) : rows.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-surface-hover" style={{ transitionDuration: "var(--duration-micro)" }}>
                  <td className="px-4 py-3"><ScoreRing score={s.score} size={32} /></td>
                  <td className="px-4 py-3"><SignalPill type={s.type as SignalType} /></td>
                  <td className="px-4 py-3">
                    <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="line-clamp-1 text-small font-semibold text-text hover:text-secondary focus-ring">
                      {s.headline}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-small text-text-muted">{s.company.name}</td>
                  <td className="px-4 py-3 text-label tabular-nums text-text-muted">{relativeTime(s.detectedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && rows.length === 0 && <div className="p-10 text-center"><SectionLabel>No matching signals</SectionLabel></div>}
      </Card>
    </div>
  );
}
