"use client";
import React from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { Card, SectionLabel, Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { StatePill } from "@/components/ui/StatePill";
import { Modal, useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";

type ApiKey = { id: string; name: string; masked: string; created: string };
type Webhook = { id: string; url: string; event: string; state: "active" | "paused" };

const INITIAL_KEYS: ApiKey[] = [
  { id: "key-1", name: "Production", masked: "nabd_live_••••••••3f2a", created: "2026-06-02" },
  { id: "key-2", name: "Staging", masked: "nabd_test_••••••••91cd", created: "2026-07-14" },
];

const INITIAL_WEBHOOKS: Webhook[] = [
  { id: "wh-1", url: "https://ops.acme.dev/hooks/nabd", event: "signal.created", state: "active" },
  { id: "wh-2", url: "https://crm.betacorp.io/nabd-sync", event: "outreach.sent", state: "paused" },
];

/** Not cryptographically secure — a display-format key for a demo product. */
function fakeKey(env: "live" | "test") {
  const chars = "abcdef0123456789";
  const suffix = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `nabd_${env}_••••••••${suffix}`;
}

export default function ApiPage() {
  const { locale } = useI18n();
  const ar = locale === "ar";
  const toast = useToast();

  const [keys, setKeys] = React.useState(INITIAL_KEYS);
  const [webhooks, setWebhooks] = React.useState(INITIAL_WEBHOOKS);
  const [keyModalOpen, setKeyModalOpen] = React.useState(false);
  const [keyName, setKeyName] = React.useState("");
  const [hookModalOpen, setHookModalOpen] = React.useState(false);
  const [hookUrl, setHookUrl] = React.useState("");

  const copy = (value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    toast({ tone: "success", text: ar ? "تم النسخ" : "Copied to clipboard" });
  };

  const createKey = () => {
    if (!keyName.trim()) return;
    setKeys((prev) => [...prev, { id: `key-${Date.now()}`, name: keyName, masked: fakeKey("live"), created: new Date().toISOString().slice(0, 10) }]);
    toast({ tone: "success", text: ar ? "تم إنشاء المفتاح" : "Key created" });
    setKeyName("");
    setKeyModalOpen(false);
  };

  const revokeKey = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
    toast({ tone: "warning", text: ar ? "تم إبطال المفتاح" : "Key revoked" });
  };

  const addWebhook = () => {
    if (!hookUrl.trim()) return;
    setWebhooks((prev) => [...prev, { id: `wh-${Date.now()}`, url: hookUrl, event: "signal.created", state: "active" }]);
    toast({ tone: "success", text: ar ? "تمت إضافة الويب هوك" : "Webhook added" });
    setHookUrl("");
    setHookModalOpen(false);
  };

  const toggleWebhook = (id: string) =>
    setWebhooks((prev) => prev.map((w) => (w.id === id ? { ...w, state: w.state === "active" ? "paused" : "active" } : w)));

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
          <Button size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setKeyModalOpen(true)}>
            {ar ? "إنشاء مفتاح" : "Create key"}
          </Button>
        </div>
        <ul className="divide-y divide-border">
          {keys.map((k) => (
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
                  onClick={() => revokeKey(k.id)}
                  aria-label={ar ? "حذف" : "Revoke"}
                  className="rounded-button p-2 text-text-muted transition-colors hover:bg-danger/10 hover:text-danger focus-ring"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
          {keys.length === 0 && <li className="p-4 text-center text-small text-text-muted">No keys yet.</li>}
        </ul>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <SectionLabel>{ar ? "الويب هوكس" : "Webhooks"}</SectionLabel>
          <Button size="sm" variant="secondary" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setHookModalOpen(true)}>
            {ar ? "إضافة ويب هوك" : "Add webhook"}
          </Button>
        </div>
        <ul className="divide-y divide-border">
          {webhooks.map((w) => (
            <li key={w.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate text-small font-mono">{w.url}</p>
                <p className="text-label text-text-muted">{w.event}</p>
              </div>
              <button onClick={() => toggleWebhook(w.id)} className="focus-ring rounded-badge">
                <StatePill state={w.state} />
              </button>
            </li>
          ))}
          {webhooks.length === 0 && <li className="p-4 text-center text-small text-text-muted">No webhooks yet.</li>}
        </ul>
      </Card>

      <Modal
        open={keyModalOpen}
        onClose={() => setKeyModalOpen(false)}
        title={ar ? "إنشاء مفتاح API" : "Create API key"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setKeyModalOpen(false)}>{ar ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={createKey}>{ar ? "إنشاء" : "Create"}</Button>
          </>
        }
      >
        <Input placeholder={ar ? "اسم المفتاح، مثل Production" : "Key name, e.g. Production"} value={keyName} onChange={(e) => setKeyName(e.target.value)} />
      </Modal>

      <Modal
        open={hookModalOpen}
        onClose={() => setHookModalOpen(false)}
        title={ar ? "إضافة ويب هوك" : "Add webhook"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setHookModalOpen(false)}>{ar ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={addWebhook}>{ar ? "إضافة" : "Add"}</Button>
          </>
        }
      >
        <Input placeholder="https://your-app.com/webhook" value={hookUrl} onChange={(e) => setHookUrl(e.target.value)} />
      </Modal>
    </div>
  );
}
