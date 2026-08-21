import Link from "next/link";
import { ArrowRight, Check, Building2 } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";

const FEATURES = [
  "Multi-client workspaces from one login",
  "White-label branding on every client report",
  "Shared pipeline and campaign templates across accounts",
  "Per-client usage and billing, rolled up for you",
  "A dedicated success manager",
];

export default function AgencyPage() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />

      <section className="border-b border-border py-20 text-center">
        <div className="mx-auto max-w-[760px] px-6">
          <Building2 className="mx-auto h-10 w-10 text-secondary" />
          <h1 className="mt-4 text-display">One NABD. Every client.</h1>
          <p lang="ar" dir="rtl" className="mx-auto mt-2 w-fit text-h3 text-text-muted">نبض واحد. كل عملائك.</p>
          <p className="mx-auto mt-4 max-w-lg text-body text-text-muted">
            Run signals, campaigns and pipeline for every client from one workspace — with their
            branding on the reports, not yours.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-button bg-secondary px-7 text-body font-semibold text-white shadow-sm hover:bg-secondary-hover focus-ring">
              Start Free
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <a href="mailto:sales@nabd.ai" className="inline-flex h-12 items-center rounded-button border border-border px-6 text-body font-semibold text-text hover:bg-surface-hover focus-ring">
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[760px] px-6">
          <ul className="space-y-4">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-body text-text">{f}</span>
              </li>
            ))}
          </ul>
          <Card className="mt-10 p-6 text-center">
            <p className="text-small text-text-muted">Already a customer?</p>
            <Link href="/app/agency" className="mt-2 inline-flex items-center gap-1 text-small font-semibold text-secondary hover:text-secondary-hover focus-ring">
              Open your agency dashboard
              <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </Card>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
