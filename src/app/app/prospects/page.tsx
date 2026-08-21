"use client";
import React from "react";
import Link from "next/link";
import { Card, Avatar, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Target } from "lucide-react";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { StatePill } from "@/components/ui/StatePill";
import { FilterChipBar } from "@/components/ui/data";
import { useSearch } from "@/components/shell/AppShell";
import { useI18n } from "@/lib/i18n";
import { SIGNALS } from "@/lib/demo-data";

export default function ProspectsPage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const query = useSearch();
  const [band, setBand] = React.useState("all");

  const rows = SIGNALS.filter((s) => {
    const q = query.trim().toLowerCase();
    if (q && ![s.prospect.name, s.prospect.nameAr, s.prospect.company].join(" ").toLowerCase().includes(q))
      return false;
    if (band === "high") return s.score >= 80;
    if (band === "mid") return s.score >= 50 && s.score < 80;
    if (band === "low") return s.score < 50;
    return true;
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">{t.prospects}</h1>
          <p className="mt-1 text-small text-text-muted">
            {ar
              ? "كل عميل محتمل مُقيَّم بمعادلة الملاءمة × الإشارة × التوقيت."
              : "Every prospect scored by FIT × SIGNAL × TIMING."}
          </p>
        </div>
        <Link href="/app/icp">
          <Button variant="secondary" leftIcon={<Target className="h-4 w-4" />}>
            {ar ? "بناء الملف المثالي" : "ICP Builder"}
          </Button>
        </Link>
      </header>

      <FilterChipBar
        filters={[
          { id: "all", label: ar ? "الكل" : "All", count: SIGNALS.length },
          { id: "high", label: ar ? "قوي" : "Strong" },
          { id: "mid", label: ar ? "متوسط" : "Medium" },
          { id: "low", label: ar ? "منخفض" : "Low" },
        ]}
        active={band}
        onChange={setBand}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-start">
            <thead>
              <tr className="border-b border-border bg-bg-subtle text-start">
                {[
                  ar ? "الدرجة" : "Score",
                  ar ? "العميل المحتمل" : "Prospect",
                  ar ? "الشركة" : "Company",
                  ar ? "الإشارة" : "Signal",
                  ar ? "الحالة" : "Status",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-surface-hover" style={{ transitionDuration: "var(--duration-micro)" }}>
                  <td className="px-4 py-3">
                    <ScoreRing score={s.score} size={32} />
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/app/prospects/${s.prospect.id}`} className="flex items-center gap-3 focus-ring">
                      <Avatar name={s.prospect.name} size={32} />
                      <span className="min-w-0">
                        <span className="block truncate text-small font-semibold text-text">
                          {ar ? s.prospect.nameAr : s.prospect.name}
                        </span>
                        <span className="block truncate text-label text-text-muted">
                          {ar ? s.prospect.titleAr : s.prospect.title}
                        </span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-small text-text-muted">{s.prospect.company}</td>
                  <td className="px-4 py-3">
                    <SignalPill type={s.type} locale={locale} />
                  </td>
                  <td className="px-4 py-3">
                    {s.outreach ? <StatePill state={s.outreach} /> : <StatePill state={s.strength} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="p-10 text-center">
            <SectionLabel>{ar ? "لا نتائج" : "No matching prospects"}</SectionLabel>
          </div>
        )}
      </Card>
    </div>
  );
}
