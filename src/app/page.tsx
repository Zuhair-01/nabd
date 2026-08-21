import Link from "next/link";
import {
  Radar, Target, Gauge, FileSearch, Sparkles, Send, ArrowRight, Check,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Waveform } from "@/components/brand/Waveform";
import { Card } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";

const NAV = ["Product", "Signals", "Prospects", "Campaigns", "Analytics", "Pricing"];

const CAPABILITIES = [
  { Icon: Radar, t: "Signals", ar: "الإشارات", d: "Funding rounds, leadership moves, hiring surges and intent — detected the day they happen, not the month after." },
  { Icon: Target, t: "ICP", ar: "العميل المثالي", d: "Define who is worth reaching once. Every signal is then judged against it automatically." },
  { Icon: Gauge, t: "Scoring", ar: "التقييم", d: "FIT × SIGNAL × TIMING, multiplied not averaged — so a cold signal never reads as an opportunity." },
  { Icon: FileSearch, t: "Research", ar: "البحث", d: "A sourced brief on the account before you write a word. Every claim carries its source." },
  { Icon: Sparkles, t: "AI Personalization", ar: "التخصيص الذكي", d: "Drafts written from the actual signal, not a merge field. Precise, relevant, actionable." },
  { Icon: Send, t: "Outreach", ar: "التواصل", d: "Nothing sends without human review. Approval is structural, not a setting you can switch off." },
];

const STEPS = [
  ["Detect", "A signal appears", "NABD watches funding, hiring, leadership and intent across your market."],
  ["Identify", "It expands into a prospect", "The account is enriched and the real buyer is named."],
  ["Score", "The score updates", "FIT × SIGNAL × TIMING resolves to one number you can act on."],
  ["Act", "The opportunity path", "A drafted, sourced message waits for your approval."],
];

const PLANS = [
  { name: "Starter", price: "$0", note: "For one seller testing the signal", features: ["100 signals / month", "1 ICP", "Manual outreach", "Community support"], cta: "Start Free" },
  { name: "Pro", price: "$149", note: "Per seat, per month", features: ["Unlimited signals", "5 ICPs + custom scoring", "AI drafting + approval queue", "CRM sync", "Priority support"], cta: "Start Free", popular: true },
  { name: "Agency", price: "Talk to us", note: "One NABD. Every client.", features: ["Multi-client workspaces", "White-label branding", "Client reporting + API", "Dedicated success manager"], cta: "Contact Sales" },
];

const FAQ = [
  ["Where do the signals come from?", "Public filings, funding databases, job boards, news, company sites and first-party intent from your own properties. Every signal on a prospect page carries the source that produced it."],
  ["Does NABD send email on its own?", "No. Drafts are generated, but the state machine has no path from draft to sent that skips human approval. That is a structural guarantee, not a preference."],
  ["Is Arabic a real locale or a translation layer?", "Real. The interface mirrors fully in RTL, Arabic copy is written rather than machine-translated, and Arabic type runs on its own line-height scale."],
  ["What happens to a signal that goes cold?", "It decays. Each signal type has a half-life — buying intent halves in a week, a funding round in six. Timing erodes and the score falls with it."],
];

export default function MarketingHome() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
          <Logo size={22} />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="text-small font-medium text-text-muted transition-colors hover:text-text focus-ring">
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/app" className="text-small font-medium text-text-muted hover:text-text focus-ring">
              Login
            </Link>
            <Link
              href="/app"
              className="inline-flex h-10 items-center rounded-button bg-secondary px-4 text-small font-semibold text-white shadow-sm transition-colors hover:bg-secondary-hover focus-ring"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        {/* The motif runs along the base of the hero — it must never cross the headline. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 text-border-strong/70"
          aria-hidden="true"
        >
          <Waveform className="w-full" width={1600} dotColor="var(--color-accent)" animate />
        </div>

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-badge border border-border bg-bg-subtle px-3 py-1 text-label font-semibold uppercase text-text-muted">
              <span className="h-1.5 w-1.5 rounded-badge bg-accent nabd-pulse" aria-hidden="true" />
              FIT × SIGNAL × TIMING = OPPORTUNITY
            </p>
            <h1 className="text-display text-balance">
              Know who to reach.
              <br />
              Know why now.
            </h1>
            <p lang="ar" dir="rtl" className="mt-4 w-fit text-h2 text-text-muted">
              اعرف من يحتاجك، ولماذا الآن.
            </p>
            <p className="mt-6 max-w-lg text-body text-text-muted">
              The best leads don&apos;t fill out a form. They leave signals. NABD detects them, scores
              fit and timing together, and tells you the one account worth your next hour.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/app"
                className="inline-flex h-12 items-center gap-2 rounded-button bg-secondary px-7 text-body font-semibold text-white shadow-sm transition-colors hover:bg-secondary-hover focus-ring"
              >
                Start Free
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
              <a
                href="#how"
                className="inline-flex h-12 items-center rounded-button border border-border px-6 text-body font-semibold text-text transition-colors hover:bg-surface-hover focus-ring"
              >
                See how it works
              </a>
            </div>
            <p className="mt-6 text-small text-text-muted">
              Arabic-native · RTL throughout · No card required
            </p>
          </div>

          {/* Product proof, not a stock illustration */}
          <Card className="p-5 shadow-lg">
            <div className="mb-4 flex items-center gap-3">
              <ScoreRing score={94} size={48} />
              <SignalPill type="funding" />
              <span className="ms-auto text-label text-text-muted">2h ago</span>
            </div>
            <p className="text-label font-bold uppercase text-text-muted">Prospect</p>
            <p className="mt-1 text-small font-bold">
              Ahmad Khalil <span className="font-normal text-text-muted">· Acme Corp</span>
            </p>
            <ul className="mt-4 space-y-1.5">
              {[
                "Acme Corp recently raised $20M in Series B funding.",
                "Fresh capital indicates aggressive growth and active sales hiring.",
                "Strong ICP match in the regional B2B SaaS sector.",
              ].map((r) => (
                <li key={r} className="flex gap-2 text-small text-text-muted">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-badge bg-primary" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-card border border-secondary/25 bg-secondary/[0.06] p-4">
              <p className="mb-1.5 flex items-center gap-1.5 text-small font-semibold text-secondary-hover">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                NABD AI Recommendation
              </p>
              <p className="text-small text-text">
                Time-sensitive. Reach out today, before the budget is committed.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Problem band */}
      <section className="border-b border-border bg-primary py-20 text-text-inverse">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="max-w-3xl text-h1">
            Finding leads isn&apos;t the problem.
            <span className="text-white/45"> Finding the right leads, on the day they&apos;re ready, is.</span>
          </h2>
          <p lang="ar" dir="rtl" className="mt-4 w-fit text-h3 text-white/55">
            المشكلة ليست في إيجاد العملاء، بل في إيجاد العميل الصحيح في اللحظة الصحيحة.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section id="product" className="border-b border-border py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-label font-bold uppercase text-text-muted">Capabilities</p>
          <h2 className="mt-2 text-h1">Six parts, one loop.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ Icon, t, ar, d }) => (
              <Card key={t} interactive className="p-6">
                <Icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-h3">
                  {t} <span lang="ar" className="text-small font-medium text-text-muted">· {ar}</span>
                </h3>
                <p className="mt-2 text-small leading-relaxed text-text-muted">{d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — the board's four motion frames */}
      <section id="how" className="border-b border-border bg-bg-subtle py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-label font-bold uppercase text-text-muted">How it works</p>
          <h2 className="mt-2 text-h1">Signal → Prospect → Score → Opportunity.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {STEPS.map(([tag, title, body], i) => (
              <li key={tag}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-avatar bg-primary text-small font-bold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <span className="text-label font-bold uppercase text-text-muted">{tag}</span>
                </div>
                <h3 className="text-h3">{title}</h3>
                <p className="mt-2 text-small leading-relaxed text-text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Agency */}
      <section className="border-b border-border py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="text-label font-bold uppercase text-text-muted">Agency mode</p>
            <h2 className="mt-2 text-h1">One NABD. Every client.</h2>
            <p lang="ar" dir="rtl" className="mt-3 w-fit text-h3 text-text-muted">نبض واحد. كل عملائك.</p>
            <p className="mt-5 max-w-lg text-body text-text-muted">
              Run signals, agents, campaigns and pipeline for every client from one workspace —
              with their branding on the reports, not yours.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Client signals", "Campaigns", "Shared pipeline", "White-label reporting"].map((x) => (
              <Card key={x} className="p-5">
                <Check className="h-5 w-5 text-secondary" aria-hidden="true" />
                <p className="mt-3 text-small font-semibold">{x}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-border bg-bg-subtle py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-label font-bold uppercase text-text-muted">Pricing</p>
          <h2 className="mt-2 text-h1">Simple pricing. Serious signal.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PLANS.map((p) => (
              <Card key={p.name} className={p.popular ? "border-secondary p-6 shadow-md" : "p-6"}>
                <div className="flex items-center justify-between">
                  <h3 className="text-h3">{p.name}</h3>
                  {p.popular && (
                    <span className="rounded-badge bg-accent/15 px-2.5 py-1 text-label font-semibold text-accent-hover">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-display tabular-nums">{p.price}</p>
                <p className="mt-1 text-small text-text-muted">{p.note}</p>
                <ul className="mt-6 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-small text-text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/app"
                  className={
                    "mt-7 inline-flex h-11 w-full items-center justify-center rounded-button text-small font-semibold transition-colors focus-ring " +
                    (p.popular
                      ? "bg-secondary text-white hover:bg-secondary-hover"
                      : "border border-border text-text hover:bg-surface-hover")
                  }
                >
                  {p.cta}
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-[760px] px-6">
          <h2 className="text-h1">Questions worth asking.</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-h3 focus-ring">
                  {q}
                  <span className="text-text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-body leading-relaxed text-text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 text-text-inverse">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-display">Turn signals into sales.</h2>
          <p lang="ar" dir="rtl" className="mx-auto mt-3 w-fit text-h2 text-white/55">
            نحوّل إشارات السوق إلى مبيعات.
          </p>
          <Link
            href="/app"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-button bg-secondary px-8 text-body font-semibold text-white transition-colors hover:bg-secondary-hover focus-ring"
          >
            Start Free
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6">
          <Logo size={18} />
          <p className="text-small text-text-muted">
            © {new Date().getFullYear()} NABD. Know who to reach. Know why now.
          </p>
        </div>
      </footer>
    </div>
  );
}
