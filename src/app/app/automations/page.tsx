"use client";
import React from "react";
import { Plus, Zap } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Toggle } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Drawer, Modal, useToast } from "@/components/ui/overlays";
import { Select, Input } from "@/components/ui/primitives";
import { SIGNALS } from "@/lib/demo-data";
import { evaluateRule, ACTION_LABEL, type AutomationRule } from "@/lib/automation";
import { usePersistentState } from "@/lib/usePersistentState";

const INITIAL_RULES: AutomationRule[] = [
  {
    id: "r1",
    name: "High-score funding → priority",
    trigger: "signal.created",
    conditions: [{ field: "score", operator: "gte", value: 90 }, { field: "type", operator: "eq", value: "funding" }],
    action: "flag-priority",
    enabled: true,
  },
  {
    id: "r2",
    name: "Strong hiring surges → campaign",
    trigger: "signal.created",
    conditions: [{ field: "strength", operator: "eq", value: "strong" }, { field: "type", operator: "eq", value: "hiring" }],
    action: "add-to-campaign",
    enabled: true,
  },
  {
    id: "r3",
    name: "Low-confidence tech signals → enrich",
    trigger: "signal.created",
    conditions: [{ field: "type", operator: "eq", value: "tech" }],
    action: "auto-enrich",
    enabled: false,
  },
];

export default function AutomationRulesPage() {
  const toast = useToast();
  const [rules, setRules] = usePersistentState<AutomationRule[]>("nabd.automations.rules", INITIAL_RULES);
  const [testing, setTesting] = React.useState<AutomationRule | null>(null);
  const [creating, setCreating] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [newField, setNewField] = React.useState<"score" | "type">("score");
  const [newValue, setNewValue] = React.useState("80");
  const [newAction, setNewAction] = React.useState<AutomationRule["action"]>("flag-priority");

  const toggle = (id: string) =>
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));

  const createRule = () => {
    if (!newName.trim()) return;
    const rule: AutomationRule = {
      id: `r-${Date.now()}`,
      name: newName,
      trigger: "signal.created",
      conditions: [
        newField === "score"
          ? { field: "score", operator: "gte", value: Number(newValue) }
          : { field: "type", operator: "eq", value: newValue },
      ],
      action: newAction,
      enabled: true,
    };
    setRules((prev) => [...prev, rule]);
    toast({ tone: "success", text: "Rule created" });
    setNewName("");
    setCreating(false);
  };

  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Automation Rules</h1>
          <p className="mt-1 text-small text-text-muted">If-this-then-that rules, evaluated live against your signals.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>Create rule</Button>
      </header>

      <div className="space-y-3">
        {rules.map((r) => {
          const matches = evaluateRule({ ...r, enabled: true }, SIGNALS);
          return (
            <Card key={r.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-small font-bold">{r.name}</p>
                  <p className="mt-1 flex flex-wrap gap-1.5 text-label text-text-muted">
                    {r.conditions.map((c, i) => (
                      <span key={i} className="rounded-badge bg-bg-subtle px-2 py-0.5">
                        {c.field} {c.operator} {String(c.value)}
                      </span>
                    ))}
                    <span className="rounded-badge bg-secondary/10 px-2 py-0.5 text-secondary">→ {ACTION_LABEL[r.action]}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button size="sm" variant="secondary" leftIcon={<Zap className="h-3.5 w-3.5" />} onClick={() => setTesting(r)}>
                    Test ({matches.length})
                  </Button>
                  <Toggle checked={r.enabled} onChange={() => toggle(r.id)} label={r.name} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Drawer open={!!testing} onClose={() => setTesting(null)} title={testing ? `Test: ${testing.name}` : ""}>
        {testing && (() => {
          const matches = evaluateRule({ ...testing, enabled: true }, SIGNALS);
          return (
            <div className="space-y-4">
              <SectionLabel>{matches.length} of {SIGNALS.length} signals would fire this rule</SectionLabel>
              <ul className="space-y-2">
                {matches.map((s) => (
                  <li key={s.id} className="flex items-center justify-between rounded-button bg-bg-subtle p-3 text-small">
                    <span className="font-medium">{s.prospect.name}</span>
                    <span className="tabular-nums text-text-muted">{s.score}</span>
                  </li>
                ))}
                {matches.length === 0 && <li className="text-small text-text-muted">No current signals match.</li>}
              </ul>
              <Button block onClick={() => { toast({ tone: "success", text: "Rule saved" }); setTesting(null); }}>
                Save rule
              </Button>
            </div>
          );
        })()}
      </Drawer>

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Create automation rule"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={createRule}>Create</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input placeholder="Rule name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <div className="flex items-center gap-3">
            <Select value={newField} onChange={(e) => setNewField(e.target.value as "score" | "type")} className="flex-1">
              <option value="score">Score ≥</option>
              <option value="type">Signal type =</option>
            </Select>
            {newField === "score" ? (
              <Input type="number" value={newValue} onChange={(e) => setNewValue(e.target.value)} className="w-24" />
            ) : (
              <Select value={newValue} onChange={(e) => setNewValue(e.target.value)} className="flex-1">
                {["funding", "hiring", "leadership", "intent", "tech"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
            )}
          </div>
          <Select value={newAction} onChange={(e) => setNewAction(e.target.value as AutomationRule["action"])} className="w-full">
            {Object.entries(ACTION_LABEL).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
        </div>
      </Modal>
    </div>
  );
}
