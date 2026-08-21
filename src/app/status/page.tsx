import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { MarketingNav, MarketingFooter } from "@/components/marketing/Chrome";

const COMPONENTS = [
  { name: "Signal ingestion", status: "operational" as const },
  { name: "Scoring engine", status: "operational" as const },
  { name: "Enrichment providers", status: "operational" as const },
  { name: "Outreach delivery", status: "operational" as const },
  { name: "API", status: "operational" as const },
];

const INCIDENTS = [
  { date: "2026-08-02", title: "Elevated enrichment latency", body: "One upstream provider was slow for ~40 minutes. Resolved, no data lost." },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen marketing-surface">
      <MarketingNav />
      <div className="mx-auto max-w-[800px] px-6 py-16">
        <Card className="flex items-center gap-3 border-success/30 bg-success/[0.06] p-5">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
          <div>
            <p className="text-h3">All systems operational</p>
            <p className="text-small text-text-muted">Last checked just now.</p>
          </div>
        </Card>

        <Card className="mt-6 divide-y divide-border overflow-hidden">
          {COMPONENTS.map((c) => (
            <div key={c.name} className="flex items-center justify-between p-4">
              <span className="text-small font-medium">{c.name}</span>
              <span className="inline-flex items-center gap-1.5 text-label font-semibold text-success">
                <span className="h-1.5 w-1.5 rounded-badge bg-success" />
                Operational
              </span>
            </div>
          ))}
        </Card>

        <h2 className="mt-10 text-h3">Incident history</h2>
        <div className="mt-4 space-y-3">
          {INCIDENTS.map((i) => (
            <Card key={i.title} className="p-4">
              <p className="text-label tabular-nums text-text-muted">{i.date}</p>
              <p className="mt-1 text-small font-semibold">{i.title}</p>
              <p className="mt-1 text-small text-text-muted">{i.body}</p>
            </Card>
          ))}
        </div>
      </div>
      <MarketingFooter />
    </div>
  );
}
