"use client";
import React from "react";
import { X, Plus } from "lucide-react";
import { Card, SectionLabel, Input, Select } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";

const INDUSTRIES = ["B2B SaaS", "Fintech", "E-commerce", "Healthtech"];
const REGIONS = ["MENA", "GCC", "Levant", "Global"];

export default function IcpBuilderPage() {
  const toast = useToast();
  const [industries, setIndustries] = React.useState<string[]>(["B2B SaaS"]);
  const [region, setRegion] = React.useState("MENA");
  const [minHeadcount, setMinHeadcount] = React.useState(50);
  const [maxHeadcount, setMaxHeadcount] = React.useState(500);
  const [matches, setMatches] = React.useState<number | null>(null);
  const [totalCompanies, setTotalCompanies] = React.useState<number | null>(null);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/icp")
      .then((r) => r.json())
      .then((data) => {
        if (!data.icp) return;
        setIndustries(data.icp.industries ?? []);
        setRegion(data.icp.region ?? "Global");
        setMinHeadcount(data.icp.minHeadcount ?? 0);
        setMaxHeadcount(data.icp.maxHeadcount ?? 1000000);
      })
      .catch(() => {});
  }, []);

  const toggleIndustry = (i: string) =>
    setIndustries((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/icp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industries, region, minHeadcount, maxHeadcount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to save ICP");
      setMatches(data.matches);
      setTotalCompanies(data.totalCompanies);
      toast({ tone: "success", text: "ICP saved — real signals now score against it" });
    } catch (e) {
      toast({ tone: "danger", text: e instanceof Error ? e.message : "Failed to save ICP" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">ICP Builder</h1>
        <p className="mt-1 text-small text-text-muted">
          Define who is worth reaching once — every real signal on the Pulse Feed is scored against this.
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
            <p className="mt-2 text-small text-text-muted">
              Only companies imported with a headcount column are checked against this — others score neutral, not penalized.
            </p>
          </div>

          <div>
            <SectionLabel className="mb-3">Region</SectionLabel>
            <Select value={region} onChange={(e) => setRegion(e.target.value)} className="w-48">
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </Select>
          </div>

          <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save ICP"}</Button>
        </Card>

        <Card className="p-5">
          <SectionLabel className="mb-2">Real match count</SectionLabel>
          <p className="text-display tabular-nums">{matches ?? "—"}</p>
          <p className="text-small text-text-muted">
            {totalCompanies != null
              ? `of ${totalCompanies} imported companies score 70+ against this ICP`
              : "save to check against your real imported companies"}
          </p>
        </Card>
      </div>
    </div>
  );
}
