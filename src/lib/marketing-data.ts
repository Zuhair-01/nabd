/** Shared copy across the marketing site — homepage, /pricing, /product all read from here. */
import { Radar, Target, Gauge, FileSearch, Sparkles, Send } from "lucide-react";

export const NAV = [
  { label: "Product", href: "/product" },
  { label: "Signals", href: "/#product" },
  { label: "Prospects", href: "/#product" },
  { label: "Campaigns", href: "/#product" },
  { label: "Analytics", href: "/#product" },
  { label: "Pricing", href: "/pricing" },
];

export const CAPABILITIES = [
  { Icon: Radar, t: "Signals", ar: "الإشارات", d: "Funding rounds, leadership moves, hiring surges and intent — detected the day they happen, not the month after.", long: "NABD polls public filings, funding databases, job boards, news wires and your own site's first-party intent, continuously. Every signal that clears the threshold is attributed to its source — nothing is presented as certain when it is inferred." },
  { Icon: Target, t: "ICP", ar: "العميل المثالي", d: "Define who is worth reaching once. Every signal is then judged against it automatically.", long: "Set firmographic and behavioral criteria once — industry, headcount band, region, tech stack — and every new signal is scored against it before it ever reaches your feed. No manual triage of accounts that were never a fit." },
  { Icon: Gauge, t: "Scoring", ar: "التقييم", d: "FIT × SIGNAL × TIMING, multiplied not averaged — so a cold signal never reads as an opportunity.", long: "The score is a geometric mean across three axes, not an average. A zero on any axis collapses the whole score — a perfect ICP match on a signal that's gone cold does not read as hot, because it isn't." },
  { Icon: FileSearch, t: "Research", ar: "البحث", d: "A sourced brief on the account before you write a word. Every claim carries its source.", long: "Once a prospect clears your score threshold, NABD assembles a brief — funding history, leadership changes, tech stack, hiring trends — with a citation on every line, so you never repeat a stale claim." },
  { Icon: Sparkles, t: "AI Personalization", ar: "التخصيص الذكي", d: "Drafts written from the actual signal, not a merge field. Precise, relevant, actionable.", long: "The first draft references the specific signal that triggered it — a funding round, a new VP, a hiring surge — not a generic template with a name swapped in." },
  { Icon: Send, t: "Outreach", ar: "التواصل", d: "Nothing sends without human review. Approval is structural, not a setting you can switch off.", long: "Every draft passes through an approval queue. The underlying state machine has no transition from drafted to sent that skips approved — this is enforced in code, not policy." },
];

export const STEPS = [
  ["Detect", "A signal appears", "NABD watches funding, hiring, leadership and intent across your market."],
  ["Identify", "It expands into a prospect", "The account is enriched and the real buyer is named."],
  ["Score", "The score updates", "FIT × SIGNAL × TIMING resolves to one number you can act on."],
  ["Act", "The opportunity path", "A drafted, sourced message waits for your approval."],
] as const;

export const PLANS = [
  { name: "Starter", price: "$0", note: "For one seller testing the signal", features: ["100 signals / month", "1 ICP", "Manual outreach", "Community support"], cta: "Start Free", popular: false },
  { name: "Pro", price: "$149", note: "Per seat, per month", features: ["Unlimited signals", "5 ICPs + custom scoring", "AI drafting + approval queue", "CRM sync", "Priority support"], cta: "Start Free", popular: true },
  { name: "Agency", price: "Talk to us", note: "One NABD. Every client.", features: ["Multi-client workspaces", "White-label branding", "Client reporting + API", "Dedicated success manager"], cta: "Contact Sales", popular: false },
] as const;

export const FEATURE_MATRIX: { label: string; starter: boolean | string; pro: boolean | string; agency: boolean | string }[] = [
  { label: "Signals / month", starter: "100", pro: "Unlimited", agency: "Unlimited" },
  { label: "ICPs", starter: "1", pro: "5", agency: "Unlimited" },
  { label: "AI drafting", starter: false, pro: true, agency: true },
  { label: "Approval queue", starter: true, pro: true, agency: true },
  { label: "CRM sync", starter: false, pro: true, agency: true },
  { label: "Multi-client workspaces", starter: false, pro: false, agency: true },
  { label: "White-label branding", starter: false, pro: false, agency: true },
  { label: "API access", starter: false, pro: true, agency: true },
  { label: "Dedicated success manager", starter: false, pro: false, agency: true },
];

export const FAQ = [
  ["Where do the signals come from?", "Public filings, funding databases, job boards, news, company sites and first-party intent from your own properties. Every signal on a prospect page carries the source that produced it."],
  ["Does NABD send email on its own?", "No. Drafts are generated, but the state machine has no path from draft to sent that skips human approval. That is a structural guarantee, not a preference."],
  ["Is Arabic a real locale or a translation layer?", "Real. The interface mirrors fully in RTL, Arabic copy is written rather than machine-translated, and Arabic type runs on its own line-height scale."],
  ["What happens to a signal that goes cold?", "It decays. Each signal type has a half-life — buying intent halves in a week, a funding round in six. Timing erodes and the score falls with it."],
] as const;
