"use client";
import React from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Tabs, Sparkline, Donut } from "@/components/ui/data";
import { KPIS, SIGNAL_TYPE_BREAKDOWN, OUTREACH_FUNNEL, PIPELINE_SEGMENTS, SCORE_TREND } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";

export default function AnalyticsPage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const at = t.analyticsPage;
  const [tab, setTab] = React.useState("overview");

  const maxFunnel = Math.max(...OUTREACH_FUNNEL.map((f) => f.value));

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">{at.title}</h1>
          <p className="mt-1 text-small text-text-muted">{at.sub}</p>
        </div>
        <Link href="/app/scoring">
          <Button variant="secondary" leftIcon={<SlidersHorizontal className="h-4 w-4" />}>
            {ar ? "قواعد التقييم" : "Scoring Rules"}
          </Button>
        </Link>
      </header>

      <Tabs
        tabs={[
          { id: "overview", label: at.tabs.overview },
          { id: "signals", label: at.tabs.signals },
          { id: "outreach", label: at.tabs.outreach },
          { id: "pipeline", label: at.tabs.pipeline },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <SectionLabel className="mb-4">{at.scoreTrend}</SectionLabel>
            <div className="flex items-end justify-between gap-6">
              <p className="text-display tabular-nums">{KPIS[2].value}</p>
              <Sparkline points={SCORE_TREND} width={220} height={64} />
            </div>
          </Card>
          <Card className="p-6">
            <SectionLabel className="mb-4">{at.signalMix}</SectionLabel>
            <div className="flex items-center gap-6">
              <Donut segments={SIGNAL_TYPE_BREAKDOWN} centerValue={String(SIGNAL_TYPE_BREAKDOWN.reduce((s, x) => s + x.value, 0))} centerLabel={ar ? "المجموع" : "total"} />
              <ul className="space-y-1.5">
                {SIGNAL_TYPE_BREAKDOWN.map((s) => (
                  <li key={s.label} className="flex items-center gap-2 text-small text-text-muted">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-badge" style={{ background: s.color }} aria-hidden="true" />
                    {ar ? s.labelAr : s.label}
                    <span className="ms-auto font-medium tabular-nums text-text">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      )}

      {tab === "signals" && (
        <Card className="p-6">
          <SectionLabel className="mb-4">{at.signalMix}</SectionLabel>
          <div className="space-y-3">
            {SIGNAL_TYPE_BREAKDOWN.map((s) => {
              const total = SIGNAL_TYPE_BREAKDOWN.reduce((sum, x) => sum + x.value, 0);
              return (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-small text-text-muted">{ar ? s.labelAr : s.label}</span>
                  <div className="h-2.5 flex-1 rounded-badge bg-border">
                    <div className="h-full rounded-badge" style={{ width: `${(s.value / total) * 100}%`, background: s.color }} />
                  </div>
                  <span className="w-8 shrink-0 text-end text-small font-semibold tabular-nums">{s.value}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {tab === "outreach" && (
        <Card className="p-6">
          <SectionLabel className="mb-4">{at.funnel}</SectionLabel>
          <div className="space-y-3">
            {OUTREACH_FUNNEL.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-small text-text-muted">{ar ? f.labelAr : f.label}</span>
                <div className="h-8 flex-1 rounded-button bg-border">
                  <div
                    className="flex h-full items-center rounded-button bg-secondary px-3 text-label font-semibold text-white"
                    style={{ width: `${(f.value / maxFunnel) * 100}%` }}
                  >
                    {f.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "pipeline" && (
        <Card className="p-6">
          <SectionLabel className="mb-4">{at.stageValue}</SectionLabel>
          <div className="flex items-center gap-6">
            <Donut segments={PIPELINE_SEGMENTS} centerValue="$2.45M" centerLabel={ar ? "الأثر" : "impact"} />
            <ul className="space-y-1.5">
              {PIPELINE_SEGMENTS.map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-small text-text-muted">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-badge" style={{ background: s.color }} aria-hidden="true" />
                  {ar ? s.labelAr : s.label}
                  <span className="ms-auto font-medium tabular-nums text-text">{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}
    </div>
  );
}
