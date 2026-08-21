"use client";
import React from "react";
import { ExternalLink, Search, RefreshCw, Upload, Mail } from "lucide-react";
import { Card, SectionLabel, EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { useToast } from "@/components/ui/overlays";
import type { SignalRow, CompanyRow, ContactRow, SignalType } from "@/lib/db";

type Signal = SignalRow & { company: CompanyRow };

/**
 * The real thing, separate from the polished /app/pulse demo: this page
 * reads and writes an actual Postgres database via the API routes under
 * src/app/api/. Import real companies, scan real free news signals, find
 * real emails via Hunter — nothing here is lib/demo-data.ts.
 */
export default function LivePage() {
  const toast = useToast();
  const [signals, setSignals] = React.useState<Signal[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [csv, setCsv] = React.useState("");
  const [importing, setImporting] = React.useState(false);
  const [scanning, setScanning] = React.useState(false);
  const [enrichingId, setEnrichingId] = React.useState<string | null>(null);
  const [contactsByCompany, setContactsByCompany] = React.useState<Record<string, ContactRow[]>>({});

  const load = React.useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/signals");
    const data = await res.json();
    setSignals(data.signals ?? []);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const doImport = async () => {
    if (!csv.trim()) return;
    setImporting(true);
    const res = await fetch("/api/companies/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ csv }),
    });
    const data = await res.json();
    setImporting(false);
    if (res.ok) {
      toast({ tone: "success", text: `Imported ${data.imported} of ${data.results.length} companies` });
      setCsv("");
    } else {
      toast({ tone: "danger", text: data.error ?? "Import failed" });
    }
  };

  const doScan = async () => {
    setScanning(true);
    const res = await fetch("/api/signals/scan", { method: "POST" });
    const data = await res.json();
    setScanning(false);
    if (res.ok) {
      toast({ tone: "success", text: `Scanned ${data.scannedCompanies} companies, found ${data.newSignals} new signals` });
      load();
    } else {
      toast({ tone: "danger", text: data.error ?? "Scan failed" });
    }
  };

  const doEnrich = async (companyId: string) => {
    setEnrichingId(companyId);
    const res = await fetch("/api/contacts/enrich", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyId }),
    });
    const data = await res.json();
    setEnrichingId(null);
    if (res.ok) {
      setContactsByCompany((prev) => ({ ...prev, [companyId]: data.contacts }));
      toast({ tone: data.found > 0 ? "success" : "info", text: data.found > 0 ? `Found ${data.found} contact(s) via Hunter` : "No public emails found for this domain" });
    } else {
      toast({ tone: "danger", text: data.error ?? "Enrichment failed" });
    }
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Live Pulse</h1>
        <p className="mt-1 text-small text-text-muted">
          Real companies you import, real free news signals, real Hunter.io email lookups — a genuinely separate
          pipeline from the demo Pulse Feed.
        </p>
      </header>

      <Card className="space-y-4 p-6">
        <SectionLabel>1. Import real companies</SectionLabel>
        <textarea
          value={csv}
          onChange={(e) => setCsv(e.target.value)}
          placeholder={"One per line: Company Name, domain.com, City (optional)\nAcme Corp, acme.com, Riyadh"}
          className="h-28 w-full resize-none rounded-button border border-border bg-bg-subtle p-3 font-mono text-small text-text focus-ring focus:border-secondary"
        />
        <div className="flex flex-wrap gap-3">
          <Button leftIcon={<Upload className="h-4 w-4" />} loading={importing} onClick={doImport}>
            Import
          </Button>
          <Button variant="secondary" leftIcon={<RefreshCw className="h-4 w-4" />} loading={scanning} onClick={doScan}>
            2. Scan for real signals (free)
          </Button>
        </div>
      </Card>

      {loading ? (
        <Card className="p-10 text-center text-small text-text-muted">Loading real data…</Card>
      ) : signals.length === 0 ? (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="No real signals yet"
          description="Import a few real companies above, then scan — free public news is checked for funding, hiring and leadership activity."
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {signals.map((s) => (
            <Card key={s.id} className="space-y-4 p-5">
              <div className="flex items-center gap-3">
                <ScoreRing score={s.score} size={40} />
                <SignalPill type={s.type as SignalType} />
                <a
                  href={s.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-auto inline-flex items-center gap-1 text-label text-text-muted hover:text-secondary"
                >
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div>
                <SectionLabel className="mb-1">{s.company.name}</SectionLabel>
                <p className="text-small leading-relaxed text-text">{s.headline}</p>
              </div>
              <div className="border-t border-border pt-3">
                {contactsByCompany[s.companyId]?.length ? (
                  <ul className="space-y-1.5">
                    {contactsByCompany[s.companyId].map((c) => (
                      <li key={c.id} className="flex items-center justify-between text-small">
                        <span className="font-medium">{c.name ?? c.email}</span>
                        <span className="text-text-muted">{c.title}</span>
                        <span className="tabular-nums text-label text-text-muted">{c.confidence}% conf.</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Button
                    size="sm"
                    variant="secondary"
                    leftIcon={<Mail className="h-3.5 w-3.5" />}
                    loading={enrichingId === s.companyId}
                    onClick={() => doEnrich(s.companyId)}
                  >
                    Find real contacts (Hunter)
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
