"use client";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { useSearch } from "@/components/shell/AppShell";
import { useI18n } from "@/lib/i18n";
import { COMPANIES } from "@/lib/demo-data";

export default function CompaniesPage() {
  const { t } = useI18n();
  const ct = t.companiesPage;
  const query = useSearch();

  const rows = COMPANIES.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h1 className="text-h1">{ct.title}</h1>
        <p className="mt-1 text-small text-text-muted">{ct.sub}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((c) => (
          <Card key={c.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-h3">{c.name}</p>
                <p className="mt-0.5 text-small text-text-muted">{c.location}</p>
              </div>
              <ScoreRing score={c.topScore} size={40} />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-small text-text-muted">
              <span>
                {c.signalCount} {ct.signals}
              </span>
              <span>
                {ct.topScore}: <span className="font-semibold tabular-nums text-text">{c.topScore}</span>
              </span>
            </div>
          </Card>
        ))}
      </div>

      {rows.length === 0 && <SectionLabel>—</SectionLabel>}
    </div>
  );
}
