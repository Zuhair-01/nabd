"use client";
import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { FilterChipBar } from "@/components/ui/data";
import { useSearch } from "@/components/shell/AppShell";
import { useI18n } from "@/lib/i18n";
import { SIGNALS } from "@/lib/demo-data";

export default function SignalsLibraryPage() {
  const { locale } = useI18n();
  const ar = locale === "ar";
  const query = useSearch();
  const toast = useToast();
  const [type, setType] = React.useState("all");

  const rows = SIGNALS.filter((s) => {
    const q = query.trim().toLowerCase();
    if (q && !`${s.prospect.name} ${s.prospect.company} ${s.type}`.toLowerCase().includes(q)) return false;
    if (type !== "all") return s.type === type;
    return true;
  }).sort((a, b) => b.score - a.score);

  const types = ["all", "funding", "hiring", "leadership", "intent", "tech"];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Signals Library</h1>
          <p className="mt-1 text-small text-text-muted">Browse, search and manage every detected signal.</p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Download className="h-4 w-4" />}
          onClick={() => {
            const csv = ["name,company,score,type", ...rows.map((r) => `${r.prospect.name},${r.prospect.company},${r.score},${r.type}`)].join("\n");
            const blob = new Blob([csv], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "nabd-signals.csv";
            a.click();
            URL.revokeObjectURL(url);
            toast({ tone: "success", text: `Exported ${rows.length} signals` });
          }}
        >
          Export
        </Button>
      </header>

      <FilterChipBar
        filters={types.map((t) => ({ id: t, label: t === "all" ? (ar ? "الكل" : "All") : t }))}
        active={type}
        onChange={setType}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-start">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                {["Score", "Type", "Prospect", "Company", "Detected"].map((h) => (
                  <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-surface-hover" style={{ transitionDuration: "var(--duration-micro)" }}>
                  <td className="px-4 py-3"><ScoreRing score={s.score} size={32} /></td>
                  <td className="px-4 py-3"><SignalPill type={s.type} locale={locale} /></td>
                  <td className="px-4 py-3">
                    <Link href={`/app/prospects/${s.prospect.id}`} className="text-small font-semibold text-text hover:text-secondary focus-ring">
                      {ar ? s.prospect.nameAr : s.prospect.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-small text-text-muted">{s.prospect.company}</td>
                  <td className="px-4 py-3 text-label tabular-nums text-text-muted">{s.detectedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && <div className="p-10 text-center"><SectionLabel>No matching signals</SectionLabel></div>}
      </Card>
    </div>
  );
}
