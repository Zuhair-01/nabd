"use client";
import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, MapPin, Building2, Send, Sparkles, Search } from "lucide-react";
import { Avatar, Card, SectionLabel, Banner, EmptyState } from "@/components/ui/primitives";
import { Tabs, Timeline } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { ScoreBreakdown } from "@/components/ui/ScoreBreakdown";
import { SignalPill } from "@/components/ui/SignalPill";
import { StatePill } from "@/components/ui/StatePill";
import { WhyBlock } from "@/components/ui/WhyBlock";
import { AIRecommendation } from "@/components/ui/AIRecommendation";
import { Modal, useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";
import { findSignal } from "@/lib/demo-data";
import { scoreOpportunity, AXIS_ADVICE } from "@/lib/scoring";
import { ageDaysOf } from "@/lib/age";

export default function ProspectDetail() {
  const { id } = useParams<{ id: string }>();
  const { locale } = useI18n();
  const ar = locale === "ar";
  const toast = useToast();
  const [tab, setTab] = React.useState("overview");
  const [draftOpen, setDraftOpen] = React.useState(false);

  const signal = findSignal(id);
  if (!signal) notFound();

  const { prospect, factors } = signal;

  // The score shown here is computed, not stored — the same engine the feed ranks with.
  const result = scoreOpportunity({
    icpFit: factors["ICP Fit"],
    relevance: factors.Relevance,
    signalStrength: factors["Signal Strength"],
    dataConfidence: factors["Data Confidence"],
    readiness: factors.Readiness,
    ageDays: ageDaysOf(signal.detectedAt),
    type: signal.type,
  });

  const t = ar
    ? { back: "عودة إلى الموجز", overview: "نظرة عامة", signals: "الإشارات", research: "البحث", outreach: "التواصل",
        next: "الخطوة التالية", draft: "صياغة رسالة", enrich: "إثراء البيانات", why: "لماذا الآن", activity: "النشاط",
        send: "إرسال", cancel: "إلغاء", limiter: "العامل المُقيِّد" }
    : { back: "Back to Pulse", overview: "Overview", signals: "Signals", research: "Research", outreach: "Outreach",
        next: "Next best action", draft: "Draft outreach", enrich: "Enrich data", why: "Why now", activity: "Activity",
        send: "Send", cancel: "Cancel", limiter: "Limiting factor" };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <Link
        href="/app/pulse"
        className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text focus-ring"
      >
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
        {t.back}
      </Link>

      {/* WHAT — identity */}
      <Card className="flex flex-wrap items-center gap-5 p-6">
        <Avatar name={prospect.name} size={64} />
        <div className="min-w-0 flex-1">
          <h1 className="text-h2">{ar ? prospect.nameAr : prospect.name}</h1>
          <p className="mt-0.5 text-small text-text-muted">{ar ? prospect.titleAr : prospect.title}</p>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-small text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              {prospect.company}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {prospect.location}
            </span>
            <SignalPill type={signal.type} locale={locale} />
            {signal.outreach && <StatePill state={signal.outreach} />}
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/app/enrichment">
            <Button variant="secondary" leftIcon={<Search className="h-4 w-4" />}>{t.enrich}</Button>
          </Link>
          <Button leftIcon={<Send className="h-4 w-4" />} onClick={() => setDraftOpen(true)}>
            {t.draft}
          </Button>
        </div>
      </Card>

      <Tabs
        tabs={[
          { id: "overview", label: t.overview },
          { id: "signals", label: t.signals, count: 1 },
          { id: "research", label: t.research },
          { id: "outreach", label: t.outreach },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Score — computed, with the five displayed factors */}
            <Card className="p-6">
              <SectionLabel className="mb-4">FIT × SIGNAL × TIMING</SectionLabel>
              <ScoreBreakdown score={signal.score} factors={factors} />
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-5">
                {(["fit", "signal", "timing"] as const).map((axis) => (
                  <div key={axis} className="text-center">
                    <p className="text-label uppercase text-text-muted">{axis}</p>
                    <p className="text-h3 tabular-nums">{result.axes[axis]}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Only surfaced when an axis is actually holding the score back. */}
            {result.axes[result.weakest] < 70 && (
              <Banner tone={result.weakest === "timing" ? "warning" : "info"} title={t.limiter}>
                {AXIS_ADVICE[result.weakest]}
              </Banner>
            )}

            {/* WHY */}
            <Card className="p-6">
              <WhyBlock reasons={ar ? signal.whyAr : signal.why} label={t.why} />
            </Card>
          </div>

          {/* NEXT */}
          <div className="space-y-6">
            <Card className="p-5">
              <SectionLabel className="mb-3">{t.next}</SectionLabel>
              <AIRecommendation>{ar ? signal.recommendationAr : signal.recommendation}</AIRecommendation>
              <Button
                block
                className="mt-4"
                leftIcon={<Sparkles className="h-4 w-4" />}
                onClick={() => setDraftOpen(true)}
              >
                {t.draft}
              </Button>
            </Card>

            <Card className="p-5">
              <SectionLabel className="mb-4">{t.activity}</SectionLabel>
              <Timeline
                items={[
                  { id: "1", title: ar ? "تم رصد الإشارة" : "Signal detected", meta: signal.detectedAt, tone: "signal" },
                  { id: "2", title: ar ? "تم إثراء بيانات الحساب" : "Account enriched", meta: signal.detectedAt, tone: "action" },
                  { id: "3", title: ar ? "تم احتساب درجة NABD" : "NABD score computed", meta: `${signal.score}/100`, tone: "action" },
                ]}
              />
            </Card>
          </div>
        </div>
      )}

      {tab === "signals" && (
        <Card className="p-6">
          <Timeline
            items={[
              {
                id: signal.id,
                title: `${signal.type} · ${signal.detectedAt}`,
                meta: `${signal.score}/100`,
                tone: "signal",
                body: (ar ? signal.whyAr : signal.why)[0],
              },
            ]}
          />
        </Card>
      )}

      {tab === "research" && (
        <EmptyState
          title={ar ? "لا يوجد ملخص بحثي بعد" : "No research brief yet"}
          description={
            ar
              ? "شغّل وكيل البحث لتوليد ملخص مدعوم بالمصادر عن هذا الحساب."
              : "Run the research agent to generate a sourced brief on this account."
          }
          action={
            <Link href="/app/research">
              <Button variant="secondary">{ar ? "فتح مركز البحث" : "Open Research Hub"}</Button>
            </Link>
          }
        />
      )}

      {tab === "outreach" && (
        <EmptyState
          title={ar ? "لا يوجد تواصل بعد" : "No outreach yet"}
          description={
            ar ? "كل رسالة تمر عبر المراجعة البشرية قبل الإرسال." : "Every message passes human review before it sends."
          }
          action={<Button onClick={() => setDraftOpen(true)}>{t.draft}</Button>}
        />
      )}

      {/* Draft Outreach — the board's modal, human-in-the-loop by construction */}
      <Modal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        title={t.draft}
        description={ar ? "راجع الرسالة قبل الإرسال." : "Review before this leaves the system."}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDraftOpen(false)}>{t.cancel}</Button>
            <Button
              onClick={() => {
                setDraftOpen(false);
                toast({ tone: "success", text: ar ? "تم اعتماد المسودة" : "Draft approved — queued for send" });
              }}
            >
              {t.send}
            </Button>
          </>
        }
      >
        <textarea
          className="h-40 w-full resize-none rounded-button border border-border bg-bg-subtle p-3 text-small leading-relaxed text-text focus-ring focus:border-secondary"
          defaultValue={
            ar
              ? `مرحباً ${prospect.nameAr}،\n\n${signal.whyAr[0]} عادةً ما يعني ذلك ضغطاً على فريق المبيعات خلال الأسابيع القادمة.\n\n${signal.recommendationAr}`
              : `Hi ${prospect.name.split(" ")[0]},\n\n${signal.why[0]} That usually puts pressure on the sales team within a quarter.\n\n${signal.recommendation}`
          }
          aria-label={t.draft}
        />
      </Modal>
    </div>
  );
}
