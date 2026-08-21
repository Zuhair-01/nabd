/**
 * The NABD score — FIT × SIGNAL × TIMING = OPPORTUNITY.
 *
 * The equation is multiplicative on purpose: a perfect ICP fit with a stale signal
 * is not an opportunity, and neither is a hot signal at a company you cannot sell to.
 * A zero on any axis must collapse the score, which an average would not do.
 *
 * The five displayed factors (docs/BRAND.md §7) map onto the three axes:
 *   FIT    = ICP Fit, Relevance
 *   SIGNAL = Signal Strength, Data Confidence
 *   TIMING = Readiness, plus decay from the signal's age
 */
import type { ScoreFactors } from "@/components/ui/ScoreBreakdown";

export type Axis = "fit" | "signal" | "timing";

/** How fast each signal type goes cold, in days to half-value. */
export const HALF_LIFE_DAYS: Record<string, number> = {
  funding: 45,
  leadership: 30,
  hiring: 21,
  intent: 7,
  tech: 30,
  news: 14,
  custom: 21,
};

export type ScoreInput = {
  /** 0-100, how well the account matches the ICP definition */
  icpFit: number;
  /** 0-100, how relevant this signal is to what you sell */
  relevance: number;
  /** 0-100, raw strength of the detected signal */
  signalStrength: number;
  /** 0-100, how many independent sources corroborate it */
  dataConfidence: number;
  /** 0-100, buying-committee readiness (budget, authority, stated need) */
  readiness: number;
  /** age of the signal in days */
  ageDays: number;
  /** signal type, drives the decay curve */
  type?: string;
};

export type ScoreResult = {
  score: number;
  axes: Record<Axis, number>;
  factors: ScoreFactors;
  /** the single weakest axis — what the UI should tell the user to fix */
  weakest: Axis;
  decay: number;
};

const clamp = (n: number) => Math.max(0, Math.min(100, n));
const mean = (...n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;

/** Exponential decay: value halves every `halfLife` days. */
export function timeDecay(ageDays: number, type = "custom"): number {
  const halfLife = HALF_LIFE_DAYS[type] ?? HALF_LIFE_DAYS.custom;
  return Math.pow(0.5, Math.max(0, ageDays) / halfLife);
}

export function scoreOpportunity(input: ScoreInput): ScoreResult {
  const fit = clamp(mean(input.icpFit, input.relevance));
  const signal = clamp(mean(input.signalStrength, input.dataConfidence));
  const decay = timeDecay(input.ageDays, input.type);
  // Timing is readiness eroded by how stale the signal is.
  const timing = clamp(input.readiness * decay);

  // Geometric mean of the three axes: any axis near zero drags the whole score down,
  // but the result still reads on the same 0-100 scale as the inputs.
  const score = Math.round(Math.cbrt((fit / 100) * (signal / 100) * (timing / 100)) * 100);

  const axes: Record<Axis, number> = {
    fit: Math.round(fit),
    signal: Math.round(signal),
    timing: Math.round(timing),
  };
  const weakest = (Object.keys(axes) as Axis[]).reduce((a, b) => (axes[a] <= axes[b] ? a : b));

  return {
    score: clamp(score),
    axes,
    weakest,
    decay,
    factors: {
      "ICP Fit": Math.round(clamp(input.icpFit)),
      "Signal Strength": Math.round(clamp(input.signalStrength)),
      Readiness: Math.round(clamp(input.readiness)),
      Relevance: Math.round(clamp(input.relevance)),
      "Data Confidence": Math.round(clamp(input.dataConfidence)),
    },
  };
}

/** What the UI says when it explains the weakest axis. */
export const AXIS_ADVICE: Record<Axis, string> = {
  fit: "Fit is the limiter — confirm this account is inside the ICP before spending a touch on it.",
  signal: "The signal is thin — enrich for a second source before you act on it.",
  timing: "Timing is the limiter — the signal is going cold, reach out today or re-score later.",
};
