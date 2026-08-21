"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Activity, Flame, Gauge, DollarSign } from "lucide-react";
import { Card, SectionLabel, Avatar } from "@/components/ui/primitives";
import { Donut, KpiTile, Sparkline } from "@/components/ui/data";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { StatePill } from "@/components/ui/StatePill";
import { useI18n } from "@/lib/i18n";
import { KPIS, PIPELINE_SEGMENTS, SIGNALS } from "@/lib/demo-data";

const KPI_ICONS = [Activity, Flame, Gauge, DollarSign];

export default function OverviewPage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const labels = [t.kpis.new, t.kpis.hot, t.kpis.avg, t.kpis.pipeline];
  const hot = [...SIGNALS].sort((a, b) => b.score - a.score).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">{t.overview}</h1>
          <p className="mt-1 text-small text-text-muted">{t.pulseSub}</p>
        </div>
        <p className="text-label uppercase tracking-wide text-text-muted">{t.equation}</p>
      </header>

      {/* KPI row — the board's four canonical numbers */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k, i) => {
          const Icon = KPI_ICONS[i];
          return (
            <div key={k.label} className="relative">
              <KpiTile
                label={labels[i]}
                value={k.value}
                delta={k.delta}
                hint={k.hint}
                icon={<Icon className="h-4 w-4" />}
              />
              <div className="pointer-events-none absolute bottom-4 end-5 opacity-70">
                <Sparkline points={[...k.spark]} width={84} height={28} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pulse digest */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-5">
            <SectionLabel>{t.pulse}</SectionLabel>
            <Link
              href="/app/pulse"
              className="inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring"
            >
              {t.viewAll}
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {SIGNALS.slice(0, 4).map((s) => (
              <li key={s.id}>
                <Link
                  href={`/app/prospects/${s.prospect.id}`}
                  className="flex items-center gap-4 p-4 transition-colors hover:bg-surface-hover focus-ring"
                  style={{ transitionDuration: "var(--duration-micro)" }}
                >
                  <ScoreRing score={s.score} size={40} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-small font-semibold">
                      {ar ? s.prospect.nameAr : s.prospect.name}
                      <span className="font-normal text-text-muted"> · {s.prospect.company}</span>
                    </p>
                    <p className="truncate text-label text-text-muted">
                      {(ar ? s.whyAr : s.why)[0]}
                    </p>
                  </div>
                  <div className="hidden shrink-0 items-center gap-2 sm:flex">
                    <SignalPill type={s.type} locale={locale} />
                    {s.outreach && <StatePill state={s.outreach} />}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-6">
          {/* Hot prospects */}
          <Card className="p-5">
            <SectionLabel className="mb-4">{t.hotProspects}</SectionLabel>
            <ul className="space-y-3">
              {hot.map((s) => (
                <li key={s.id} className="flex items-center gap-3">
                  <Avatar name={s.prospect.name} size={32} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-small font-medium">
                      {ar ? s.prospect.nameAr : s.prospect.name}
                    </p>
                    <p className="truncate text-label text-text-muted">{s.prospect.company}</p>
                  </div>
                  <span className="text-small font-bold tabular-nums text-text">{s.score}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Pipeline summary */}
          <Card className="p-5">
            <SectionLabel className="mb-4">{t.pipelineSummary}</SectionLabel>
            <div className="flex items-center gap-5">
              <Donut segments={PIPELINE_SEGMENTS} centerValue="$2.45M" centerLabel={ar ? "الأثر" : "impact"} />
              <ul className="space-y-2">
                {PIPELINE_SEGMENTS.map((s) => (
                  <li key={s.label} className="flex items-center gap-2 text-small text-text-muted">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-badge"
                      style={{ background: s.color }}
                      aria-hidden="true"
                    />
                    {ar ? s.labelAr : s.label}
                    <span className="ms-auto font-medium tabular-nums text-text">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 border-t border-border pt-4 text-small text-text-muted">
              {ar
                ? "إشارات قوية تستحق المتابعة هذا الربع."
                : "Strong signals worth pursuing this quarter."}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
