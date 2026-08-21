import { cn } from "@/lib/cn";

/**
 * The NABD graphic motif: long flat runs, sparse sharp peaks, dots at inflections.
 * Brand rule — stroke stays hairline, never neon, never thick. docs/BRAND.md §3.
 */
export function Waveform({
  className,
  color = "currentColor",
  dotColor,
  animate = false,
  width = 640,
}: {
  className?: string;
  color?: string;
  dotColor?: string;
  animate?: boolean;
  width?: number;
}) {
  // Flat baseline broken by three peaks of rising amplitude — the "signal appears" read.
  const d =
    "M0 32 H88 l14 -10 l12 20 l14 -10 H236 l16 -22 l14 44 l16 -22 H420 l18 -30 l16 60 l18 -30 H640";
  const dots: [number, number][] = [
    [102, 22],
    [252, 10],
    [438, 2],
  ];

  return (
    <svg
      viewBox="0 0 640 64"
      width={width}
      height={(width / 640) * 64}
      fill="none"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      <path
        d={d}
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className={animate ? "nabd-trace" : undefined}
      />
      {dots.map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={3} fill={dotColor ?? color} />
      ))}
    </svg>
  );
}
