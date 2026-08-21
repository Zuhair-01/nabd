"use client";
import React from "react";
import { CheckCircle2, ExternalLink, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { WhyBlock } from "@/components/ui/WhyBlock";
import { AIRecommendation } from "@/components/ui/AIRecommendation";
import { Avatar, Card, CompanyChip, SectionLabel } from "@/components/ui/primitives";
import type { Signal } from "@/lib/demo-data";

/**
 * The Pulse Feed card — WHAT (signal + who) → WHY (bullets) → NEXT (AI + actions).
 * Layout is locked to the approved reference render: score ring and type pill on one
 * row with the overflow menu, a labelled PROSPECT row with the company chip trailing,
 * WHY bullets, the teal AI box, then two equal-width actions.
 */
export function PulseCard({
  signal,
  locale = "en",
  approved,
  onApprove,
  onOpen,
  isNew,
  className,
}: {
  signal: Signal;
  locale?: "en" | "ar";
  approved?: boolean;
  onApprove?: (id: string) => void;
  onOpen?: (id: string) => void;
  isNew?: boolean;
  className?: string;
}) {
  const ar = locale === "ar";
  const t = ar
    ? { prospect: "العميل المحتمل", why: "لماذا", open: "عرض الملف", approve: "اعتمد وأرسل", done: "تم الإرسال", ai: "توصية NABD الذكية" }
    : { prospect: "Prospect", why: "Why", open: "Open Prospect", approve: "Approve & Send", done: "Approved & Sent", ai: "NABD AI Recommendation" };

  return (
    <Card
      interactive
      className={cn(
        "flex w-full flex-col gap-5 p-5",
        isNew && "border-s-[3px] border-s-accent",
        className
      )}
    >
      {/* WHAT — score + signal type */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ScoreRing score={signal.score} size={48} />
          <SignalPill type={signal.type} label={signal.typeLabel} locale={locale} />
        </div>
        <button
          aria-label="More actions"
          className="rounded-button p-1 text-accent transition-colors hover:bg-surface-hover focus-ring"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* WHO */}
      <div>
        <SectionLabel className="mb-1.5">{t.prospect}</SectionLabel>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={signal.prospect.name} size={40} />
            <div className="min-w-0">
              <p className="truncate text-small font-bold text-text">
                {ar ? signal.prospect.nameAr : signal.prospect.name}
              </p>
              <p className="truncate text-label text-text-muted">{ar ? signal.prospect.titleAr : signal.prospect.title}</p>
            </div>
          </div>
          <CompanyChip name={signal.prospect.company} className="shrink-0" />
        </div>
      </div>

      {/* WHY */}
      <WhyBlock reasons={ar ? signal.whyAr : signal.why} label={t.why} />

      {/* NEXT */}
      <AIRecommendation title={t.ai}>{ar ? signal.recommendationAr : signal.recommendation}</AIRecommendation>

      {/* Stacks full-width below sm: two flex-1 buttons at 375px forced "Approve
          & Send" onto two lines while its sibling stayed one line — an uneven,
          half-broken look caught in a real mobile screenshot, not a guess. */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          onClick={() => onOpen?.(signal.id)}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-button bg-surface-hover px-4 py-2.5 text-small font-semibold text-text transition-colors hover:bg-border focus-ring sm:flex-1"
          style={{ transitionDuration: "var(--duration-micro)" }}
        >
          {t.open}
          <ExternalLink className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onApprove?.(signal.id)}
          disabled={approved}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-button px-4 py-2.5 text-small font-semibold text-white transition-colors focus-ring sm:flex-1",
            approved ? "cursor-default bg-success" : "bg-secondary shadow-sm hover:bg-secondary-hover"
          )}
          style={{ transitionDuration: "var(--duration-micro)" }}
        >
          {approved ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              {t.done}
            </>
          ) : (
            t.approve
          )}
        </button>
      </div>
    </Card>
  );
}
