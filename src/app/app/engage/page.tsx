"use client";
import React from "react";
import Link from "next/link";
import { Check, X, Pencil, Send, Plus, Link2, Mail } from "lucide-react";
import { Card, Avatar, EmptyState } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { StatePill, type State } from "@/components/ui/StatePill";
import { Modal, useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";
import { usePersistentState } from "@/lib/usePersistentState";
import { OUTREACH_ITEMS, CAMPAIGNS, findSignal, type OutreachItem } from "@/lib/demo-data";
import { canTransition, transition, type OutreachState } from "@/lib/outreach";

/** Only outreach states the board pill vocabulary actually names get a StatePill. */
const PILLABLE: Partial<Record<OutreachState, State>> = {
  approved: "approved",
  queued: "queued",
  sent: "sent",
  reply: "reply",
  meeting: "meeting",
};

export default function EngagePage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const et = t.engagePage;
  const toast = useToast();

  const [items, setItems] = usePersistentState<OutreachItem[]>("nabd.engage.items", OUTREACH_ITEMS);
  const [tab, setTab] = React.useState<"queue" | "campaigns">("queue");
  const [editing, setEditing] = React.useState<OutreachItem | null>(null);
  const [draftText, setDraftText] = React.useState("");

  const move = React.useCallback(
    (id: string, to: OutreachState) => {
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== id) return it;
          if (!canTransition(it.state, to)) return it;
          return { ...it, state: transition(it.state, to) };
        })
      );
    },
    []
  );

  const approveAndSend = (item: OutreachItem) => {
    // Board affordance is one click, but the state machine still walks every
    // required step — nothing here bypasses approved → queued.
    move(item.id, "approved");
    setTimeout(() => move(item.id, "queued"), 0);
    toast({ tone: "success", text: ar ? "تم اعتماد المسودة وإضافتها لقائمة الإرسال" : "Draft approved and queued to send" });
  };

  const reject = (item: OutreachItem) => {
    move(item.id, "rejected");
    toast({ tone: "warning", text: ar ? "تم رفض المسودة" : "Draft rejected" });
  };

  const openEdit = (item: OutreachItem) => {
    setEditing(item);
    setDraftText(ar ? item.draftAr : item.draft);
  };

  const saveEdit = () => {
    if (!editing) return;
    setItems((prev) =>
      prev.map((it) =>
        it.id === editing.id
          ? { ...it, [ar ? "draftAr" : "draft"]: draftText, state: canTransition(it.state, "approved") ? transition(it.state, "approved") : it.state }
          : it
      )
    );
    setEditing(null);
    toast({ tone: "success", text: ar ? "تم حفظ التعديل واعتماده" : "Edit saved and approved" });
  };

  const queueItems = items.filter((i) => i.state !== "rejected");

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header>
        <h1 className="text-h1">{et.title}</h1>
        <p className="mt-1 text-small text-text-muted">{et.sub}</p>
      </header>

      <Tabs
        tabs={[
          { id: "queue", label: et.tabs.queue, count: queueItems.filter((i) => i.state === "drafted").length },
          { id: "campaigns", label: et.tabs.campaigns, count: CAMPAIGNS.length },
        ]}
        active={tab}
        onChange={(id) => setTab(id as "queue" | "campaigns")}
      />

      {tab === "queue" &&
        (queueItems.length === 0 ? (
          <EmptyState title={et.empty} description={et.emptyBody} />
        ) : (
          <div className="space-y-4">
            {queueItems.map((item) => {
              const signal = findSignal(item.prospectId);
              if (!signal) return null;
              const pillState = PILLABLE[item.state];
              return (
                <Card key={item.id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <Link href={`/app/prospects/${item.prospectId}`} className="flex items-center gap-3 focus-ring">
                      <Avatar name={signal.prospect.name} size={40} />
                      <div>
                        <p className="text-small font-bold text-text">
                          {ar ? signal.prospect.nameAr : signal.prospect.name}
                          <span className="font-normal text-text-muted"> · {signal.prospect.company}</span>
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-label text-text-muted">
                          {item.channel === "email" ? <Mail className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
                          {item.updatedAt}
                        </p>
                      </div>
                    </Link>
                    {pillState && <StatePill state={pillState} />}
                  </div>

                  <p className="mt-4 whitespace-pre-line rounded-card bg-bg-subtle p-4 text-small leading-relaxed text-text">
                    {ar ? item.draftAr : item.draft}
                  </p>

                  {item.state === "drafted" && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button leftIcon={<Check className="h-4 w-4" />} onClick={() => approveAndSend(item)}>
                        {et.approve}
                      </Button>
                      <Button variant="secondary" leftIcon={<Pencil className="h-4 w-4" />} onClick={() => openEdit(item)}>
                        {et.edit}
                      </Button>
                      <Button variant="ghost" leftIcon={<X className="h-4 w-4" />} onClick={() => reject(item)}>
                        {et.reject}
                      </Button>
                    </div>
                  )}
                  {item.state === "approved" && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button leftIcon={<Send className="h-4 w-4" />} onClick={() => move(item.id, "queued")}>
                        {ar ? "إضافة لقائمة الإرسال" : "Queue to send"}
                      </Button>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        ))}

      {tab === "campaigns" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Link href="/app/engage/campaigns/new">
              <Button leftIcon={<Plus className="h-4 w-4" />}>{et.newCampaign}</Button>
            </Link>
          </div>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-start">
                <thead>
                  <tr className="border-b border-border bg-bg-subtle">
                    {[
                      ar ? "الحملة" : "Campaign",
                      ar ? "الحالة" : "Status",
                      ar ? "المستلمون" : "Recipients",
                      ar ? "الردود" : "Replies",
                      ar ? "الاجتماعات" : "Meetings",
                    ].map((h) => (
                      <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {CAMPAIGNS.map((c) => (
                    <tr key={c.id}>
                      <td className="px-4 py-3">
                        <p className="flex items-center gap-2 text-small font-semibold text-text">
                          {c.channel === "email" ? <Mail className="h-3.5 w-3.5 text-text-muted" /> : <Link2 className="h-3.5 w-3.5 text-text-muted" />}
                          {ar ? c.nameAr : c.name}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <StatePill state={c.status} />
                      </td>
                      <td className="px-4 py-3 text-small tabular-nums text-text-muted">{c.recipients}</td>
                      <td className="px-4 py-3 text-small tabular-nums text-text-muted">{c.replies}</td>
                      <td className="px-4 py-3 text-small tabular-nums text-text-muted">{c.meetings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={et.edit}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>{et.cancel}</Button>
            <Button onClick={saveEdit}>{et.save}</Button>
          </>
        }
      >
        <textarea
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          className="h-40 w-full resize-none rounded-button border border-border bg-bg-subtle p-3 text-small leading-relaxed text-text focus-ring focus:border-secondary"
          aria-label={et.edit}
        />
      </Modal>
    </div>
  );
}
