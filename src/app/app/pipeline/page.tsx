"use client";
import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar, Card } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { useI18n } from "@/lib/i18n";
import { usePersistentState } from "@/lib/usePersistentState";
import { SIGNALS, PIPELINE_STAGES, PIPELINE_PLACEMENT, type PipelineStageId } from "@/lib/demo-data";

/**
 * ponytail: stage moves are two buttons, not a drag-and-drop library — this is a
 * five-card demo board. Add dnd-kit when there are enough cards per column that
 * clicking to the exact stage beats dragging.
 */
export default function PipelinePage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const pt = t.pipelinePage;

  const [placement, setPlacement] = usePersistentState<Record<string, PipelineStageId>>("nabd.pipeline.placement", PIPELINE_PLACEMENT);

  const stageOf = (prospectId: string) => placement[prospectId] ?? "qualified";
  const move = (prospectId: string, dir: 1 | -1) => {
    setPlacement((prev) => {
      const idx = PIPELINE_STAGES.findIndex((s) => s.id === stageOf(prospectId));
      const next = PIPELINE_STAGES[idx + dir];
      if (!next) return prev;
      return { ...prev, [prospectId]: next.id };
    });
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h1 className="text-h1">{pt.title}</h1>
        <p className="mt-1 text-small text-text-muted">{pt.sub}</p>
      </header>

      <div className="grid gap-4 overflow-x-auto pb-2 sm:grid-cols-2 xl:grid-cols-4">
        {PIPELINE_STAGES.map((stage, stageIdx) => {
          const cards = SIGNALS.filter((s) => stageOf(s.prospect.id) === stage.id);
          return (
            <div key={stage.id} className="min-w-[260px] space-y-3">
              <div className="flex items-center justify-between px-1">
                <p className="text-label font-bold uppercase text-text-muted">
                  {ar ? stage.labelAr : stage.label}
                </p>
                <span className="text-label tabular-nums text-text-muted">{cards.length}</span>
              </div>
              <div className="space-y-3">
                {cards.map((s) => (
                  <Card key={s.id} className="p-4">
                    <Link href={`/app/prospects/${s.prospect.id}`} className="flex items-center gap-3 focus-ring">
                      <Avatar name={s.prospect.name} size={32} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-small font-semibold">
                          {ar ? s.prospect.nameAr : s.prospect.name}
                        </p>
                        <p className="truncate text-label text-text-muted">{s.prospect.company}</p>
                      </div>
                      <ScoreRing score={s.score} size={24} />
                    </Link>
                    <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                      <button
                        onClick={() => move(s.prospect.id, -1)}
                        disabled={stageIdx === 0}
                        aria-label={pt.movePrev}
                        className="rounded-button p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <ChevronLeft className={cn("h-4 w-4", ar && "rotate-180")} />
                      </button>
                      <button
                        onClick={() => move(s.prospect.id, 1)}
                        disabled={stageIdx === PIPELINE_STAGES.length - 1}
                        aria-label={pt.moveNext}
                        className="rounded-button p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <ChevronRight className={cn("h-4 w-4", ar && "rotate-180")} />
                      </button>
                    </div>
                  </Card>
                ))}
                {cards.length === 0 && (
                  <div className="rounded-card border border-dashed border-border p-6 text-center text-label text-text-muted">
                    —
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
