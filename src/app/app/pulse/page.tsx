"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Activity } from "lucide-react";
import { PulseCard } from "@/components/product/PulseCard";
import { FilterChipBar } from "@/components/ui/data";
import { EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/overlays";
import { useSearch } from "@/components/shell/AppShell";
import { useI18n } from "@/lib/i18n";
import { usePersistentState } from "@/lib/usePersistentState";
import { SIGNALS } from "@/lib/demo-data";

type FilterId = "active" | "high" | "recent" | "saas" | "territory";

export default function PulsePage() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const toast = useToast();
  const query = useSearch();
  const [filter, setFilter] = React.useState<FilterId>("active");
  const [approvedIds, setApprovedIds] = usePersistentState<string[]>("nabd.pulse.approved", []);
  const approved = React.useMemo(() => new Set(approvedIds), [approvedIds]);
  // -1 = the operator has not taken keyboard control yet, so nothing is ringed.
  const [cursor, setCursor] = React.useState(-1);

  const filters = [
    { id: "active", label: t.filters.active },
    { id: "high", label: t.filters.high },
    { id: "recent", label: t.filters.recent },
    { id: "saas", label: t.filters.saas },
    { id: "territory", label: t.filters.territory },
  ];

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIGNALS.filter((s) => {
      const hay = [s.prospect.name, s.prospect.nameAr, s.prospect.company, s.prospect.location, s.type]
        .join(" ")
        .toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (filter === "high") return s.score >= 90;
      if (filter === "recent") return /h ago|yesterday/.test(s.detectedAt);
      if (filter === "saas") return s.type === "funding" || s.type === "intent";
      if (filter === "territory") return /Saudi|UAE|Qatar/.test(s.prospect.location);
      return true;
    });
  }, [query, filter]);

  // Keep the keyboard cursor inside the list whenever filtering shrinks it.
  React.useEffect(() => {
    setCursor((c) => (c < 0 ? c : Math.min(c, visible.length - 1)));
  }, [visible.length]);

  const approve = React.useCallback(
    (id: string) => {
      setApprovedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      toast({ tone: "success", text: locale === "ar" ? "تم اعتماد المسودة وإرسالها" : "Draft approved and queued for send" });
    },
    [toast, locale]
  );

  const open = React.useCallback((id: string) => router.push(`/app/prospects/${id}`), [router]);

  // j/k move, a approves, enter opens — the operator shortcuts from the spec.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const current = visible[cursor];
      if (e.key === "j") setCursor((c) => Math.min(c + 1, visible.length - 1));
      else if (e.key === "k") setCursor((c) => Math.max(c - 1, 0));
      else if (e.key === "a" && current) approve(current.id);
      else if (e.key === "Enter" && current) open(current.id);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, cursor, approve, open]);

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h1">{t.pulseTitle}</h1>
            <span className="inline-flex items-center gap-1.5 rounded-badge bg-accent/12 px-2.5 py-1 text-label font-semibold text-accent-hover">
              <span className="h-1.5 w-1.5 rounded-badge bg-accent nabd-pulse" aria-hidden="true" />
              <span className="tabular-nums">127</span> {t.newSignals}
            </span>
          </div>
          <p className="mt-1 text-small text-text-muted">{t.pulseSub}</p>
        </div>
        <p className="text-label uppercase tracking-wide text-text-muted">{t.equation}</p>
      </header>

      <FilterChipBar
        filters={filters}
        active={filter}
        onChange={(id) => setFilter(id as FilterId)}
        className="sticky top-0 z-10 -mx-1 bg-bg-subtle/90 px-1 py-2 backdrop-blur"
      />

      {visible.length === 0 ? (
        <EmptyState
          icon={<Activity className="h-8 w-8" />}
          title={t.emptyTitle}
          description={t.emptyBody}
          action={
            <Button variant="secondary" onClick={() => setFilter("active")}>
              {t.clearFilters}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {visible.map((s, i) => (
            <PulseCard
              key={s.id}
              signal={s}
              locale={locale}
              approved={approved.has(s.id)}
              onApprove={approve}
              onOpen={open}
              isNew={i === 0}
              className={
                i === cursor ? "ring-2 ring-secondary/40 ring-offset-2 ring-offset-bg-subtle" : undefined
              }
            />
          ))}
        </div>
      )}

      <p className="pb-4 text-center text-label text-text-muted">
        {locale === "ar"
          ? "استخدم j / k للتنقل، a للاعتماد، Enter لفتح الملف"
          : "j / k to move · a to approve · Enter to open"}
      </p>
    </div>
  );
}
