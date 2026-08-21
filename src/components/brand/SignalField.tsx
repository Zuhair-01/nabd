"use client";
import React from "react";

/**
 * The hero's background graphic: three depth-layered pulse waves, drawn with
 * smooth cubic-bezier curves (not straight zigzag segments), each with a soft
 * glow and its own gradient, plus a slow drifting light wash behind them and
 * one bright traveling pulse head. Replaces the flat sawtooth line — this is
 * meant to read as premium signal/telemetry art, not a placeholder chart.
 */
export function SignalField({ className }: { className?: string }) {
  const id = React.useId();

  const layers = [
    { d: "M-40 210 C 60 210 90 120 170 120 C 260 120 280 240 380 240 C 470 240 500 90 600 90 C 700 90 720 230 820 230 C 910 230 930 150 1040 150 C 1130 150 1160 200 1260 200 C 1350 200 1380 170 1480 170",
      opacity: 0.16, width: 3, dur: "22s", color: `url(#${id}-g1)` },
    { d: "M-40 190 C 80 190 100 90 200 90 C 300 90 320 210 420 210 C 510 210 540 60 640 60 C 730 60 760 190 860 190 C 950 190 980 110 1080 110 C 1170 110 1200 170 1300 170 C 1380 170 1410 140 1480 140",
      opacity: 0.28, width: 2.5, dur: "16s", color: `url(#${id}-g2)` },
    { d: "M-40 170 C 100 170 120 60 220 60 C 320 60 340 180 440 180 C 540 180 560 30 660 30 C 750 30 780 160 880 160 C 970 160 1000 80 1100 80 C 1190 80 1220 140 1320 140 C 1400 140 1430 110 1480 110",
      opacity: 0.55, width: 2, dur: "12s", color: `url(#${id}-g3)` },
  ];

  return (
    <svg
      viewBox="0 0 1440 320"
      className={className}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-g1`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--color-secondary)" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-g2`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0" />
          <stop offset="45%" stopColor="var(--color-secondary)" />
          <stop offset="80%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-g3`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0" />
          <stop offset="40%" stopColor="var(--color-secondary)" />
          <stop offset="75%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-40%" y="-200%" width="180%" height="500%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/*
        No background rect here on purpose: a radial-gradient rect filling the
        whole viewBox created a visible hard-edged rectangle once this SVG's
        aspect ratio (slice-cropped to the container) diverged from the
        viewBox's — it read as a "half-rendered" box behind the wave lines.
        The page's own .marketing-surface wash already provides ambient tone;
        this component draws line art only.
      */}
      {layers.map((l, i) => (
        <path
          key={i}
          d={l.d}
          fill="none"
          stroke={l.color}
          strokeWidth={l.width}
          strokeLinecap="round"
          opacity={l.opacity}
          filter={`url(#${id}-glow)`}
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; -60 0; 0 0"
            dur={l.dur}
            repeatCount="indefinite"
          />
        </path>
      ))}

      {/* one bright pulse head traveling along the front-most wave */}
      <circle r="4" fill="var(--color-accent)" filter={`url(#${id}-glow)`}>
        <animateMotion dur="7s" repeatCount="indefinite" path={layers[2].d} />
      </circle>
    </svg>
  );
}
