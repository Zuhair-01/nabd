"use client";
import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, Pause, Play } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { StatePill } from "@/components/ui/StatePill";
import { Timeline } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { usePersistentState } from "@/lib/usePersistentState";
import { AGENTS } from "@/lib/demo-data";

export default function AgentDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const at = t.agentsPage;

  const seed = AGENTS.find((a) => a.id === id);
  if (!seed) notFound();

  const [state, setState] = usePersistentState(`nabd.agent.${seed.id}.state`, seed.state);

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      <Link href="/app/agents" className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text focus-ring">
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
        {at.back}
      </Link>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h2">{ar ? seed.nameAr : seed.name}</h1>
            <StatePill state={state} />
          </div>
          <p className="mt-1 text-small text-text-muted">{ar ? seed.roleAr : seed.role}</p>
        </div>
        <Button
          variant={state === "active" ? "secondary" : "primary"}
          leftIcon={state === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          onClick={() => setState((s) => (s === "active" ? "paused" : "active"))}
        >
          {state === "active" ? at.pause : at.resume}
        </Button>
      </Card>

      <Card className="p-6">
        <SectionLabel className="mb-3">{ar ? "الوصف" : "Description"}</SectionLabel>
        <p className="text-body leading-relaxed text-text-muted">{ar ? seed.descriptionAr : seed.description}</p>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5 text-center">
          <p className="text-h1 tabular-nums">{seed.runsToday}</p>
          <p className="mt-1 text-label uppercase text-text-muted">{at.runsToday}</p>
        </Card>
        <Card className="p-5 text-center">
          <p className="text-h1 tabular-nums">{seed.successRate}%</p>
          <p className="mt-1 text-label uppercase text-text-muted">{at.successRate}</p>
        </Card>
        <Card className="p-5 text-center">
          <p className="text-h3 tabular-nums">{seed.lastRun}</p>
          <p className="mt-1 text-label uppercase text-text-muted">{at.lastRun}</p>
        </Card>
      </div>

      <Card className="p-6">
        <SectionLabel className="mb-4">{ar ? "النشاط الأخير" : "Recent activity"}</SectionLabel>
        <Timeline
          items={[
            { id: "1", title: ar ? "اكتملت الدورة بنجاح" : "Run completed successfully", meta: seed.lastRun, tone: "action" },
            { id: "2", title: ar ? "تم رصد إشارة جديدة" : "New signal detected", meta: ar ? "قبل ساعة" : "1h ago", tone: "signal" },
            { id: "3", title: ar ? "بدء الدورة" : "Run started", meta: ar ? "قبل ساعتين" : "2h ago", tone: "note" },
          ]}
        />
      </Card>
    </div>
  );
}
