"use client";
import React from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { StatePill } from "@/components/ui/StatePill";
import { useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";

const KEYS = [
  { id: "key-1", name: "Production", masked: "nabd_live_••••••••3f2a", created: "2026-06-02" },
  { id: "key-2", name: "Staging", masked: "nabd_test_••••••••91cd", created: "2026-07-14" },
];

const WEBHOOKS = [
  { id: "wh-1", url: "https://ops.acme.dev/hooks/nabd", event: "signal.created", state: "active" as const },
  { id: "wh-2", url: "https://crm.betacorp.io/nabd-sync", event: "outreach.sent", state: "paused" as const },
];

export default function ApiPage() {
  const { locale } = useI18n();
  const ar = locale === "ar";
  const toast = useToast();

  const copy = (value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    toast({ tone: "success", text: ar ? "تم النسخ" : "Copied to clipboard" });
  };

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      <header>
        <h1 className="text-h1">{ar ? "الواجهة البرمجية" : "API"}</h1>
        <p className="mt-1 text-small text-text-muted">
          {ar ? "مفاتيح الوصول والويب هوكس الخاصة بمساحة عملك." : "Access keys and webhooks for your workspace."}
        </p>
      </header>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <SectionLabel>{ar ? "مفاتيح API" : "API keys"}</SectionLabel>
          <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            {ar ? "إنشاء مفتاح" : "Create key"}
          </Button>
        </div>
        <ul className="divide-y divide-border">
          {KEYS.map((k) => (
            <li key={k.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="text-small font-semibold">{k.name}</p>
                <p className="truncate font-mono text-label text-text-muted tabular-nums">{k.masked}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => copy(k.masked)}
                  aria-label={ar ? "نسخ" : "Copy"}
                  className="rounded-button p-2 text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  aria-label={ar ? "حذف" : "Revoke"}
                  className="rounded-button p-2 text-text-muted transition-colors hover:bg-danger/10 hover:text-danger focus-ring"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <SectionLabel>{ar ? "الويب هوكس" : "Webhooks"}</SectionLabel>
          <Button size="sm" variant="secondary" leftIcon={<Plus className="h-4 w-4" />}>
            {ar ? "إضافة ويب هوك" : "Add webhook"}
          </Button>
        </div>
        <ul className="divide-y divide-border">
          {WEBHOOKS.map((w) => (
            <li key={w.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate text-small font-mono">{w.url}</p>
                <p className="text-label text-text-muted">{w.event}</p>
              </div>
              <StatePill state={w.state} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
