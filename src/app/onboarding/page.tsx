"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Building2, Target, Gauge, Bot, Users, Rocket } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ProgressStepper } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { Input, Card } from "@/components/ui/primitives";

const STEPS = ["Welcome", "Connect", "Define ICP", "Scoring", "First agent", "Invite team"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const last = step === STEPS.length - 1;

  const next = () => (last ? router.push("/app/pulse") : setStep((s) => s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="marketing-surface min-h-screen">
      <header className="border-b border-border bg-bg/85 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-[720px] items-center justify-between">
          <Logo size={20} />
          <button onClick={() => router.push("/app/pulse")} className="text-small font-medium text-text-muted hover:text-text focus-ring">
            Skip
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[720px] px-6 py-12">
        <ProgressStepper steps={STEPS} current={step} />

        <Card className="mt-8 p-8">
          {step === 0 && (
            <StepShell icon={<Rocket className="h-7 w-7" />} title="Welcome to NABD" body="Know who to reach. Know why now. Let's get your workspace scoring real signals in five steps.">
              <div className="rounded-card border border-secondary/25 bg-secondary/[0.06] p-4 text-small text-text">
                FIT × SIGNAL × TIMING = OPPORTUNITY — this is the equation behind every score you'll see.
              </div>
            </StepShell>
          )}
          {step === 1 && (
            <StepShell icon={<Building2 className="h-7 w-7" />} title="Connect your data sources" body="Link a CRM so enrichment and pipeline sync automatically. You can skip this and connect later.">
              <div className="grid gap-3 sm:grid-cols-2">
                {["Salesforce", "HubSpot", "Pipedrive", "Attio"].map((c) => (
                  <button key={c} className="rounded-button border border-border bg-surface p-4 text-start text-small font-semibold transition-colors hover:border-secondary hover:bg-secondary/5 focus-ring">
                    {c}
                  </button>
                ))}
              </div>
            </StepShell>
          )}
          {step === 2 && (
            <StepShell icon={<Target className="h-7 w-7" />} title="Define your ICP" body="A few criteria are enough to start — you can refine this any time in ICP Builder.">
              <div className="space-y-3">
                <Input placeholder="Industry, e.g. B2B SaaS" />
                <Input placeholder="Headcount range, e.g. 50–500" />
                <Input placeholder="Region, e.g. MENA, GCC" />
              </div>
            </StepShell>
          )}
          {step === 3 && (
            <StepShell icon={<Gauge className="h-7 w-7" />} title="Set scoring preferences" body="Start balanced — FIT, SIGNAL and TIMING weighted equally. Adjust anytime in Scoring Rules.">
              <div className="grid grid-cols-3 gap-3 text-center">
                {["FIT", "SIGNAL", "TIMING"].map((l) => (
                  <div key={l} className="rounded-card border border-border bg-bg-subtle p-4">
                    <p className="text-h2 tabular-nums">33%</p>
                    <p className="mt-1 text-label uppercase text-text-muted">{l}</p>
                  </div>
                ))}
              </div>
            </StepShell>
          )}
          {step === 4 && (
            <StepShell icon={<Bot className="h-7 w-7" />} title="Set up your first agent" body="Signal Scout starts watching funding, hiring and leadership feeds the moment you activate it.">
              <div className="flex items-center justify-between rounded-card border border-border bg-bg-subtle p-4">
                <div>
                  <p className="text-small font-semibold">Signal Scout</p>
                  <p className="text-label text-text-muted">Watches funding, hiring and leadership feeds</p>
                </div>
                <span className="rounded-badge bg-secondary/10 px-2.5 py-1 text-label font-semibold text-secondary">Ready</span>
              </div>
            </StepShell>
          )}
          {step === 5 && (
            <StepShell icon={<Users className="h-7 w-7" />} title="Invite your team" body="Optional — you can always invite people later from Settings → Team.">
              <Input type="email" placeholder="teammate@company.com" />
            </StepShell>
          )}
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="ghost" onClick={back} disabled={step === 0}>Back</Button>
          <Button onClick={next}>{last ? "Go to Pulse" : "Continue"}</Button>
        </div>
      </div>
    </div>
  );
}

function StepShell({ icon, title, body, children }: { icon: React.ReactNode; title: string; body: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="grid h-12 w-12 place-items-center rounded-card bg-secondary/10 text-secondary">{icon}</span>
      <h1 className="mt-4 text-h2">{title}</h1>
      <p className="mt-1.5 text-small text-text-muted">{body}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
