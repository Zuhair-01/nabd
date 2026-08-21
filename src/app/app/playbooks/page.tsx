"use client";
import React from "react";
import { Timeline } from "@/components/ui/data";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { usePersistentState } from "@/lib/usePersistentState";

type Playbook = {
  id: string;
  name: string;
  description: string;
  steps: { id: string; label: string; agent: string }[];
  active: boolean;
};

const PLAYBOOKS: Playbook[] = [
  {
    id: "funding-response",
    name: "Funding round response",
    description: "Fires the moment a funding signal clears score 85 — research, draft, and queue for approval within minutes.",
    steps: [
      { id: "1", label: "Signal Scout detects funding round", agent: "Signal Scout" },
      { id: "2", label: "Research Agent builds sourced brief", agent: "Research Agent" },
      { id: "3", label: "Outreach Drafter writes first message", agent: "Outreach Drafter" },
      { id: "4", label: "Draft lands in Approval Queue", agent: "System" },
    ],
    active: true,
  },
  {
    id: "hiring-surge",
    name: "Hiring surge nurture",
    description: "Groups multiple hiring signals from the same company into one enriched, sequenced outreach.",
    steps: [
      { id: "1", label: "3+ hiring signals detected at one company", agent: "Signal Scout" },
      { id: "2", label: "Enrichment Bot fills buying-committee gaps", agent: "Enrichment Bot" },
      { id: "3", label: "Sequence Builder assembles a 3-step sequence", agent: "System" },
    ],
    active: false,
  },
];

export default function PlaybooksPage() {
  const toast = useToast();
  const [playbooks, setPlaybooks] = usePersistentState<Playbook[]>("nabd.playbooks", PLAYBOOKS);

  const activate = (id: string) => {
    setPlaybooks((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
    const p = playbooks.find((p) => p.id === id);
    toast({ tone: "success", text: p?.active ? "Playbook paused" : "Playbook activated" });
  };

  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <header>
        <h1 className="text-h1">Playbooks</h1>
        <p className="mt-1 text-small text-text-muted">Pre-built multi-agent workflows — activate, customize, monitor.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {playbooks.map((p) => (
          <Card key={p.id} className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-h3">{p.name}</p>
                <p className="mt-1 text-small text-text-muted">{p.description}</p>
              </div>
              {p.active && <span className="shrink-0 rounded-badge bg-secondary/10 px-2.5 py-1 text-label font-semibold text-secondary">Active</span>}
            </div>
            <div className="mt-5">
              <SectionLabel className="mb-3">Steps</SectionLabel>
              <Timeline items={p.steps.map((s) => ({ id: s.id, title: s.label, meta: s.agent, tone: "action" as const }))} />
            </div>
            <Button className="mt-5" variant={p.active ? "secondary" : "primary"} onClick={() => activate(p.id)}>
              {p.active ? "Pause playbook" : "Activate playbook"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
