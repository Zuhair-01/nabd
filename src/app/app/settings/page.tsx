"use client";
import React from "react";
import { Card, SectionLabel, Avatar, Input, Toggle } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";

const TEAM = [
  { name: "Alex Morgan", email: "alex@nabd.ai", role: "Owner" },
  { name: "Ahmad Khalil", email: "ahmad@nabd.ai", role: "Admin" },
  { name: "Sara Alami", email: "sara@nabd.ai", role: "Member" },
];

export default function SettingsPage() {
  const { locale } = useI18n();
  const ar = locale === "ar";
  const toast = useToast();
  const [tab, setTab] = React.useState("account");
  const [notify, setNotify] = React.useState({ signals: true, replies: true, digest: false });

  const save = () => toast({ tone: "success", text: ar ? "تم حفظ التغييرات" : "Changes saved" });

  return (
    <div className="mx-auto max-w-[900px] space-y-6">
      <header>
        <h1 className="text-h1">{ar ? "الإعدادات" : "Settings"}</h1>
        <p className="mt-1 text-small text-text-muted">
          {ar ? "حسابك، فريقك، وتفضيلات الإشعارات." : "Your account, your team, and how NABD notifies you."}
        </p>
      </header>

      <Tabs
        tabs={[
          { id: "account", label: ar ? "الحساب" : "Account" },
          { id: "team", label: ar ? "الفريق" : "Team" },
          { id: "notifications", label: ar ? "الإشعارات" : "Notifications" },
          { id: "agency", label: ar ? "وضع الوكالة" : "Agency mode" },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === "account" && (
        <Card className="space-y-5 p-6">
          <div className="flex items-center gap-4">
            <Avatar name="Alex Morgan" size={56} />
            <div>
              <p className="text-h3">Alex Morgan</p>
              <p className="text-small text-text-muted">VP Sales Intelligence</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
                {ar ? "الاسم" : "Name"}
              </label>
              <Input defaultValue="Alex Morgan" />
            </div>
            <div>
              <label className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
                {ar ? "البريد الإلكتروني" : "Email"}
              </label>
              <Input defaultValue="alex@nabd.ai" type="email" />
            </div>
          </div>
          <Button onClick={save}>{ar ? "حفظ التغييرات" : "Save changes"}</Button>
        </Card>
      )}

      {tab === "team" && (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border p-5">
            <SectionLabel>{ar ? "أعضاء الفريق" : "Team members"}</SectionLabel>
            <Button size="sm">{ar ? "دعوة عضو" : "Invite member"}</Button>
          </div>
          <ul className="divide-y divide-border">
            {TEAM.map((m) => (
              <li key={m.email} className="flex items-center gap-3 p-4">
                <Avatar name={m.name} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-small font-semibold">{m.name}</p>
                  <p className="truncate text-label text-text-muted">{m.email}</p>
                </div>
                <span className="rounded-badge bg-surface-hover px-2.5 py-1 text-label font-semibold text-text-muted">
                  {m.role}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {tab === "notifications" && (
        <Card className="divide-y divide-border p-0">
          {(
            [
              ["signals", ar ? "إشارات جديدة عالية الدرجة" : "New high-score signals"],
              ["replies", ar ? "ردود العملاء المحتملين" : "Prospect replies"],
              ["digest", ar ? "ملخص أسبوعي" : "Weekly digest"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between p-4">
              <span className="text-small font-medium text-text">{label}</span>
              <Toggle checked={notify[key]} onChange={(v) => setNotify((n) => ({ ...n, [key]: v }))} label={label} />
            </div>
          ))}
        </Card>
      )}

      {tab === "agency" && (
        <Card className="p-6">
          <SectionLabel className="mb-2">{ar ? "نبض واحد. كل عملائك." : "One NABD. Every client."}</SectionLabel>
          <p className="text-small text-text-muted">
            {ar
              ? "شغّل الإشارات والحملات وخط الصفقات لكل عميل من مساحة عمل واحدة، بعلامتهم التجارية على التقارير."
              : "Run signals, campaigns and pipeline for every client from one workspace, with their branding on the reports."}
          </p>
          <div className="mt-5 flex items-center justify-between rounded-card border border-border bg-bg-subtle p-4">
            <span className="text-small font-medium">{ar ? "تفعيل وضع الوكالة" : "Enable agency mode"}</span>
            <Toggle checked={false} onChange={save} label="agency-mode" />
          </div>
        </Card>
      )}
    </div>
  );
}
