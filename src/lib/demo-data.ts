/**
 * DEMO DATA — not live, never presented as live.
 * Numbers below are the canonical board figures (docs/BRAND.md §9) so every
 * screen tells the same story. Swap this module for the API client; nothing
 * else in the app reads data from anywhere but here.
 */
import type { SignalType } from "@/components/ui/SignalPill";
import type { ScoreFactors } from "@/components/ui/ScoreBreakdown";
import type { State } from "@/components/ui/StatePill";
import { scoreOpportunity } from "./scoring";
import { ageDaysOf } from "./age";
import type { OutreachState } from "./outreach";

export type SignalSeed = {
  id: string;
  factors: ScoreFactors;
  type: SignalType;
  typeLabel?: string;
  detectedAt: string;
  strength: Extract<State, "strong" | "medium" | "low">;
  prospect: {
    id: string;
    name: string;
    nameAr: string;
    title: string;
    titleAr: string;
    company: string;
    location: string;

  };
  why: string[];
  whyAr: string[];
  recommendation: string;
  recommendationAr: string;
  outreach?: Extract<State, "approved" | "queued" | "sent" | "reply" | "meeting">;
};

/** A seed plus its engine-derived score. Nothing in the app reads a hand-written score. */
export type Signal = SignalSeed & { score: number };

const f = (
  icp: number,
  strength: number,
  readiness: number,
  relevance: number,
  confidence: number
): ScoreFactors => ({
  "ICP Fit": icp,
  "Signal Strength": strength,
  Readiness: readiness,
  Relevance: relevance,
  "Data Confidence": confidence,
});

const SEEDS: SignalSeed[] = [
  {
    id: "sig-101",
    factors: f(96, 92, 95, 95, 91),
    type: "funding",
    detectedAt: "2h ago",
    strength: "strong",
    prospect: {
      id: "ahmad-khalil",
      name: "Ahmad Khalil",
      nameAr: "أحمد خليل",
      title: "Senior AE",
      titleAr: "مدير حسابات أول",
      company: "Acme Corp",
      location: "Riyadh, Saudi Arabia",
    },
    why: [
      "Acme Corp recently raised $20M in Series B funding.",
      "Fresh capital indicates aggressive growth and active sales hiring.",
      "Strong ICP match in the regional B2B SaaS sector.",
    ],
    whyAr: [
      "أغلقت Acme Corp جولة تمويل من الفئة B بقيمة 20 مليون دولار.",
      "رأس المال الجديد يشير إلى نمو سريع وتوظيف نشط في المبيعات.",
      "تطابق قوي مع الملف المثالي في قطاع SaaS الإقليمي.",
    ],
    recommendation:
      "This signal is highly time-sensitive. Reach out to Ahmad Khalil now to discuss scaling their outbound motion before the budget is committed.",
    recommendationAr:
      "هذه الإشارة حساسة للوقت. تواصل مع أحمد خليل الآن لمناقشة توسيع فريق المبيعات قبل تخصيص الميزانية.",
  },
  {
    id: "sig-102",
    factors: f(93, 88, 94, 87, 90),
    type: "leadership",
    detectedAt: "5h ago",
    strength: "strong",
    prospect: {
      id: "sara-alami",
      name: "Sara Alami",
      nameAr: "سارة العلمي",
      title: "VP of Revenue",
      titleAr: "نائبة رئيس الإيرادات",
      company: "BetaCorp",
      location: "Dubai, UAE",
    },
    why: [
      "Sara was appointed VP of Revenue 12 days ago.",
      "New revenue leaders review their tech stack inside the first 60 days.",
      "Budget authority confirmed by two independent sources.",
    ],
    whyAr: [
      "تم تعيين سارة نائبة رئيس الإيرادات قبل 12 يوماً.",
      "قادة الإيرادات الجدد يراجعون أدواتهم خلال أول 60 يوماً.",
      "صلاحية الميزانية مؤكدة من مصدرين مستقلين.",
    ],
    recommendation:
      "Position NABD around quick wins for her first 90-day pipeline target — lead with time-to-first-meeting, not features.",
    recommendationAr:
      "قدّم NABD كأداة لتحقيق نتائج سريعة خلال أول 90 يوماً — ابدأ بزمن أول اجتماع، لا بالمزايا.",
    outreach: "queued",
  },
  {
    id: "sig-103",
    factors: f(85, 90, 82, 89, 94),
    type: "hiring",
    detectedAt: "8h ago",
    strength: "strong",
    prospect: {
      id: "omar-farouk",
      name: "Omar Farouk",
      nameAr: "عمر فاروق",
      title: "VP Sales",
      titleAr: "نائب رئيس المبيعات",
      company: "Deltech",
      location: "Cairo, Egypt",
    },
    why: [
      "Deltech posted 9 SDR roles across two regions in three weeks.",
      "Headcount growth without tooling spend is their stated 2026 risk.",
      "Two competitors already displaced in the same account tier.",
    ],
    whyAr: [
      "نشرت Deltech تسع وظائف مندوب مبيعات في ثلاثة أسابيع.",
      "نمو الفريق دون أدوات هو الخطر المعلن لعام 2026.",
      "تم إزاحة منافسَيْن في نفس شريحة الحسابات.",
    ],
    recommendation:
      "Lead with ramp time: nine new reps without signal routing is the exact pain NABD removes. Offer the 14-day pilot.",
    recommendationAr:
      "ابدأ بزمن تجهيز المندوبين: تسعة مندوبين جدد بلا توجيه إشارات هو الألم الذي يحلّه NABD. اعرض تجربة 14 يوماً.",
    outreach: "sent",
  },
  {
    id: "sig-104",
    factors: f(78, 71, 74, 80, 77),
    type: "intent",
    detectedAt: "yesterday",
    strength: "medium",
    prospect: {
      id: "layla-nasser",
      name: "Layla Nasser",
      nameAr: "ليلى ناصر",
      title: "Head of Growth",
      titleAr: "رئيسة النمو",
      company: "Northwind",
      location: "Amman, Jordan",
    },
    why: [
      "Three researchers from Northwind hit the pricing page this week.",
      "Category-level intent rising, but no named buyer identified yet.",
      "Mid ICP fit — headcount is below the core band.",
    ],
    whyAr: [
      "زار ثلاثة باحثين من Northwind صفحة الأسعار هذا الأسبوع.",
      "نية شراء على مستوى الفئة، دون تحديد المشتري بعد.",
      "تطابق متوسط — حجم الفريق أقل من الشريحة الأساسية.",
    ],
    recommendation:
      "Do not pitch yet. Enrich for the economic buyer first — the visit is real but the contact is not the decision maker.",
    recommendationAr:
      "لا ترسل عرضاً بعد. ابحث عن صاحب القرار أولاً — الزيارة حقيقية لكن جهة الاتصال ليست صاحبة القرار.",
  },
  {
    id: "sig-105",
    factors: f(58, 66, 55, 70, 61),
    type: "tech",
    detectedAt: "2 days ago",
    strength: "medium",
    prospect: {
      id: "yousef-haddad",
      name: "Yousef Haddad",
      nameAr: "يوسف حداد",
      title: "CTO",
      titleAr: "المدير التقني",
      company: "Marisk",
      location: "Doha, Qatar",
    },
    why: [
      "Marisk swapped their CRM two weeks ago.",
      "Integration window is open but the buying committee is unknown.",
      "Data confidence is limited to one source.",
    ],
    whyAr: [
      "غيّرت Marisk نظام إدارة العملاء قبل أسبوعين.",
      "نافذة التكامل مفتوحة لكن لجنة الشراء غير معروفة.",
      "الثقة بالبيانات محدودة بمصدر واحد.",
    ],
    recommendation:
      "Low urgency. Add to a nurture sequence and re-score once a second source confirms the migration.",
    recommendationAr:
      "الأولوية منخفضة. أضِفه إلى تسلسل تربية العملاء وأعد التقييم عند تأكيد مصدر ثانٍ.",
  },
];

/** One score, computed once, read everywhere — feed, list and detail cannot disagree. */
export const SIGNALS: Signal[] = SEEDS.map((seed) => ({
  ...seed,
  score: scoreOpportunity({
    icpFit: seed.factors["ICP Fit"],
    relevance: seed.factors.Relevance,
    signalStrength: seed.factors["Signal Strength"],
    dataConfidence: seed.factors["Data Confidence"],
    readiness: seed.factors.Readiness,
    ageDays: ageDaysOf(seed.detectedAt),
    type: seed.type,
  }).score,
}));

export const KPIS = [
  { label: "New Signals", value: "127", delta: "+10%", hint: "vs yesterday", spark: [64, 71, 68, 82, 79, 96, 127] },
  { label: "Hot Prospects", value: "32", delta: "+18%", hint: "this week", spark: [18, 21, 19, 24, 27, 29, 32] },
  { label: "Avg NABD Score", value: "87", delta: "+4 pts", hint: "vs last month", spark: [79, 80, 82, 81, 84, 86, 87] },
  { label: "Pipeline Impact", value: "$2.45M", delta: "+$310K", hint: "last 7 days", spark: [1.4, 1.6, 1.8, 1.9, 2.1, 2.3, 2.45] },
] as const;

export const PIPELINE_SEGMENTS = [
  { label: "Qualified", labelAr: "مؤهّل", value: 42, color: "var(--color-secondary)" },
  { label: "Engaged", labelAr: "متفاعل", value: 28, color: "var(--color-accent)" },
  { label: "Meeting booked", labelAr: "اجتماع محجوز", value: 18, color: "var(--color-success)" },
  { label: "Nurture", labelAr: "قيد المتابعة", value: 12, color: "var(--color-border-strong)" },
];

export const findSignal = (id: string) => SIGNALS.find((s) => s.id === id || s.prospect.id === id);

/* ── Engage: drafts moving through lib/outreach.ts's state machine ───────── */
export type OutreachItem = {
  id: string;
  prospectId: string;
  channel: "email" | "linkedin";
  state: OutreachState;
  draft: string;
  draftAr: string;
  updatedAt: string;
};

export const OUTREACH_ITEMS: OutreachItem[] = [
  {
    id: "out-1",
    prospectId: "sara-alami",
    channel: "email",
    state: "drafted",
    draft:
      "Hi Sara,\n\nCongratulations on the VP of Revenue role. Most new revenue leaders review their stack in the first 60 days — happy to show you where NABD would fit before that review starts.",
    draftAr:
      "مرحباً سارة،\n\nمبروك تعيينك نائبة لرئيس الإيرادات. عادةً ما يراجع القادة الجدد أدواتهم خلال أول 60 يوماً — يسعدني أن أوضح لك مكان NABD قبل بدء تلك المراجعة.",
    updatedAt: "10m ago",
  },
  {
    id: "out-2",
    prospectId: "layla-nasser",
    channel: "linkedin",
    state: "drafted",
    draft:
      "Hi Layla,\n\nNoticed a few of your team hit our pricing page this week. Before I pitch anything — is budget for tooling something you're evaluating this quarter?",
    draftAr:
      "مرحباً ليلى،\n\nلاحظت أن عدداً من فريقك زار صفحة الأسعار هذا الأسبوع. قبل أي عرض — هل تقييم ميزانية الأدوات ضمن خطتكم لهذا الربع؟",
    updatedAt: "1h ago",
  },
  {
    id: "out-3",
    prospectId: "sara-alami",
    channel: "linkedin",
    state: "approved",
    draft: "Following up on the note above — worth 15 minutes this week?",
    draftAr: "متابعة للملاحظة أعلاه — هل يناسبك 15 دقيقة هذا الأسبوع؟",
    updatedAt: "3h ago",
  },
  {
    id: "out-4",
    prospectId: "omar-farouk",
    channel: "email",
    state: "sent",
    draft:
      "Hi Omar,\n\nNine new SDR roles in three weeks is a lot of ramp to manage without signal routing. Worth a 14-day pilot before they're all fully ramped?",
    draftAr:
      "مرحباً عمر،\n\nتسعة مندوبين جدد خلال ثلاثة أسابيع يعني تجهيزاً كبيراً بلا توجيه إشارات. هل تجربة 14 يوماً تستحق المحاولة قبل اكتمال تجهيزهم؟",
    updatedAt: "yesterday",
  },
];

/* ── Inbox: replies against sent outreach ─────────────────────────────────── */
export type InboxMessage = { from: "them" | "us"; text: string; textAr: string; at: string };
export type InboxThread = {
  id: string;
  prospectId: string;
  subject: string;
  subjectAr: string;
  unread: boolean;
  messages: InboxMessage[];
};

export const INBOX_THREADS: InboxThread[] = [
  {
    id: "thread-1",
    prospectId: "omar-farouk",
    subject: "Re: scaling nine new SDRs without signal routing",
    subjectAr: "رد: تجهيز تسعة مندوبين جدد بلا توجيه إشارات",
    unread: true,
    messages: [
      {
        from: "us",
        text: "Hi Omar, nine new SDR roles in three weeks is a lot of ramp to manage without signal routing. Worth a 14-day pilot?",
        textAr: "مرحباً عمر، تسعة مندوبين جدد خلال ثلاثة أسابيع يعني تجهيزاً كبيراً. هل تجربة 14 يوماً تستحق المحاولة؟",
        at: "yesterday",
      },
      {
        from: "them",
        text: "Interesting timing — we're actually discussing tooling budget this week. Can you send more detail?",
        textAr: "توقيت مناسب — نناقش فعلاً ميزانية الأدوات هذا الأسبوع. هل يمكنك إرسال تفاصيل أكثر؟",
        at: "2h ago",
      },
    ],
  },
];

/* ── Pipeline: stage a prospect sits in, independent of outreach state ───── */
export type PipelineStageId = "qualified" | "engaged" | "meeting" | "nurture";

export const PIPELINE_STAGES: { id: PipelineStageId; label: string; labelAr: string }[] = [
  { id: "qualified", label: "Qualified", labelAr: "مؤهّل" },
  { id: "engaged", label: "Engaged", labelAr: "متفاعل" },
  { id: "meeting", label: "Meeting booked", labelAr: "اجتماع محجوز" },
  { id: "nurture", label: "Nurture", labelAr: "قيد المتابعة" },
];

/** Demo placement — a real build reads this off the CRM, not off a lookup table. */
export const PIPELINE_PLACEMENT: Record<string, PipelineStageId> = {
  "ahmad-khalil": "qualified",
  "sara-alami": "engaged",
  "omar-farouk": "meeting",
  "layla-nasser": "nurture",
  "yousef-haddad": "nurture",
};

/* ── Campaigns ─────────────────────────────────────────────────────────────── */
export type Campaign = {
  id: string;
  name: string;
  nameAr: string;
  status: "active" | "paused";
  channel: "email" | "linkedin";
  recipients: number;
  replies: number;
  meetings: number;
};

export const CAMPAIGNS: Campaign[] = [
  { id: "camp-1", name: "Series B follow-up", nameAr: "متابعة جولة B", status: "active", channel: "email", recipients: 84, replies: 11, meetings: 3 },
  { id: "camp-2", name: "New VP outreach", nameAr: "تواصل القيادات الجديدة", status: "active", channel: "linkedin", recipients: 42, replies: 6, meetings: 1 },
  { id: "camp-3", name: "Hiring surge — MENA", nameAr: "موجة توظيف — الشرق الأوسط", status: "paused", channel: "email", recipients: 120, replies: 9, meetings: 2 },
];

/* ── Companies — grouped off the signals, not a separate fabricated list ─── */
export type Company = {
  id: string;
  name: string;
  location: string;
  signalCount: number;
  topScore: number;
};

export const COMPANIES: Company[] = Object.values(
  SIGNALS.reduce<Record<string, Company>>((acc, s) => {
    const key = s.prospect.company;
    const existing = acc[key];
    if (!existing) {
      acc[key] = {
        id: key.toLowerCase().replace(/\s+/g, "-"),
        name: key,
        location: s.prospect.location,
        signalCount: 1,
        topScore: s.score,
      };
    } else {
      existing.signalCount += 1;
      existing.topScore = Math.max(existing.topScore, s.score);
    }
    return acc;
  }, {})
).sort((a, b) => b.topScore - a.topScore);

/* ── Agents ────────────────────────────────────────────────────────────────── */
export type Agent = {
  id: string;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  state: "active" | "paused";
  lastRun: string;
  runsToday: number;
  successRate: number;
  description: string;
  descriptionAr: string;
};

export const AGENTS: Agent[] = [
  {
    id: "signal-scout",
    name: "Signal Scout",
    nameAr: "الكشّاف",
    role: "Watches funding, hiring and leadership feeds",
    roleAr: "يراقب مصادر التمويل والتوظيف والتعيينات القيادية",
    state: "active",
    lastRun: "3m ago",
    runsToday: 214,
    successRate: 98,
    description: "Polls public filings, job boards and news for signal-worthy events, then hands them to scoring.",
    descriptionAr: "يفحص السجلات العامة ولوحات الوظائف والأخبار بحثاً عن أحداث تستحق الرصد، ثم يمررها للتقييم.",
  },
  {
    id: "research-agent",
    name: "Research Agent",
    nameAr: "وكيل البحث",
    role: "Builds the sourced account brief",
    roleAr: "يُعِد الملخص البحثي المدعوم بالمصادر",
    state: "active",
    lastRun: "12m ago",
    runsToday: 41,
    successRate: 95,
    description: "Runs once a prospect clears the score threshold — every claim in the brief carries its source.",
    descriptionAr: "يعمل بمجرد تجاوز العميل المحتمل عتبة التقييم — كل ادعاء في الملخص يحمل مصدره.",
  },
  {
    id: "outreach-drafter",
    name: "Outreach Drafter",
    nameAr: "صائغ الرسائل",
    role: "Writes the first draft from the actual signal",
    roleAr: "يكتب المسودة الأولى استناداً إلى الإشارة الفعلية",
    state: "active",
    lastRun: "8m ago",
    runsToday: 37,
    successRate: 91,
    description: "Never sends. Every draft lands in the Approval Queue for human review first.",
    descriptionAr: "لا يرسل أبداً. كل مسودة تصل إلى قائمة الاعتماد للمراجعة البشرية أولاً.",
  },
  {
    id: "enrichment-bot",
    name: "Enrichment Bot",
    nameAr: "بوت الإثراء",
    role: "Fills data gaps from a second source",
    roleAr: "يملأ الفجوات من مصدر ثانٍ",
    state: "paused",
    lastRun: "2 days ago",
    runsToday: 0,
    successRate: 88,
    description: "Paused after a provider rate limit — resume once the enrichment quota resets.",
    descriptionAr: "متوقف مؤقتاً بعد بلوغ حد مزود البيانات — سيُستأنف عند تجدد الحصة.",
  },
];

/* ── Analytics — small aggregate series for the charts ────────────────────── */
export const SIGNAL_TYPE_BREAKDOWN = [
  { label: "Funding", labelAr: "تمويل", value: 34, color: "var(--color-secondary)" },
  { label: "Hiring", labelAr: "توظيف", value: 28, color: "var(--color-accent)" },
  { label: "Leadership", labelAr: "قيادي", value: 19, color: "var(--color-primary)" },
  { label: "Intent", labelAr: "نية شراء", value: 12, color: "var(--color-success)" },
  { label: "Tech", labelAr: "تقني", value: 7, color: "var(--color-border-strong)" },
];

export const OUTREACH_FUNNEL = [
  { label: "Drafted", labelAr: "مسودة", value: 340 },
  { label: "Approved", labelAr: "معتمد", value: 268 },
  { label: "Sent", labelAr: "مُرسل", value: 251 },
  { label: "Replied", labelAr: "تم الرد", value: 62 },
  { label: "Meeting", labelAr: "اجتماع", value: 19 },
];

export const SCORE_TREND = [71, 74, 76, 79, 81, 84, 87];

/* ── Agency: clients this workspace manages ───────────────────────────────── */
export type Client = {
  id: string;
  name: string;
  plan: "Starter" | "Pro" | "Agency";
  seats: number;
  usagePct: number;
  health: "good" | "at-risk";
};

export const CLIENTS: Client[] = [
  { id: "acme", name: "Acme Corp", plan: "Pro", seats: 4, usagePct: 62, health: "good" },
  { id: "betacorp", name: "BetaCorp", plan: "Pro", seats: 6, usagePct: 88, health: "good" },
  { id: "deltech", name: "Deltech", plan: "Starter", seats: 1, usagePct: 95, health: "at-risk" },
  { id: "northwind", name: "Northwind", plan: "Pro", seats: 3, usagePct: 41, health: "good" },
];
