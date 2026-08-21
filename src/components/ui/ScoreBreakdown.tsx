import { cn } from "@/lib/cn";
import { ScoreRing } from "./ScoreRing";

/** The five factors the NABD score is made of (docs/BRAND.md §7). Order is fixed. */
export const SCORE_FACTORS = [
  "ICP Fit",
  "Signal Strength",
  "Readiness",
  "Relevance",
  "Data Confidence",
] as const;

export type ScoreFactors = Record<(typeof SCORE_FACTORS)[number], number>;

export function ScoreBreakdown({
  score,
  factors,
  className,
}: {
  score: number;
  factors: ScoreFactors;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-6", className)}>
      <div className="flex flex-col items-center gap-1">
        <ScoreRing score={score} size={64} />
        <span className="text-label uppercase text-text-muted">NABD score</span>
      </div>
      <dl className="flex-1 space-y-2">
        {SCORE_FACTORS.map((f) => {
          const v = factors[f];
          return (
            <div key={f} className="flex items-center gap-3">
              <dt className="w-32 shrink-0 text-small text-text-muted">{f}</dt>
              <div className="h-1.5 flex-1 rounded-badge bg-border">
                <div
                  className="h-full rounded-badge"
                  style={{
                    width: `${v}%`,
                    background: v >= 80 ? "var(--color-score-high)" : v >= 50 ? "var(--color-score-mid)" : "var(--color-score-low)",
                    transition: "width var(--duration-complex) var(--ease-nabd)",
                  }}
                />
              </div>
              <dd className="w-8 shrink-0 text-right text-small font-medium tabular-nums">{v}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
