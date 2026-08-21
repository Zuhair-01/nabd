"use client";
import React from "react";
import { cn } from "@/lib/cn";
import { Card } from "./primitives";

/* ── KPI tile (dashboard overview row) ──────────────────────────────────── */
export function KpiTile({
  label,
  value,
  delta,
  deltaTone = "up",
  hint,
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "flat";
  hint?: string;
  icon?: React.ReactNode;
}) {
  const tone =
    deltaTone === "up" ? "text-success" : deltaTone === "down" ? "text-danger" : "text-text-muted";
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-label font-bold uppercase text-text-muted">{label}</p>
        {icon && <span className="text-text-muted">{icon}</span>}
      </div>
      <p className="text-h1 tabular-nums">{value}</p>
      {(delta || hint) && (
        <p className="mt-1 text-small">
          {delta && <span className={cn("font-semibold tabular-nums", tone)}>{delta}</span>}
          {hint && <span className="text-text-muted"> {hint}</span>}
        </p>
      )}
    </Card>
  );
}

/* ── Donut (pipeline summary) ───────────────────────────────────────────── */
export function Donut({
  segments,
  size = 132,
  centerLabel,
  centerValue,
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        role="img"
        aria-label={segments.map((s) => s.label + " " + s.value).join(", ")}
      >
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={stroke} />
        {segments.map((s) => {
          const len = (s.value / total) * c;
          const el = (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={len + " " + (c - len)}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute text-center">
        {centerValue && <p className="text-h3 tabular-nums leading-tight">{centerValue}</p>}
        {centerLabel && <p className="text-label uppercase text-text-muted">{centerLabel}</p>}
      </div>
    </div>
  );
}

/* ── Sparkline ──────────────────────────────────────────────────────────── */
export function Sparkline({
  points,
  width = 120,
  height = 36,
  color = "var(--color-secondary)",
}: {
  points: number[];
  width?: number;
  height?: number;
  color?: string;
}) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / span) * (height - 4) - 2;
      return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    })
    .join(" ");
  return (
    <svg width={width} height={height} fill="none" aria-hidden="true">
      <path d={d} stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Tabs ───────────────────────────────────────────────────────────────── */
export function Tabs({
  tabs,
  active,
  onChange,
  className,
}: {
  tabs: { id: string; label: string; count?: number }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-1 border-b border-border", className)} role="tablist">
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(t.id)}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 text-small font-semibold transition-colors ease-nabd focus-ring",
              on ? "border-secondary text-text" : "border-transparent text-text-muted hover:text-text"
            )}
            style={{ transitionDuration: "var(--duration-micro)" }}
          >
            {t.label}
            {typeof t.count === "number" && (
              <span className="ms-2 rounded-badge bg-surface-hover px-1.5 py-0.5 text-label tabular-nums text-text-muted">
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Filter chips ───────────────────────────────────────────────────────── */
export function FilterChipBar({
  filters,
  active,
  onChange,
  className,
}: {
  filters: { id: string; label: string; count?: number }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "no-scrollbar flex items-center gap-2 overflow-x-auto pb-1",
        // A trailing chip cut off at the viewport edge with no visual cue reads
        // as broken layout rather than "more to scroll" — this fade makes the
        // affordance visible without adding a scrollbar.
        "[mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] rtl:[mask-image:linear-gradient(to_left,black_calc(100%-24px),transparent)]",
        className
      )}
    >
      {filters.map((f) => {
        const on = f.id === active;
        return (
          <button
            key={f.id}
            onClick={() => onChange(f.id)}
            aria-pressed={on}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-button border px-4 py-2 text-small font-semibold transition-all ease-nabd focus-ring",
              on
                ? "border-secondary/40 bg-secondary/10 text-secondary-hover shadow-sm"
                : "border-border bg-surface text-text-muted hover:border-border-strong hover:bg-surface-hover"
            )}
            style={{ transitionDuration: "var(--duration-micro)" }}
          >
            {f.label}
            {typeof f.count === "number" && <span className="ms-1.5 tabular-nums opacity-70">{f.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ── Timeline ───────────────────────────────────────────────────────────── */
export function Timeline({
  items,
}: {
  items: { id: string; title: string; meta?: string; body?: React.ReactNode; tone?: "signal" | "action" | "note" }[];
}) {
  const dot = { signal: "bg-accent", action: "bg-secondary", note: "bg-border-strong" };
  return (
    <ol className="relative space-y-5 ps-6">
      <span className="absolute inset-y-1 start-[5px] w-px bg-border" aria-hidden="true" />
      {items.map((i) => (
        <li key={i.id} className="relative">
          <span
            className={cn(
              "absolute -start-6 top-1.5 h-3 w-3 rounded-badge ring-2 ring-surface",
              dot[i.tone ?? "note"]
            )}
            aria-hidden="true"
          />
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-small font-semibold text-text">{i.title}</p>
            {i.meta && <span className="shrink-0 text-label tabular-nums text-text-muted">{i.meta}</span>}
          </div>
          {i.body && <div className="mt-1 text-small text-text-muted">{i.body}</div>}
        </li>
      ))}
    </ol>
  );
}

/* ── Progress stepper ───────────────────────────────────────────────────── */
export function ProgressStepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-2">
      {steps.map((s, i) => {
        const done = i < current;
        const on = i === current;
        return (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid h-6 w-6 shrink-0 place-items-center rounded-avatar text-label font-bold tabular-nums",
                done ? "bg-secondary text-white" : on ? "bg-primary text-white" : "bg-surface-hover text-text-muted"
              )}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={cn("truncate text-small", on ? "font-semibold text-text" : "text-text-muted")}>{s}</span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-border" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}
