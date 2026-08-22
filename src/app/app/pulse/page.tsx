"use client";
import React from "react";
import { Activity, ExternalLink, RefreshCw, Upload, Mail, PenLine, Send } from "lucide-react";
import { Card, SectionLabel, EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SignalPill } from "@/components/ui/SignalPill";
import { FilterChipBar } from "@/components/ui/data";
import { useToast } from "@/components/ui/overlays";
import { useSearch } from "@/components/shell/AppShell";
import { cn } from "@/lib/cn";
import type { SignalRow, CompanyRow, ContactRow, SignalType, DraftRow } from "@/lib/db";

type Signal = SignalRow & { company: CompanyRow };
type Draft = DraftRow & { company: CompanyRow; contact: ContactRow };
type FilterId = "active" | "high" | "recent" | "funding" | "hiring";

/**
 * The Pulse Feed — unified onto the real pipeline (Phase 2c). Was two
 * surfaces (this page on lib/demo-data.ts, /app/live on the real DB) until
 * the real pipeline was trusted end to end; now this is the only one, and
 * /app/live redirects here (see next.config.ts). Every card shows only
 * what's real: a real headline, a real source link, real Hunter contacts —
 * no fabricated "why" reasoning or AI copy, because none of that exists
 * for a plain news headline. Import/scan controls (from the old /app/live)
 * live in a collapsible panel so returning users land on the feed, not a form.
 */
export default function PulsePage() {
  const toast = useToast();
  const query = useSearch();
  const [signals, setSignals] = React.useState<Signal[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<FilterId>("active");
  const [cursor, setCursor] = React.useState(-1);
  const [sourcesOpen, setSourcesOpen] = React.useState(false);
  const [csv, setCsv] = React.useState("");
  const [importing, setImporting] = React.useState(false);
  const [scanning, setScanning] = React.useState(false);
  const [enrichingId, setEnrichingId] = React.useState<string | null>(null);
  const [contactsByCompany, setContactsByCompany] = React.useState<Record<string, ContactRow[]>>({});
  const [drafts, setDrafts] = React.useState<Draft[]>([]);
  const [draftsOpen, setDraftsOpen] = React.useState(false);
  const [draftingContactId, setDraftingContactId] = React.useState<string | null>(null);
  const [sendingId, setSendingId] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/signals");
    const data = await res.json();
    setSignals(data.signals ?? []);
    setLoading(false);
  }, []);

  const loadDrafts = React.useCallback(async () => {
    const res = await fetch("/api/drafts");
    const data = await res.json();
    setDrafts(data.drafts ?? []);
  }, []);

  React.useEffect(() => {
    load();
    loadDrafts();
  }, [load, loadDrafts]);

  const filters = [
    { id: "active", label: "All signals" },
    { id: "high", label: "High score (70+)" },
    { id: "recent", label: "Last 24h" },
    { id: "funding", label: "Funding" },
    { id: "hiring", label: "Hiring" },
  ];

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return signals.filter((s) => {
      const hay = [s.company.name, s.company.domain, s.headline, s.type].join(" ").toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (filter === "high") return s.score >= 70;
      if (filter === "recent") return Date.now() - new Date(s.detectedAt).getTime() < 24 * 60 * 60 * 1000;
      if (filter === "funding") return s.type === "funding";
      if (filter === "hiring") return s.type === "hiring";
      return true;
    });
  }, [signals, query, filter]);

  React.useEffect(() => {
    setCursor((c) => (c < 0 ? c : Math.min(c, visible.length - 1)));
  }, [visible.length]);

  // j/k move, Enter opens the real source article — no fake "approve & send"
  // step exists for real leads yet, so there is nothing honest to bind to "a".
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const current = visible[cursor];
      if (e.key === "j") setCursor((c) => Math.min(c + 1, visible.length - 1));
      else if (e.key === "k") setCursor((c) => Math.max(c - 1, 0));
      else if (e.key === "Enter" && current) window.open(current.sourceUrl, "_blank", "noopener,noreferrer");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, cursor]);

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

  const doDraft = async (companyId: string, contactId: string, signal: Signal | null) => {
    setDraftingContactId(contactId);
    const res = await fetch("/api/drafts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyId, contactId, signal }),
    });
    const data = await res.json();
    setDraftingContactId(null);
    if (res.ok) {
      toast({ tone: "success", text: "Draft composed — review it under Drafts before sending" });
      setDraftsOpen(true);
      loadDrafts();
    } else {
      toast({ tone: "danger", text: data.error ?? "Failed to compose draft" });
    }
  };

  // The one deliberately-unfired action: real code, real provider wiring
  // (lib/email.ts), but sending needs a real RESEND_API_KEY that this
  // session never configured — so this always fails safe until it is.
  const doSend = async (draftId: string) => {
    setSendingId(draftId);
    const res = await fetch(`/api/drafts/${draftId}/send`, { method: "POST" });
    const data = await res.json();
    setSendingId(null);
    if (res.ok) {
      toast({ tone: "success", text: "Sent" });
      loadDrafts();
    } else {
      toast({ tone: "danger", text: data.error ?? "Send failed" });
      loadDrafts();
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h1">Pulse Feed</h1>
            <span className="inline-flex items-center gap-1.5 rounded-badge bg-accent/12 px-2.5 py-1 text-label font-semibold text-accent-hover">
              <span className="h-1.5 w-1.5 rounded-badge bg-accent nabd-pulse" aria-hidden="true" />
              <span className="tabular-nums">{signals.length}</span> real signals
            </span>
          </div>
          <p className="mt-1 text-small text-text-muted">Real companies, real free news signals, real Hunter.io contacts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setDraftsOpen((v) => !v)}>
            {draftsOpen ? "Hide drafts" : `Drafts (${drafts.length})`}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setSourcesOpen((v) => !v)}>
            {sourcesOpen ? "Hide sources" : "Manage sources"}
          </Button>
        </div>
      </header>

      {draftsOpen && (
        <Card className="space-y-4 p-6">
          <SectionLabel>Outreach drafts</SectionLabel>
          <p className="text-small text-text-muted">
            Real drafts composed from real signal/contact facts — review and edit before sending.
            Sending needs a real email provider configured; until then Send fails safe with a clear error.
          </p>
          {drafts.length === 0 ? (
            <p className="text-small text-text-muted">No drafts yet — use &quot;Draft outreach&quot; on an enriched contact below.</p>
          ) : (
            <ul className="space-y-3">
              {drafts.map((d) => (
                <li key={d.id} className="rounded-button border border-border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-small font-semibold text-text">{d.subject}</p>
                      <p className="text-label text-text-muted">
                        To {d.contact.name ?? d.contact.email} · {d.company.name} ·{" "}
                        <span className={cn(d.status === "sent" && "text-success", d.status === "failed" && "text-danger")}>
                          {d.status}
                        </span>
                      </p>
                    </div>
                    <Button
                      size="sm"
                      leftIcon={<Send className="h-3.5 w-3.5" />}
                      loading={sendingId === d.id}
                      disabled={d.status === "sent"}
                      onClick={() => doSend(d.id)}
                    >
                      {d.status === "sent" ? "Sent" : "Send"}
                    </Button>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-small text-text-muted">{d.body}</p>
                  {d.error && <p className="mt-2 text-small text-danger">{d.error}</p>}
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {sourcesOpen && (
        <Card className="space-y-4 p-6">
          <SectionLabel>Import real companies</SectionLabel>
          <textarea
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            placeholder={"One per line: Company Name, domain.com, City, Industry, Headcount (last two optional)\nAcme Corp, acme.com, Riyadh, B2B SaaS, 120"}
            className="h-24 w-full resize-none rounded-button border border-border bg-bg-subtle p-3 font-mono text-small text-text focus-ring focus:border-secondary"
          />
          <div className="flex flex-wrap gap-3">
            <Button leftIcon={<Upload className="h-4 w-4" />} loading={importing} onClick={doImport}>
              Import
            </Button>
            <Button variant="secondary" leftIcon={<RefreshCw className="h-4 w-4" />} loading={scanning} onClick={doScan}>
              Scan for new signals (free)
            </Button>
          </div>
        </Card>
      )}

      <FilterChipBar
        filters={filters}
        active={filter}
        onChange={(id) => setFilter(id as FilterId)}
        className="sticky top-0 z-10 -mx-1 bg-bg-subtle/90 px-1 py-2 backdrop-blur"
      />

      {loading ? (
        <Card className="p-10 text-center text-small text-text-muted">Loading real data…</Card>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<Activity className="h-8 w-8" />}
          title="No signals yet"
          description="Import real companies and scan for free public news signals from the sources panel above."
          action={
            <Button variant="secondary" onClick={() => setSourcesOpen(true)}>
              Manage sources
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {visible.map((s, i) => (
            <Card
              key={s.id}
              interactive
              className={cn(
                "space-y-4 p-5",
                i === cursor && "ring-2 ring-secondary/40 ring-offset-2 ring-offset-bg-subtle"
              )}
            >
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
                  <ul className="space-y-2">
                    {contactsByCompany[s.companyId].map((c) => (
                      <li key={c.id} className="flex items-center justify-between gap-3 text-small">
                        <div className="min-w-0">
                          <p className="truncate font-medium">{c.name ?? c.email}</p>
                          <p className="truncate text-text-muted">{c.title}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="tabular-nums text-label text-text-muted">{c.confidence}% conf.</span>
                          <Button
                            size="sm"
                            variant="secondary"
                            leftIcon={<PenLine className="h-3.5 w-3.5" />}
                            loading={draftingContactId === c.id}
                            onClick={() => doDraft(s.companyId, c.id, s)}
                          >
                            Draft outreach
                          </Button>
                        </div>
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

      <p className="pb-4 text-center text-label text-text-muted">j / k to move · Enter to open source</p>
    </div>
  );
}
