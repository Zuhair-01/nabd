import { cn } from "@/lib/cn";

export type SignalType = "funding" | "hiring" | "news" | "intent" | "tech" | "leadership" | "custom";

const config: Record<SignalType, { label: string; labelAr: string; className: string }> = {
  funding:    { label: "Funding News",     labelAr: "خبر تمويل",      className: "bg-secondary/10 text-secondary ring-secondary/25" },
  hiring:     { label: "Hiring Surge",     labelAr: "موجة توظيف",     className: "bg-accent/12 text-accent-hover ring-accent/30" },
  leadership: { label: "Executive Hiring", labelAr: "تعيين قيادي",    className: "bg-primary/8 text-primary ring-primary/15" },
  news:       { label: "Company News",     labelAr: "أخبار الشركة",   className: "bg-surface-hover text-text-muted ring-border" },
  intent:     { label: "Buying Intent",    labelAr: "نية شراء",       className: "bg-success/12 text-success ring-success/25" },
  tech:       { label: "Tech Change",      labelAr: "تغيير تقني",     className: "bg-indigo-50 text-indigo-700 ring-indigo-200" },
  custom:     { label: "Custom Signal",    labelAr: "إشارة مخصصة",    className: "bg-surface-hover text-text ring-border" },
};

export function SignalPill({
  type,
  label,
  locale = "en",
  className,
}: {
  type: SignalType;
  label?: string;
  locale?: "en" | "ar";
  className?: string;
}) {
  const c = config[type];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-badge px-3 py-1 text-label font-semibold ring-1",
        c.className,
        className
      )}
    >
      {label ?? (locale === "ar" ? c.labelAr : c.label)}
    </span>
  );
}
