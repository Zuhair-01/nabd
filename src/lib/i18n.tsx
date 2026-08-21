"use client";
import React from "react";

export type Locale = "en" | "ar";

/**
 * Arabic is a first-class locale, not a dir flip: the dictionary carries real copy,
 * and `dir`/`lang` are set on <html> so logical properties (ms/me/ps/pe/start/end)
 * mirror the whole app. Choice persists per browser.
 */
const DICT = {
  en: {
    // chrome
    search: "Search signals, prospects…",
    notifications: "Notifications",
    // nav
    pulse: "Pulse Feed",
    live: "Live Pulse",
    prospects: "Prospects",
    companies: "Companies",
    agents: "Agents",
    engage: "Engage",
    inbox: "Inbox",
    pipeline: "Pipeline",
    analytics: "Analytics",
    settings: "Settings",
    api: "API",
    overview: "Overview",
    // pulse page
    pulseTitle: "Pulse Feed",
    pulseSub: "Know who to reach. Know why now.",
    newSignals: "new signals",
    filters: {
      active: "Active Signals",
      high: "High Score (90+)",
      recent: "Recent News",
      saas: "SaaS Industry",
      territory: "Specific Territory",
    },
    emptyTitle: "No matching signals",
    emptyBody: "Nothing clears your current filters. Widen the score range or check your ICP definition.",
    clearFilters: "Clear filters",
    // dashboard
    kpis: { new: "New Signals", hot: "Hot Prospects", avg: "Avg NABD Score", pipeline: "Pipeline Impact" },
    hotProspects: "Hot Prospects",
    pipelineSummary: "Pipeline Summary",
    viewAll: "View all insights",
    equation: "FIT × SIGNAL × TIMING = OPPORTUNITY",
    // engage
    engagePage: {
      title: "Engage",
      sub: "Every draft passes through you before it reaches a prospect.",
      tabs: { queue: "Approval Queue", campaigns: "Campaigns" },
      approve: "Approve & Send",
      reject: "Reject",
      edit: "Edit draft",
      resend: "Move to draft",
      empty: "Queue is clear",
      emptyBody: "Nothing is waiting on your review right now.",
      newCampaign: "New campaign",
      save: "Save & approve",
      cancel: "Cancel",
    },
    inboxPage: {
      title: "Inbox",
      sub: "Replies land here the moment a prospect responds.",
      empty: "No conversation selected",
      emptyBody: "Choose a thread on the left to read it.",
      reply: "Reply",
      send: "Send",
      bookMeeting: "Mark meeting booked",
      noReplies: "No replies yet",
    },
    pipelinePage: {
      title: "Pipeline",
      sub: "Where every opportunity sits right now.",
      moveNext: "Move forward",
      movePrev: "Move back",
    },
    companiesPage: {
      title: "Companies",
      sub: "Every account with at least one active signal.",
      signals: "signals",
      topScore: "Top score",
    },
    agentsPage: {
      title: "Agents",
      sub: "The automation running behind every signal and draft.",
      runsToday: "Runs today",
      successRate: "Success rate",
      lastRun: "Last run",
      pause: "Pause",
      resume: "Resume",
      back: "Back to Agents",
    },
    analyticsPage: {
      title: "Analytics",
      sub: "How signals turn into pipeline.",
      tabs: { overview: "Overview", signals: "Signals", outreach: "Outreach", pipeline: "Pipeline" },
      scoreTrend: "Avg score trend",
      signalMix: "Signal mix",
      funnel: "Outreach funnel",
      stageValue: "Pipeline by stage",
    },
  },
  ar: {
    search: "ابحث عن إشارات، عملاء…",
    notifications: "الإشعارات",
    pulse: "موجز النبض",
    live: "النبض الحي",
    prospects: "العملاء المحتملون",
    companies: "الشركات",
    agents: "الوكلاء",
    engage: "التواصل",
    inbox: "الوارد",
    pipeline: "خط الصفقات",
    analytics: "التحليلات",
    settings: "الإعدادات",
    api: "الواجهة البرمجية",
    overview: "نظرة عامة",
    pulseTitle: "موجز النبض",
    pulseSub: "اعرف من يحتاجك، ولماذا الآن.",
    newSignals: "إشارة جديدة",
    filters: {
      active: "الإشارات النشطة",
      high: "الدرجات العالية (٩٠+)",
      recent: "أخبار حديثة",
      saas: "قطاع SaaS",
      territory: "منطقة محددة",
    },
    emptyTitle: "لا توجد إشارات مطابقة",
    emptyBody: "لا شيء يطابق عوامل التصفية الحالية. وسّع نطاق الدرجات أو راجع تعريف عميلك المثالي.",
    clearFilters: "مسح عوامل التصفية",
    kpis: { new: "إشارات جديدة", hot: "عملاء ساخنون", avg: "متوسط درجة NABD", pipeline: "أثر خط الصفقات" },
    hotProspects: "العملاء الساخنون",
    pipelineSummary: "ملخص خط الصفقات",
    viewAll: "عرض كل الرؤى",
    equation: "الملاءمة × الإشارة × التوقيت = الفرصة",
    engagePage: {
      title: "التواصل",
      sub: "كل مسودة تمر عبرك قبل أن تصل إلى العميل المحتمل.",
      tabs: { queue: "قائمة الاعتماد", campaigns: "الحملات" },
      approve: "اعتمد وأرسل",
      reject: "رفض",
      edit: "تعديل المسودة",
      resend: "إعادة إلى المسودة",
      empty: "القائمة فارغة",
      emptyBody: "لا شيء بانتظار مراجعتك حالياً.",
      newCampaign: "حملة جديدة",
      save: "حفظ واعتماد",
      cancel: "إلغاء",
    },
    inboxPage: {
      title: "الوارد",
      sub: "تصل الردود هنا فور استجابة العميل المحتمل.",
      empty: "لم تُحدد محادثة",
      emptyBody: "اختر محادثة من القائمة لقراءتها.",
      reply: "رد",
      send: "إرسال",
      bookMeeting: "تحديد اجتماع",
      noReplies: "لا ردود بعد",
    },
    pipelinePage: {
      title: "خط الصفقات",
      sub: "مكان كل فرصة الآن.",
      moveNext: "نقل للأمام",
      movePrev: "نقل للخلف",
    },
    companiesPage: {
      title: "الشركات",
      sub: "كل حساب لديه إشارة نشطة واحدة على الأقل.",
      signals: "إشارات",
      topScore: "أعلى درجة",
    },
    agentsPage: {
      title: "الوكلاء",
      sub: "الأتمتة التي تعمل خلف كل إشارة ومسودة.",
      runsToday: "تشغيلات اليوم",
      successRate: "معدل النجاح",
      lastRun: "آخر تشغيل",
      pause: "إيقاف مؤقت",
      resume: "استئناف",
      back: "العودة إلى الوكلاء",
    },
    analyticsPage: {
      title: "التحليلات",
      sub: "كيف تتحول الإشارات إلى صفقات.",
      tabs: { overview: "نظرة عامة", signals: "الإشارات", outreach: "التواصل", pipeline: "خط الصفقات" },
      scoreTrend: "اتجاه متوسط الدرجة",
      signalMix: "توزيع الإشارات",
      funnel: "قمع التواصل",
      stageValue: "خط الصفقات حسب المرحلة",
    },
  },
} as const;

export type Dict = (typeof DICT)["en"];

const Ctx = React.createContext<{ locale: Locale; t: Dict; setLocale: (l: Locale) => void }>({
  locale: "en",
  t: DICT.en,
  setLocale: () => {},
});

export const useI18n = () => React.useContext(Ctx);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en");

  // DOM sync only — safe to re-run any number of times, never touches storage.
  // Splitting this from the restore below is what avoids the race: a second
  // effect that both read AND wrote storage would, on the very first commit,
  // write the still-default "en" using a stale closure right after the
  // restore effect below had just read the real saved value — silently
  // discarding it (reproduces every time under React Strict Mode's
  // mount → double-invoke-effects dance).
  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  // Restore the reader's choice once. This never writes back, so it can
  // never race the write below.
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem("nabd.locale");
      if (saved === "ar" || saved === "en") setLocaleState(saved);
    } catch {
      /* private mode — English is a fine default */
    }
  }, []);

  // The only path that persists a choice: an explicit user toggle.
  const setLocale = React.useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem("nabd.locale", l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = React.useMemo(
    () => ({ locale, setLocale, t: DICT[locale] as Dict }),
    [locale, setLocale]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
