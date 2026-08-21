import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { Reveal } from "@/components/ui/Reveal";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";
import { CAPABILITIES } from "@/lib/marketing-data";
import { cn } from "@/lib/cn";

export const metadata = { title: "Product — NABD" };

export default function ProductPage() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />

      <section className="border-b border-border py-20 text-center">
        <div className="mx-auto max-w-[760px] px-6">
          <p className="text-label font-bold uppercase text-text-muted">Product</p>
          <h1 className="mt-2 text-display">Every part of the loop, in depth.</h1>
          <p className="mt-4 text-body text-text-muted">
            Six capabilities, one continuous loop: detect, identify, score, research, personalize, engage.
          </p>
        </div>
      </section>

      {CAPABILITIES.map(({ Icon, t, ar, long }, i) => (
        <section key={t} className={cn("border-b border-border py-16", i % 2 === 1 && "bg-bg-subtle")}>
          <div className="mx-auto max-w-[1200px] px-6">
            <div
              className={cn(
                "grid items-center gap-12 lg:grid-cols-2",
                i % 2 === 1 && "lg:[&>*:first-child]:order-2"
              )}
            >
              <Reveal>
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-card bg-secondary/10 text-secondary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-h1">
                    {t} <span lang="ar" className="text-h3 font-medium text-text-muted">· {ar}</span>
                  </h2>
                  <p className="mt-4 max-w-lg text-body leading-relaxed text-text-muted">{long}</p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <ProductMock feature={t} />
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-primary py-20 text-text-inverse">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-display">See it on your own signals.</h2>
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

/** A small, real-looking mock per capability — not a generic illustration placeholder. */
function ProductMock({ feature }: { feature: string }) {
  if (feature === "Signals") {
    return (
      <Card className="space-y-3 p-5">
        {(["funding", "hiring", "intent"] as const).map((t) => (
          <div key={t} className="flex items-center gap-3 rounded-button bg-bg-subtle p-3">
            <ScoreRing score={t === "funding" ? 94 : t === "hiring" ? 87 : 73} size={32} />
            <SignalPill type={t} />
          </div>
        ))}
      </Card>
    );
  }
  if (feature === "Scoring") {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-5">
          <ScoreRing score={94} size={64} />
          <div className="flex-1 space-y-2">
            {[["ICP Fit", 96], ["Signal Strength", 92], ["Timing", 89]].map(([l, v]) => (
              <div key={l as string} className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-label text-text-muted">{l}</span>
                <div className="h-1.5 flex-1 rounded-badge bg-border">
                  <div className="h-full rounded-badge bg-secondary" style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    );
  }
  return (
    <Card className="p-5">
      <p className="text-label font-bold uppercase text-text-muted">Ahmad Khalil · Acme Corp</p>
      <div className="mt-3 rounded-card border border-secondary/25 bg-secondary/[0.06] p-4">
        <p className="text-small text-text">
          Time-sensitive. Reach out today, before the budget is committed.
        </p>
      </div>
    </Card>
  );
}
