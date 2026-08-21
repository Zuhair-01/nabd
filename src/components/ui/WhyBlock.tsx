import { cn } from "@/lib/cn";
import { SectionLabel } from "./primitives";

/** The WHY half of WHAT → WHY → NEXT. Never rendered empty, never more than four reasons. */
export function WhyBlock({
  reasons,
  label = "Why",
  className,
}: {
  reasons: string[];
  label?: string;
  className?: string;
}) {
  if (!reasons.length) return null;
  return (
    <div className={className}>
      <SectionLabel className={cn("mb-2")}>{label}</SectionLabel>
      <ul className="space-y-1.5">
        {reasons.slice(0, 4).map((r, i) => (
          <li key={i} className="flex items-start gap-2 text-small leading-relaxed text-text-muted">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-badge bg-primary" aria-hidden="true" />
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
