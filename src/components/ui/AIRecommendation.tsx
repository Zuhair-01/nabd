import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

/** The NEXT half of WHAT → WHY → NEXT. Always attributed to NABD AI — never anonymous advice. */
export function AIRecommendation({
  children,
  className,
  title = "NABD AI Recommendation",
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div className={cn("rounded-card border border-secondary/25 bg-secondary/[0.06] p-4", className)}>
      <p className="mb-1.5 flex items-center gap-1.5 text-small font-semibold text-secondary-hover">
        <Sparkles className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
        {title}
      </p>
      <p className="text-small leading-relaxed text-text">{children}</p>
    </div>
  );
}
