import { Search, Radar, Target, Gauge, Send, Bot, CreditCard } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";

const CATEGORIES = [
  { Icon: Radar, title: "Signals", articles: ["How signals are detected", "Signal types and sources", "Adjusting signal sensitivity"] },
  { Icon: Target, title: "ICP & Scoring", articles: ["Building your ICP", "Understanding the score formula", "Why a score dropped"] },
  { Icon: Send, title: "Outreach", articles: ["The approval queue, explained", "Editing an AI draft", "Sequence best practices"] },
  { Icon: Bot, title: "Agents", articles: ["What each agent does", "Pausing and resuming agents", "Agent activity logs"] },
  { Icon: Gauge, title: "Analytics", articles: ["Reading the pipeline funnel", "Exporting reports"] },
  { Icon: CreditCard, title: "Billing", articles: ["Upgrading your plan", "Seats and usage", "Invoices"] },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />
      <div className="mx-auto max-w-[1000px] px-6 py-16">
        <h1 className="text-display text-center">How can we help?</h1>
        <div className="relative mx-auto mt-8 max-w-[520px]">
          <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" style={{ insetInlineStart: "0.875rem" }} />
          <input
            type="search"
            placeholder="Search articles…"
            className="h-12 w-full rounded-button border border-border bg-surface ps-10 pe-4 text-small text-text placeholder:text-text-muted focus-ring focus:border-secondary"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ Icon, title, articles }) => (
            <Card key={title} className="p-5">
              <Icon className="h-6 w-6 text-secondary" />
              <h2 className="mt-3 text-h3">{title}</h2>
              <ul className="mt-3 space-y-2">
                {articles.map((a) => (
                  <li key={a}>
                    <a href="#" className="text-small text-text-muted hover:text-secondary focus-ring">{a}</a>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}
