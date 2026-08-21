import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";
import { PLANS, FEATURE_MATRIX, FAQ } from "@/lib/marketing-data";

export const metadata = { title: "Pricing — NABD" };

export default function PricingPage() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <p className="text-label font-bold uppercase text-text-muted">Pricing</p>
          <h1 className="mt-2 text-display">Simple pricing. Serious signal.</h1>
          <p className="mx-auto mt-4 max-w-lg text-body text-text-muted">
            Every plan includes the human-in-the-loop approval queue — there is no tier where
            NABD sends on its own.
          </p>
        </div>
      </section>

      <section className="border-b border-border pb-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <Card className={p.popular ? "h-full border-secondary p-6 shadow-md" : "h-full p-6"}>
                <div className="flex items-center justify-between">
                  <h2 className="text-h3">{p.name}</h2>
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
                    "mt-7 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-button text-small font-semibold transition-colors focus-ring " +
                    (p.popular
                      ? "bg-secondary text-white hover:bg-secondary-hover"
                      : "border border-border text-text hover:bg-surface-hover")
                  }
                >
                  {p.cta}
                  <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Feature matrix */}
      <section className="border-b border-border bg-bg-subtle py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-h1">Compare every feature.</h2>
          <div className="mt-8 overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full min-w-[600px] text-start">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-start text-label font-bold uppercase text-text-muted">Feature</th>
                  {PLANS.map((p) => (
                    <th key={p.name} className="p-4 text-start text-label font-bold uppercase text-text-muted">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {FEATURE_MATRIX.map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 text-small font-medium text-text">{row.label}</td>
                    {[row.starter, row.pro, row.agency].map((v, i) => (
                      <td key={i} className="p-4">
                        {typeof v === "string" ? (
                          <span className="text-small font-semibold tabular-nums text-text">{v}</span>
                        ) : v ? (
                          <Check className="h-4 w-4 text-secondary" aria-label="Included" />
                        ) : (
                          <Minus className="h-4 w-4 text-border-strong" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[760px] px-6">
          <h2 className="text-h1">Pricing questions.</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-h3 focus-ring">
                  {q}
                  <span className="text-text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-body leading-relaxed text-text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
