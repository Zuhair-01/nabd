"use client";
import React from "react";
import { Card, SectionLabel, Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { LogoMark } from "@/components/brand/Logo";

export default function BrandingPage() {
  const toast = useToast();
  const [name, setName] = React.useState("Acme Partners");
  const [color, setColor] = React.useState("#0D9488");
  const [domain, setDomain] = React.useState("reports.acmepartners.com");

  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <header>
        <h1 className="text-h1">White-label Settings</h1>
        <p className="mt-1 text-small text-text-muted">Customize logo, color and domain shown to your clients.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 block text-label font-semibold uppercase text-text-muted">Brand name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="mb-1.5 block text-label font-semibold uppercase text-text-muted">Primary color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-10 w-14 cursor-pointer rounded-button border border-border" />
              <Input value={color} onChange={(e) => setColor(e.target.value)} className="w-32" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-label font-semibold uppercase text-text-muted">Custom domain</label>
            <Input value={domain} onChange={(e) => setDomain(e.target.value)} />
          </div>
          <Button onClick={() => toast({ tone: "success", text: "Branding saved" })}>Save branding</Button>
        </Card>

        <Card className="p-6">
          <SectionLabel className="mb-4">Live preview</SectionLabel>
          <div className="overflow-hidden rounded-card border border-border">
            <div className="flex items-center gap-2 p-3" style={{ background: color }}>
              <LogoMark size={24} />
              <span className="text-small font-bold text-white">{name}</span>
            </div>
            <div className="space-y-2 bg-surface p-4">
              <p className="text-label text-text-muted">{domain}</p>
              <div className="h-2 w-3/4 rounded-badge bg-border" />
              <div className="h-2 w-1/2 rounded-badge bg-border" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
