"use client";
import React from "react";
import { Plus, GripVertical, Trash2, Clock } from "lucide-react";
import { Card, SectionLabel, Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";

type Step = { id: string; delayDays: number; subject: string; body: string };

const INITIAL: Step[] = [
  { id: "1", delayDays: 0, subject: "Initial outreach", body: "Hi {{first_name}}, noticed {{signal}} at {{company}}…" },
  { id: "2", delayDays: 3, subject: "Follow-up", body: "Following up on the note above — worth 15 minutes this week?" },
  { id: "3", delayDays: 7, subject: "Final touch", body: "Last note from me — happy to pick this back up whenever it's useful." },
];

export default function SequenceBuilderPage() {
  const toast = useToast();
  const [steps, setSteps] = React.useState<Step[]>(INITIAL);
  const [activeId, setActiveId] = React.useState(INITIAL[0].id);
  const active = steps.find((s) => s.id === activeId) ?? steps[0];

  const update = (id: string, patch: Partial<Step>) =>
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  const addStep = () => {
    const id = `${Date.now()}`;
    setSteps((prev) => [...prev, { id, delayDays: (prev.at(-1)?.delayDays ?? 0) + 4, subject: "New step", body: "" }]);
    setActiveId(id);
  };

  const removeStep = (id: string) => {
    setSteps((prev) => prev.filter((s) => s.id !== id));
    if (activeId === id) setActiveId(steps[0]?.id ?? "");
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">Sequence Builder</h1>
        <p className="mt-1 text-small text-text-muted">Multi-step outreach with delays — drafts still route through approval.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="p-3">
          <div className="space-y-1.5">
            {steps.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={
                  "flex w-full items-center gap-2 rounded-button p-3 text-start transition-colors focus-ring " +
                  (s.id === activeId ? "bg-secondary/10" : "hover:bg-surface-hover")
                }
              >
                <GripVertical className="h-4 w-4 shrink-0 text-text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-small font-medium">{s.subject || "Untitled step"}</span>
                  <span className="flex items-center gap-1 text-label text-text-muted">
                    <Clock className="h-3 w-3" /> Day {s.delayDays}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" block leftIcon={<Plus className="h-4 w-4" />} onClick={addStep} className="mt-2">
            Add step
          </Button>
        </Card>

        {active ? (
          <Card className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <SectionLabel>Step editor</SectionLabel>
              {steps.length > 1 && (
                <button onClick={() => removeStep(active.id)} className="rounded-button p-1.5 text-text-muted hover:bg-danger/10 hover:text-danger focus-ring">
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-3">
              <label className="text-small text-text-muted">Send after</label>
              <Input
                type="number"
                value={active.delayDays}
                onChange={(e) => update(active.id, { delayDays: Number(e.target.value) })}
                className="w-24"
              />
              <span className="text-small text-text-muted">days</span>
            </div>
            <Input
              placeholder="Subject"
              value={active.subject}
              onChange={(e) => update(active.id, { subject: e.target.value })}
            />
            <textarea
              value={active.body}
              onChange={(e) => update(active.id, { body: e.target.value })}
              placeholder="Message body — use {{first_name}}, {{company}}, {{signal}}"
              className="h-40 w-full resize-none rounded-button border border-border bg-bg-subtle p-3 text-small leading-relaxed text-text focus-ring focus:border-secondary"
            />
            <Card className="border-secondary/25 bg-secondary/[0.06] p-4">
              <SectionLabel className="mb-1.5 text-secondary-hover">Preview</SectionLabel>
              <p className="whitespace-pre-line text-small text-text">
                {active.body
                  .replace("{{first_name}}", "Ahmad")
                  .replace("{{company}}", "Acme Corp")
                  .replace("{{signal}}", "the Series B round") || "—"}
              </p>
            </Card>
            <Button onClick={() => toast({ tone: "success", text: "Sequence saved" })}>Save sequence</Button>
          </Card>
        ) : (
          <Card className="p-6 text-center text-small text-text-muted">Add a step to begin.</Card>
        )}
      </div>
    </div>
  );
}
