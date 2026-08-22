import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SignalField } from "@/components/brand/SignalField";
import { Card } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { Reveal } from "@/components/ui/Reveal";
import { FlowDiagram } from "@/components/marketing/FlowDiagram";
import { FloatingTilt } from "@/components/marketing/FloatingTilt";
import { HeroOrb } from "@/components/marketing/HeroOrb";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";
import { CAPABILITIES, PLANS, FAQ } from "@/lib/marketing-data";

export default function MarketingHome() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />

      {/* Hero */}
      {/* No border-b here on purpose: a hard straight line drawn across the
          wavy SignalField graphic below read as a visible "cut" seam between
          this section and the next — the waves themselves are the boundary. */}
      <section className="relative overflow-hidden pb-32 sm:pb-40">
        {/* Layered, glowing signal waves, pinned to the very bottom strip so they
            never cross the headline or CTA row above (extra pb- on the section
            reserves that space instead of letting content and art overlap). */}
        <SignalField className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] w-full sm:h-[180px]" />
        <HeroOrb />

        {/* z-10 here is load-bearing, not decorative: HeroOrb is absolutely
            positioned in DOM order right before this div with no z-index of
            its own, so without an explicit stacking order the orb's
            negative-z-index glow layer (::before) could paint either above
            or below this content depending on browser stacking-context
            quirks — real bug caught by actually watching the page render,
            not assuming a screenshot proved it worked. */}
        <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-16 px-6 pt-16 sm:pt-24 lg:grid-cols-2">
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
                href="/signup"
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
          <FloatingTilt>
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
          </FloatingTilt>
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
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-label font-bold uppercase text-text-muted">Capabilities</p>
              <h2 className="mt-2 text-h1">Six parts, one loop.</h2>
            </div>
            <Link href="/product" className="inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">
              See the full product tour
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ Icon, t, ar, d }, i) => (
              <Reveal key={t} delay={i * 60}>
                <Card interactive className="h-full p-6">
                  <Icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 text-h3">
                    {t} <span lang="ar" className="text-small font-medium text-text-muted">· {ar}</span>
                  </h3>
                  <p className="mt-2 text-small leading-relaxed text-text-muted">{d}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — animated 3D flow, the board's four motion frames */}
      <section id="how" className="relative overflow-hidden border-b border-border py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 420px at 50% -10%, color-mix(in srgb, var(--color-secondary) 6%, transparent), transparent 60%), var(--color-bg-subtle)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-6">
          <p className="text-label font-bold uppercase text-text-muted">How it works</p>
          <h2 className="mt-2 text-h1">Signal → Prospect → Score → Opportunity.</h2>
          <div className="mt-14">
            <FlowDiagram />
          </div>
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
            <Link href="/agency" className="mt-5 inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">
              Explore agency mode
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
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
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-label font-bold uppercase text-text-muted">Pricing</p>
              <h2 className="mt-2 text-h1">Simple pricing. Serious signal.</h2>
            </div>
            <Link href="/pricing" className="inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">
              Full plan comparison
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
              <Card className={p.popular ? "h-full border-secondary p-6 shadow-md" : "h-full p-6"}>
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
                  href={p.cta === "Contact Sales" ? "/agency" : "/signup"}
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-[760px] px-6">
          <h2 className="text-h1">Questions worth asking.</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQ.map(([q, a], i) => (
              <Reveal key={q} delay={i * 50}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-h3 focus-ring">
                  {q}
                  <span className="text-text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-body leading-relaxed text-text-muted">{a}</p>
              </details>
              </Reveal>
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
            href="/signup"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-button bg-secondary px-8 text-body font-semibold text-white transition-colors hover:bg-secondary-hover focus-ring"
          >
            Start Free
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
