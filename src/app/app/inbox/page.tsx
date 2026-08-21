"use client";
import React from "react";
import Link from "next/link";
import { Send, CalendarCheck, ExternalLink } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar, Card, EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { useI18n } from "@/lib/i18n";
import { INBOX_THREADS, findSignal, type InboxMessage } from "@/lib/demo-data";

export default function InboxPage() {
  const { t, locale } = useI18n();
  const ar = locale === "ar";
  const it = t.inboxPage;
  const toast = useToast();

  const [threads, setThreads] = React.useState(INBOX_THREADS);
  const [activeId, setActiveId] = React.useState<string | null>(threads[0]?.id ?? null);
  const [reply, setReply] = React.useState("");

  const active = threads.find((th) => th.id === activeId) ?? null;
  const signal = active ? findSignal(active.prospectId) : null;

  const markRead = (id: string) => {
    setThreads((prev) => prev.map((th) => (th.id === id ? { ...th, unread: false } : th)));
    setActiveId(id);
  };

  const send = () => {
    if (!active || !reply.trim()) return;
    const msg: InboxMessage = { from: "us", text: reply, textAr: reply, at: ar ? "الآن" : "just now" };
    setThreads((prev) => prev.map((th) => (th.id === active.id ? { ...th, messages: [...th.messages, msg] } : th)));
    setReply("");
    toast({ tone: "success", text: ar ? "تم إرسال الرد" : "Reply sent" });
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-[1200px] flex-col gap-4">
      <header>
        <h1 className="text-h1">{it.title}</h1>
        <p className="mt-1 text-small text-text-muted">{it.sub}</p>
      </header>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[320px_1fr]">
        {/* Thread list */}
        <Card className="flex flex-col overflow-hidden">
          {threads.length === 0 ? (
            <p className="p-5 text-small text-text-muted">{it.noReplies}</p>
          ) : (
            <ul className="divide-y divide-border overflow-y-auto">
              {threads.map((th) => {
                const s = findSignal(th.prospectId);
                if (!s) return null;
                return (
                  <li key={th.id}>
                    <button
                      onClick={() => markRead(th.id)}
                      className={cn(
                        "flex w-full items-start gap-3 p-4 text-start transition-colors focus-ring hover:bg-surface-hover",
                        th.id === activeId && "bg-secondary/[0.06]"
                      )}
                      style={{ transitionDuration: "var(--duration-micro)" }}
                    >
                      <Avatar name={s.prospect.name} size={36} />
                      <span className="min-w-0 flex-1">
                        <span className={cn("block truncate text-small", th.unread ? "font-bold text-text" : "font-medium text-text")}>
                          {ar ? s.prospect.nameAr : s.prospect.name}
                        </span>
                        <span className="block truncate text-label text-text-muted">
                          {ar ? th.subjectAr : th.subject}
                        </span>
                      </span>
                      {th.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-badge bg-accent" aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {/* Conversation */}
        <Card className="flex min-h-0 flex-col overflow-hidden">
          {!active || !signal ? (
            <EmptyState title={it.empty} description={it.emptyBody} />
          ) : (
            <>
              <div className="flex items-center justify-between gap-4 border-b border-border p-4">
                <Link href={`/app/prospects/${signal.prospect.id}`} className="flex items-center gap-3 focus-ring">
                  <Avatar name={signal.prospect.name} size={36} />
                  <div>
                    <p className="text-small font-bold">{ar ? signal.prospect.nameAr : signal.prospect.name}</p>
                    <p className="text-label text-text-muted">{signal.prospect.company}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-text-muted" />
                </Link>
                <Button variant="secondary" size="sm" leftIcon={<CalendarCheck className="h-4 w-4" />}>
                  {it.bookMeeting}
                </Button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {active.messages.map((m, i) => (
                  <div key={i} className={cn("flex", m.from === "us" ? "justify-end" : "justify-start")}>
                    <div
                      className={cn(
                        "max-w-[75%] rounded-card px-4 py-2.5 text-small leading-relaxed",
                        m.from === "us" ? "bg-secondary text-white" : "bg-bg-subtle text-text"
                      )}
                    >
                      <p>{ar ? m.textAr : m.text}</p>
                      <p className={cn("mt-1 text-[10px] tabular-nums", m.from === "us" ? "text-white/70" : "text-text-muted")}>
                        {m.at}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-end gap-3 border-t border-border p-4">
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder={it.reply}
                  aria-label={it.reply}
                  className="h-11 flex-1 resize-none rounded-button border border-border bg-bg-subtle px-3 py-2.5 text-small text-text focus-ring focus:border-secondary"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                />
                <Button leftIcon={<Send className="h-4 w-4" />} onClick={send} disabled={!reply.trim()}>
                  {it.send}
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
