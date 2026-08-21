"use client";
import React from "react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { useToast } from "@/components/ui/overlays";
import { SIGNALS } from "@/lib/demo-data";
import { scoreOpportunity } from "@/lib/scoring";
import { ageDaysOf } from "@/lib/age";

/**
 * Weights here are a UI-facing simulation layer: lib/scoring.ts's geometric mean
 * is fixed (that's the "multiplied not averaged" guarantee), but readiness
 * threshold and decay sensitivity are legitimately tunable per team. This page
 * simulates what tightening the readiness bar would do to today's signals.
 */
export default function ScoringRulesPage() {
  const toast = useToast();
  const [readinessThreshold, setReadinessThreshold] = React.useState(50);
  const [decaySensitivity, setDecaySensitivity] = React.useState(1);

  const simulated = SIGNALS.map((s) => {
    const result = scoreOpportunity({
      icpFit: s.factors["ICP Fit"],
      relevance: s.factors.Relevance,
      signalStrength: s.factors["Signal Strength"],
      dataConfidence: s.factors["Data Confidence"],
      readiness: s.factors.Readiness,
      ageDays: ageDaysOf(s.detectedAt) * decaySensitivity,
      type: s.type,
    });
    return { ...s, simulatedScore: result.score, passesReadiness: s.factors.Readiness >= readinessThreshold };
  });

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Scoring Rules</h1>
        <p className="mt-1 text-small text-text-muted">
          FIT × SIGNAL × TIMING is fixed as a geometric mean — a dead axis always collapses the
          score. What you can tune here is the readiness bar and how fast timing decays.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className="space-y-6 p-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <SectionLabel>Minimum readiness to surface</SectionLabel>
              <span className="text-small font-semibold tabular-nums">{readinessThreshold}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={readinessThreshold}
              onChange={(e) => setReadinessThreshold(Number(e.target.value))}
              className="w-full accent-[var(--color-secondary)]"
            />
            <p className="mt-1.5 text-label text-text-muted">
              Signals below this readiness factor are hidden from Pulse Feed, regardless of score.
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <SectionLabel>Decay sensitivity</SectionLabel>
              <span className="text-small font-semibold tabular-nums">{decaySensitivity.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.1}
              value={decaySensitivity}
              onChange={(e) => setDecaySensitivity(Number(e.target.value))}
              className="w-full accent-[var(--color-secondary)]"
            />
            <p className="mt-1.5 text-label text-text-muted">
              Above 1× treats every signal as if it aged faster — useful for teams that need to
              act within hours, not days.
            </p>
          </div>

          <Button onClick={() => toast({ tone: "success", text: "Scoring rules saved" })}>Save rules</Button>
        </Card>

        <Card className="p-5">
          <SectionLabel className="mb-3">Simulation on current signals</SectionLabel>
          <ul className="space-y-3">
            {simulated.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-small font-medium">{s.prospect.name}</p>
                  {!s.passesReadiness && <p className="text-label text-danger">Below readiness bar</p>}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-label tabular-nums text-text-muted">{s.score} →</span>
                  <ScoreRing score={s.simulatedScore} size={24} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
