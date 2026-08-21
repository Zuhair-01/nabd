import { cn } from "@/lib/cn";

export type ScoreSize = 24 | 32 | 40 | 48 | 64;

export function scoreBand(score: number): "high" | "mid" | "low" {
  if (score >= 80) return "high";
  if (score >= 50) return "mid";
  return "low";
}

const bandColor = {
  high: "var(--color-score-high)",
  mid: "var(--color-score-mid)",
  low: "var(--color-score-low)",
} as const;

const fontFor: Record<ScoreSize, string> = {
  24: "text-[10px] font-bold",
  32: "text-[12px] font-bold",
  40: "text-data font-bold",
  48: "text-small font-bold",
  64: "text-h3 font-bold",
};

/** The NABD score. Ring sweeps on mount; band colour is never overridden by callers. */
export function ScoreRing({
  score,
  size = 40,
  className,
}: {
  score: number;
  size?: ScoreSize;
  className?: string;
}) {
  const value = Math.max(0, Math.min(100, Math.round(score)));
  const stroke = size >= 64 ? 4 : size >= 40 ? 3.5 : 2.5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`NABD score ${value} out of 100, ${scoreBand(value)} priority`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={bandColor[scoreBand(value)]}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          style={{ transition: "stroke-dashoffset var(--duration-complex) var(--ease-nabd)" }}
        />
      </svg>
      <span className={cn("absolute inset-0 flex items-center justify-center tabular-nums text-text", fontFor[size])}>
        {value}
      </span>
    </div>
  );
}
