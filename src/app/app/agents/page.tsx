"use client";
import Link from "next/link";
import { Card } from "@/components/ui/primitives";
import { StatePill } from "@/components/ui/StatePill";
import { useI18n } from "@/lib/i18n";
import { AGENTS } from "@/lib/demo-data";

export default function AgentsPage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const at = t.agentsPage;

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h1 className="text-h1">{at.title}</h1>
        <p className="mt-1 text-small text-text-muted">{at.sub}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((a) => (
          <Link key={a.id} href={`/app/agents/${a.id}`}>
            <Card interactive className="h-full p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-h3">{ar ? a.nameAr : a.name}</p>
                  <p className="mt-0.5 text-small text-text-muted">{ar ? a.roleAr : a.role}</p>
                </div>
                <StatePill state={a.state} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                <div>
                  <p className="text-h3 tabular-nums">{a.runsToday}</p>
                  <p className="text-label uppercase text-text-muted">{at.runsToday}</p>
                </div>
                <div>
                  <p className="text-h3 tabular-nums">{a.successRate}%</p>
                  <p className="text-label uppercase text-text-muted">{at.successRate}</p>
                </div>
                <div>
                  <p className="text-small font-semibold tabular-nums">{a.lastRun}</p>
                  <p className="text-label uppercase text-text-muted">{at.lastRun}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
