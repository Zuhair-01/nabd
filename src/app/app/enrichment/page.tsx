"use client";
import React from "react";
import { RefreshCw } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { StatePill } from "@/components/ui/StatePill";
import { useToast } from "@/components/ui/overlays";
import { SIGNALS } from "@/lib/demo-data";

const PROVIDERS = [
  { name: "Clearbit", state: "active" as const, lastSync: "10m ago" },
  { name: "Apollo", state: "active" as const, lastSync: "22m ago" },
  { name: "LinkedIn Sales Nav", state: "paused" as const, lastSync: "2 days ago" },
];

const FIELDS = [
  { name: "Company size", confidence: 96 },
  { name: "Funding stage", confidence: 91 },
  { name: "Tech stack", confidence: 78 },
  { name: "Direct phone", confidence: 54 },
  { name: "Buying committee", confidence: 41 },
];

export default function EnrichmentPage() {
  const toast = useToast();
  const [running, setRunning] = React.useState<Set<string>>(new Set());

  const runEnrich = (id: string) => {
    setRunning((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setRunning((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      toast({ tone: "success", text: "Enrichment complete" });
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Enrichment Center</h1>
        <p className="mt-1 text-small text-text-muted">Manage data providers and confidence per field.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {PROVIDERS.map((p) => (
          <Card key={p.name} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-small font-bold">{p.name}</p>
              <StatePill state={p.state} />
            </div>
            <p className="mt-2 text-label text-text-muted">Last sync: {p.lastSync}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <SectionLabel className="mb-4">Field confidence</SectionLabel>
        <div className="space-y-3">
          {FIELDS.map((f) => (
            <div key={f.name} className="flex items-center gap-3">
              <span className="w-40 shrink-0 text-small text-text-muted">{f.name}</span>
              <div className="h-1.5 flex-1 rounded-badge bg-border">
                <div
                  className="h-full rounded-badge"
                  style={{
                    width: `${f.confidence}%`,
                    background: f.confidence >= 80 ? "var(--color-score-high)" : f.confidence >= 50 ? "var(--color-score-mid)" : "var(--color-score-low)",
                  }}
                />
              </div>
              <span className="w-10 shrink-0 text-end text-small font-semibold tabular-nums">{f.confidence}%</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <SectionLabel>Enrichment queue</SectionLabel>
        </div>
        <ul className="divide-y divide-border">
          {SIGNALS.slice(0, 4).map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-small font-semibold">{s.prospect.name}</p>
                <p className="text-label text-text-muted">{s.prospect.company}</p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                loading={running.has(s.id)}
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                onClick={() => runEnrich(s.id)}
              >
                Enrich
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
