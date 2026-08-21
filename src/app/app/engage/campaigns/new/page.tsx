"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Card, Input, Select, SectionLabel } from "@/components/ui/primitives";
import { ProgressStepper } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { AIRecommendation } from "@/components/ui/AIRecommendation";
import { useToast } from "@/components/ui/overlays";
import { SIGNALS } from "@/lib/demo-data";

const STEPS = ["Goal", "Audience", "Sequence", "Personalization", "Approval", "Review"];

export default function CampaignCreatorPage() {
  const router = useRouter();
  const toast = useToast();
  const [step, setStep] = React.useState(0);
  const [name, setName] = React.useState("");
  const [channel, setChannel] = React.useState("email");
  const [requireApproval, setRequireApproval] = React.useState(true);
  const last = step === STEPS.length - 1;

  const launch = () => {
    toast({ tone: "success", text: "Campaign launched" });
    router.push("/app/engage");
  };

  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      <header>
        <h1 className="text-h1">New campaign</h1>
        <p className="mt-1 text-small text-text-muted">Six steps — every draft still lands in the approval queue.</p>
      </header>

      <ProgressStepper steps={STEPS} current={step} />

      <Card className="p-6">
        {step === 0 && (
          <div className="space-y-4">
            <SectionLabel>Goal & name</SectionLabel>
            <Input placeholder="Campaign name, e.g. Series B follow-up" value={name} onChange={(e) => setName(e.target.value)} />
            <Select value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full">
              <option value="email">Email</option>
              <option value="linkedin">LinkedIn</option>
            </Select>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <SectionLabel>Audience</SectionLabel>
            <p className="text-small text-text-muted">Matches your current ICP + filters.</p>
            <div className="rounded-card border border-border bg-bg-subtle p-4">
              <p className="text-display tabular-nums">{SIGNALS.length}</p>
              <p className="text-small text-text-muted">estimated recipients</p>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <SectionLabel>Sequence</SectionLabel>
            <div className="space-y-2">
              {["Initial outreach", "Follow-up (Day 3)", "Final touch (Day 7)"].map((s, i) => (
                <div key={s} className="flex items-center gap-3 rounded-button border border-border bg-surface p-3">
                  <span className="grid h-6 w-6 place-items-center rounded-avatar bg-primary text-label font-bold text-white">{i + 1}</span>
                  <span className="text-small font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4">
            <SectionLabel>AI personalization</SectionLabel>
            <AIRecommendation title="Preview — first message">
              Referencing the actual signal that qualified each prospect, not a generic merge field.
            </AIRecommendation>
          </div>
        )}
        {step === 4 && (
          <div className="space-y-4">
            <SectionLabel>Approval settings</SectionLabel>
            <label className="flex items-center justify-between rounded-card border border-border bg-bg-subtle p-4">
              <span className="text-small font-medium">Require human approval before send</span>
              <input type="checkbox" checked={requireApproval} onChange={(e) => setRequireApproval(e.target.checked)} disabled className="h-4 w-4 accent-[var(--color-secondary)]" />
            </label>
            <p className="text-label text-text-muted">This is not optional — the outreach state machine has no path that skips it.</p>
          </div>
        )}
        {step === 5 && (
          <div className="space-y-3">
            <SectionLabel>Review</SectionLabel>
            <dl className="space-y-2 text-small">
              <div className="flex justify-between"><dt className="text-text-muted">Name</dt><dd className="font-medium">{name || "Untitled campaign"}</dd></div>
              <div className="flex justify-between"><dt className="text-text-muted">Channel</dt><dd className="font-medium capitalize">{channel}</dd></div>
              <div className="flex justify-between"><dt className="text-text-muted">Recipients</dt><dd className="font-medium tabular-nums">{SIGNALS.length}</dd></div>
              <div className="flex justify-between"><dt className="text-text-muted">Approval required</dt><dd className="font-medium">Yes</dd></div>
            </dl>
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Back</Button>
        <Button onClick={last ? launch : () => setStep((s) => s + 1)}>{last ? "Launch campaign" : "Continue"}</Button>
      </div>
    </div>
  );
}
