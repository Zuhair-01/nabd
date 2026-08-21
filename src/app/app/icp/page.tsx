"use client";
import React from "react";
import { X, Plus } from "lucide-react";
import { Card, SectionLabel, Input, Select } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { SIGNALS } from "@/lib/demo-data";

const INDUSTRIES = ["B2B SaaS", "Fintech", "E-commerce", "Healthtech"];
const REGIONS = ["MENA", "GCC", "Levant", "Global"];

export default function IcpBuilderPage() {
  const toast = useToast();
  const [industries, setIndustries] = React.useState<string[]>(["B2B SaaS"]);
  const [region, setRegion] = React.useState("MENA");
  const [minHeadcount, setMinHeadcount] = React.useState(50);
  const [maxHeadcount, setMaxHeadcount] = React.useState(500);

  const toggleIndustry = (i: string) =>
    setIndustries((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  // Demo match preview: how many of the seeded signals this criteria set would surface.
  const matches = SIGNALS.filter((s) => {
    const region_ok =
      region === "Global" ||
      (region === "MENA" && /Saudi|UAE|Qatar|Egypt|Jordan/.test(s.prospect.location)) ||
      (region === "GCC" && /Saudi|UAE|Qatar/.test(s.prospect.location)) ||
      (region === "Levant" && /Jordan/.test(s.prospect.location));
    return region_ok;
  });

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">ICP Builder</h1>
        <p className="mt-1 text-small text-text-muted">
          Define who is worth reaching once — every signal is judged against this automatically.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="space-y-6 p-6">
          <div>
            <SectionLabel className="mb-3">Industry</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((i) => {
                const on = industries.includes(i);
                return (
                  <button
                    key={i}
                    onClick={() => toggleIndustry(i)}
                    className={
                      "inline-flex items-center gap-1.5 rounded-badge border px-3 py-1.5 text-small font-semibold transition-colors focus-ring " +
                      (on ? "border-secondary/40 bg-secondary/10 text-secondary-hover" : "border-border bg-surface text-text-muted hover:bg-surface-hover")
                    }
                  >
                    {i}
                    {on && <X className="h-3 w-3" />}
                  </button>
                );
              })}
              <button className="inline-flex items-center gap-1 rounded-badge border border-dashed border-border-strong px-3 py-1.5 text-small text-text-muted hover:bg-surface-hover focus-ring">
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
          </div>

          <div>
            <SectionLabel className="mb-3">Headcount range</SectionLabel>
            <div className="flex items-center gap-3">
              <Input type="number" value={minHeadcount} onChange={(e) => setMinHeadcount(Number(e.target.value))} className="w-28" />
              <span className="text-text-muted">to</span>
              <Input type="number" value={maxHeadcount} onChange={(e) => setMaxHeadcount(Number(e.target.value))} className="w-28" />
              <span className="text-small text-text-muted">employees</span>
            </div>
          </div>

          <div>
            <SectionLabel className="mb-3">Region</SectionLabel>
            <Select value={region} onChange={(e) => setRegion(e.target.value)} className="w-48">
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </Select>
          </div>

          <Button onClick={() => toast({ tone: "success", text: "ICP saved" })}>Save ICP</Button>
        </Card>

        <Card className="p-5">
          <SectionLabel className="mb-2">Live match preview</SectionLabel>
          <p className="text-display tabular-nums">{matches.length}</p>
          <p className="text-small text-text-muted">prospects match this ICP right now</p>
          <ul className="mt-4 space-y-2 border-t border-border pt-4">
            {matches.slice(0, 4).map((m) => (
              <li key={m.id} className="flex items-center justify-between text-small">
                <span className="font-medium">{m.prospect.name}</span>
                <span className="text-text-muted">{m.prospect.company}</span>
              </li>
            ))}
            {matches.length === 0 && <li className="text-small text-text-muted">No current matches — widen your criteria.</li>}
          </ul>
        </Card>
      </div>
    </div>
  );
}
