"use client";
import React from "react";
import Link from "next/link";
import { Card, Avatar, SectionLabel, EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Target, Mail } from "lucide-react";
import { StatePill } from "@/components/ui/StatePill";
import { FilterChipBar } from "@/components/ui/data";
import { useSearch } from "@/components/shell/AppShell";
import type { ContactRow, CompanyRow } from "@/lib/db";

type Contact = ContactRow & { company: CompanyRow };

/**
 * Real Prospects — was entirely lib/demo-data.ts (fake people, a fake
 * per-person FIT×SIGNAL×TIMING score) until a frontend audit caught it.
 * The real schema has no per-contact score — only Hunter's own real
 * confidence% exists at the contact level — so bands are confidence-based
 * (Strong/Medium/Low), not a fabricated opportunity score. No per-contact
 * detail page: real Hunter data is just name/title/email/confidence/
 * company, thin enough that a dedicated detail route would be mostly
 * empty — a known, documented scope cut, not silently dropped.
 */
export default function ProspectsPage() {
  const query = useSearch();
  const [band, setBand] = React.useState("all");
  const [contacts, setContacts] = React.useState<Contact[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/contacts")
      .then((r) => r.json())
      .then((d) => {
        setContacts(d.contacts ?? []);
        setLoading(false);
      });
  }, []);

  const rows = contacts
    .filter((c) => {
      const q = query.trim().toLowerCase();
      if (q && ![c.name, c.title, c.company.name].join(" ").toLowerCase().includes(q)) return false;
      const conf = c.confidence ?? 0;
      if (band === "high") return conf >= 80;
      if (band === "mid") return conf >= 50 && conf < 80;
      if (band === "low") return conf < 50;
      return true;
    })
    .sort((a, b) => (b.confidence ?? 0) - (a.confidence ?? 0));

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Prospects</h1>
          <p className="mt-1 text-small text-text-muted">Every real contact found via Hunter.io, ranked by real confidence.</p>
        </div>
        <Link href="/app/icp">
          <Button variant="secondary" leftIcon={<Target className="h-4 w-4" />}>
            ICP Builder
          </Button>
        </Link>
      </header>

      <FilterChipBar
        filters={[
          { id: "all", label: "All", count: contacts.length },
          { id: "high", label: "Strong" },
          { id: "mid", label: "Medium" },
          { id: "low", label: "Low" },
        ]}
        active={band}
        onChange={setBand}
      />

      {loading ? (
        <Card className="p-10 text-center text-small text-text-muted">Loading real data…</Card>
      ) : contacts.length === 0 ? (
        <EmptyState
          title="No contacts yet"
          description="Find real contacts via Hunter from a company's signal card on the Pulse Feed."
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-start">
              <thead>
                <tr className="border-b border-border bg-bg-subtle text-start">
                  {["Prospect", "Company", "Confidence", "Email"].map((h) => (
                    <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((c) => {
                  const conf = c.confidence ?? 0;
                  const tone = conf >= 80 ? "strong" : conf >= 50 ? "medium" : "low";
                  return (
                    <tr key={c.id} className="transition-colors hover:bg-surface-hover" style={{ transitionDuration: "var(--duration-micro)" }}>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-3">
                          <Avatar name={c.name ?? c.email ?? "?"} size={32} />
                          <span className="min-w-0">
                            <span className="block truncate text-small font-semibold text-text">{c.name ?? "Unknown"}</span>
                            <span className="block truncate text-label text-text-muted">{c.title ?? "—"}</span>
                          </span>
                        </span>
                      </td>
                      <td className="px-4 py-3 text-small text-text-muted">{c.company.name}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2">
                          <StatePill state={tone as "strong" | "medium" | "low"} />
                          <span className="tabular-nums text-label text-text-muted">{conf}%</span>
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {c.email && (
                          <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 text-small text-secondary hover:text-secondary-hover focus-ring">
                            <Mail className="h-3.5 w-3.5" />
                            {c.email}
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {rows.length === 0 && (
            <div className="p-10 text-center">
              <SectionLabel>No matching prospects</SectionLabel>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
