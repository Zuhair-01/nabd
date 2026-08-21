"use client";
import Link from "next/link";
import { Card } from "@/components/ui/primitives";
import { StatePill } from "@/components/ui/StatePill";
import { useI18n } from "@/lib/i18n";
import { usePersistentState } from "@/lib/usePersistentState";
import { AGENTS, type Agent } from "@/lib/demo-data";

export default function AgentsPage() {
  const { t } = useI18n();
  const at = t.agentsPage;

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h1 className="text-h1">{at.title}</h1>
        <p className="mt-1 text-small text-text-muted">{at.sub}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((a) => (
          <AgentCard key={a.id} agent={a} />
        ))}
      </div>
    </div>
  );
}

/** Its own component so each agent can read its own persisted pause/resume state
 * (the same key the detail page writes) — the list never shows a stale status. */
function AgentCard({ agent }: { agent: Agent }) {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const at = t.agentsPage;
  const [state] = usePersistentState(`nabd.agent.${agent.id}.state`, agent.state);

  return (
    <Link href={`/app/agents/${agent.id}`}>
      <Card interactive className="h-full p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-h3">{ar ? agent.nameAr : agent.name}</p>
            <p className="mt-0.5 text-small text-text-muted">{ar ? agent.roleAr : agent.role}</p>
          </div>
          <StatePill state={state} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
          <div>
            <p className="text-h3 tabular-nums">{agent.runsToday}</p>
            <p className="text-label uppercase text-text-muted">{at.runsToday}</p>
          </div>
          <div>
            <p className="text-h3 tabular-nums">{agent.successRate}%</p>
            <p className="text-label uppercase text-text-muted">{at.successRate}</p>
          </div>
          <div>
            <p className="text-small font-semibold tabular-nums">{agent.lastRun}</p>
            <p className="text-label uppercase text-text-muted">{at.lastRun}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
