"use client";
import React from "react";
import Link from "next/link";
import { Sparkles, ExternalLink } from "lucide-react";
import { Card, SectionLabel, EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Drawer, useToast } from "@/components/ui/overlays";
import { SIGNALS } from "@/lib/demo-data";

type Brief = { id: string; prospectId: string; status: "generating" | "ready" };

export default function ResearchHubPage() {
  const toast = useToast();
  const [briefs, setBriefs] = React.useState<Brief[]>([
    { id: "b1", prospectId: "ahmad-khalil", status: "ready" },
    { id: "b2", prospectId: "sara-alami", status: "ready" },
  ]);
  const [open, setOpen] = React.useState<Brief | null>(null);

  const generate = (prospectId: string) => {
    const id = `b-${Date.now()}`;
    setBriefs((prev) => [{ id, prospectId, status: "generating" }, ...prev]);
    toast({ tone: "info", text: "Generating research brief…" });
    setTimeout(() => {
      setBriefs((prev) => prev.map((b) => (b.id === id ? { ...b, status: "ready" } : b)));
      toast({ tone: "success", text: "Brief ready" });
    }, 1800);
  };

  const remaining = SIGNALS.filter((s) => !briefs.some((b) => b.prospectId === s.prospect.id));

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Research Hub</h1>
        <p className="mt-1 text-small text-text-muted">
          AI-generated and manual research briefs — every claim carries its source.
        </p>
      </header>

      {remaining.length > 0 && (
        <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="text-small text-text-muted">
            {remaining.length} prospect{remaining.length > 1 ? "s" : ""} without a brief yet.
          </p>
          <Button size="sm" leftIcon={<Sparkles className="h-4 w-4" />} onClick={() => generate(remaining[0].prospect.id)}>
            Generate for {remaining[0].prospect.name}
          </Button>
        </Card>
      )}

      {briefs.length === 0 ? (
        <EmptyState title="No briefs yet" description="Generate one from a prospect above." />
      ) : (
        <div className="space-y-3">
          {briefs.map((b) => {
            const signal = SIGNALS.find((s) => s.prospect.id === b.prospectId);
            if (!signal) return null;
            return (
              <Card key={b.id} interactive className="flex items-center justify-between gap-4 p-5" onClick={() => b.status === "ready" && setOpen(b)}>
                <div>
                  <p className="text-small font-bold">{signal.prospect.name} · {signal.prospect.company}</p>
                  <p className="mt-0.5 text-label text-text-muted">
                    {b.status === "generating" ? "Generating…" : "Ready"}
                  </p>
                </div>
                {b.status === "generating" ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
                ) : (
                  <Button size="sm" variant="secondary">Open brief</Button>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <Drawer open={!!open} onClose={() => setOpen(null)} title="Research brief">
        {open && (() => {
          const signal = SIGNALS.find((s) => s.prospect.id === open.prospectId)!;
          return (
            <div className="space-y-5">
              <div>
                <p className="text-h3">{signal.prospect.name}</p>
                <p className="text-small text-text-muted">{signal.prospect.title} · {signal.prospect.company}</p>
              </div>
              <div>
                <SectionLabel className="mb-2">Key findings</SectionLabel>
                <ul className="space-y-2">
                  {signal.why.map((w) => (
                    <li key={w} className="flex items-start gap-2 text-small text-text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-badge bg-primary" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionLabel className="mb-2">Sources</SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {["Company filing", "News wire", "LinkedIn"].map((s) => (
                    <span key={s} className="inline-flex items-center gap-1 rounded-badge bg-bg-subtle px-2.5 py-1 text-label text-text-muted">
                      <ExternalLink className="h-3 w-3" /> {s}
                    </span>
                  ))}
                </div>
              </div>
              <Link href={`/app/prospects/${signal.prospect.id}`}>
                <Button variant="secondary" block>Open prospect</Button>
              </Link>
            </div>
          );
        })()}
      </Drawer>
    </div>
  );
}
