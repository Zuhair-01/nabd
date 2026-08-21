"use client";
import React from "react";
import Link from "next/link";
import { Download, Trash2, ShieldCheck } from "lucide-react";
import { Card, SectionLabel, Avatar, Input, Toggle } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/overlays";
import { Tabs } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";

const INITIAL_TEAM = [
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
  const [team, setTeam] = React.useState(INITIAL_TEAM);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [inviteEmail, setInviteEmail] = React.useState("");

  const save = () => toast({ tone: "success", text: ar ? "تم حفظ التغييرات" : "Changes saved" });

  const sendInvite = () => {
    if (!inviteEmail.trim()) return;
    setTeam((prev) => [...prev, { name: inviteEmail.split("@")[0], email: inviteEmail, role: "Member" }]);
    toast({ tone: "success", text: ar ? "تم إرسال الدعوة" : `Invite sent to ${inviteEmail}` });
    setInviteEmail("");
    setInviteOpen(false);
  };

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
          { id: "privacy", label: ar ? "الخصوصية" : "Privacy" },
          { id: "audit", label: ar ? "سجل التدقيق" : "Audit log" },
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
            <Button size="sm" onClick={() => setInviteOpen(true)}>{ar ? "دعوة عضو" : "Invite member"}</Button>
          </div>
          <ul className="divide-y divide-border">
            {team.map((m) => (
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

      {tab === "privacy" && (
        <div className="space-y-4">
          <Card className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-small font-semibold">{ar ? "تصدير بياناتي" : "Export my data"}</p>
              <p className="text-label text-text-muted">{ar ? "احصل على نسخة من جميع بياناتك بصيغة JSON." : "Get a copy of everything in your workspace as JSON."}</p>
            </div>
            <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />} onClick={() => toast({ tone: "success", text: ar ? "جارٍ تجهيز التصدير" : "Export is being prepared" })}>
              {ar ? "تصدير" : "Export"}
            </Button>
          </Card>
          <Card className="flex items-center justify-between gap-4 border-danger/25 bg-danger/[0.04] p-5">
            <div>
              <p className="text-small font-semibold text-danger">{ar ? "طلب حذف الحساب" : "Request account deletion"}</p>
              <p className="text-label text-text-muted">{ar ? "هذا الإجراء لا يمكن التراجع عنه." : "This cannot be undone."}</p>
            </div>
            <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>{ar ? "طلب الحذف" : "Request deletion"}</Button>
          </Card>
          <Card className="flex items-center gap-3 p-5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-secondary" />
            <p className="text-small text-text-muted">{ar ? "بياناتك مشفّرة أثناء النقل والتخزين، ولا تُشارك مع طرف ثالث دون إذن." : "Your data is encrypted in transit and at rest, and never shared with a third party without consent."}</p>
          </Card>
        </div>
      )}

      {tab === "audit" && (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-border">
            {[
              ["Alex Morgan", ar ? "اعتمد مسودة تواصل" : "Approved an outreach draft", "10m ago"],
              ["Ahmad Khalil", ar ? "أنشأ حملة جديدة" : "Created a new campaign", "2h ago"],
              ["Sara Alami", ar ? "أوقف وكيلاً مؤقتاً" : "Paused an agent", "yesterday"],
              ["Alex Morgan", ar ? "دعا عضواً جديداً" : "Invited a team member", "2 days ago"],
            ].map(([actor, action, when], i) => (
              <li key={i} className="flex items-center gap-3 p-4">
                <Avatar name={actor} size={32} />
                <div className="min-w-0 flex-1">
                  <p className="text-small"><span className="font-semibold">{actor}</span> {action}</p>
                </div>
                <span className="shrink-0 text-label tabular-nums text-text-muted">{when}</span>
              </li>
            ))}
          </ul>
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
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/app/agency"><Button variant="secondary" size="sm">{ar ? "لوحة الوكالة" : "Agency dashboard"}</Button></Link>
            <Link href="/app/agency/clients"><Button variant="secondary" size="sm">{ar ? "إدارة العملاء" : "Manage clients"}</Button></Link>
            <Link href="/app/agency/branding"><Button variant="secondary" size="sm">{ar ? "العلامة التجارية" : "White-label branding"}</Button></Link>
            <Link href="/app/agency/billing"><Button variant="secondary" size="sm">{ar ? "الفوترة" : "Billing"}</Button></Link>
          </div>
        </Card>
      )}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title={ar ? "دعوة عضو جديد" : "Invite a team member"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>{ar ? "إلغاء" : "Cancel"}</Button>
            <Button onClick={sendInvite}>{ar ? "إرسال الدعوة" : "Send invite"}</Button>
          </>
        }
      >
        <Input type="email" placeholder="teammate@company.com" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
      </Modal>
    </div>
  );
}
