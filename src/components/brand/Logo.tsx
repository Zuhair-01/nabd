"use client";
import React from "react";
import { cn } from "@/lib/cn";

/**
 * Square app mark — a real crafted glyph: a gradient tile, a smooth bezier
 * pulse line (not a jagged zigzag) with a soft glow, and a bright accent dot
 * at the peak. This is the primary brand mark; the wordmark always sits
 * beside it, never alone, so NABD reads as an app, not a label.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const id = React.useId();
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[28%]", className)}
      style={{
        width: size,
        height: size,
        background: "linear-gradient(155deg, #16233B 0%, #0D1729 55%, #0A121F 100%)",
        boxShadow: "0 1px 2px rgba(13,23,41,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" style={{ width: size * 0.72, height: size * 0.72 }}>
        <defs>
          <linearGradient id={`${id}-stroke`} x1="0" y1="0" x2="32" y2="0">
            <stop offset="0%" stopColor="#5EEAD4" />
            <stop offset="55%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* smooth pulse — bezier curves, not straight zigzag segments */}
        <path
          d="M1 18 C6 18 7 18 8.5 18 C10 18 10.5 8 13 8 C15 8 15.5 26 18 26 C20 26 20.5 12 23 12 C24.5 12 25.5 15 31 15"
          fill="none"
          stroke={`url(#${id}-stroke)`}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${id}-glow)`}
        />
        <circle cx="18" cy="26" r="0" fill="none" />
        <circle cx="13" cy="8" r="1.6" fill="#F59E0B" filter={`url(#${id}-glow)`} />
      </svg>
    </span>
  );
}

/**
 * NABD | نبض lockup. Always mark + wordmark together — the glyph carries the
 * "pulse" identity now, so the wordmark itself stays clean, confident type.
 */
export function Logo({
  className,
  tone = "light",
  showArabic = true,
  size = 24,
}: {
  className?: string;
  /** light = dark ink on light bg · dark = light ink on navy */
  tone?: "light" | "dark";
  showArabic?: boolean;
  /** font-size in px of the wordmark; the mark scales with it */
  size?: number;
}) {
  const ink = tone === "dark" ? "text-white" : "text-primary";
  const rule = tone === "dark" ? "bg-white/20" : "bg-border-strong";
  const ar = tone === "dark" ? "text-secondary" : "text-primary";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)} aria-label="NABD">
      <LogoMark size={Math.round(size * 1.5)} />
      <span className="inline-flex items-center gap-2.5" style={{ fontSize: size }}>
        <span className={cn("font-bold tracking-[-0.02em] leading-none", ink)}>NABD</span>
        {showArabic && (
          <>
            <span className={cn("inline-block w-px self-stretch", rule)} style={{ marginBlock: "0.12em" }} aria-hidden="true" />
            <span lang="ar" className={cn("font-semibold leading-none", ar)}>نبض</span>
          </>
        )}
      </span>
    </span>
  );
}
