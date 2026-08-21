import { cn } from "@/lib/cn";

/** The board's state vocabulary — one component, no ad-hoc badges. docs/BRAND.md §6 */
export type State =
  // signal strength
  | "strong" | "medium" | "low" | "new" | "processing"
  // outreach lifecycle
  | "approved" | "queued" | "sent" | "reply" | "meeting"
  // agent
  | "active" | "paused";

const config: Record<State, { label: string; className: string; dot?: boolean }> = {
  strong:     { label: "Strong",         className: "bg-secondary text-white" },
  medium:     { label: "Medium",         className: "bg-accent text-white" },
  low:        { label: "Low",            className: "bg-score-low text-white" },
  new:        { label: "New",            className: "bg-primary text-white" },
  processing: { label: "AI Processing",  className: "bg-secondary/10 text-secondary" },
  approved:   { label: "Approved",       className: "bg-success/12 text-success" },
  queued:     { label: "Queued",         className: "bg-surface-hover text-text-muted" },
  sent:       { label: "Sent",           className: "bg-primary/8 text-primary" },
  reply:      { label: "Reply Detected", className: "bg-accent/15 text-accent-hover" },
  meeting:    { label: "Meeting Booked", className: "bg-success text-white" },
  active:     { label: "Active",         className: "bg-secondary/10 text-secondary", dot: true },
  paused:     { label: "Paused",         className: "bg-accent/15 text-accent-hover", dot: true },
};

export function StatePill({ state, label, className }: { state: State; label?: string; className?: string }) {
  const c = config[state];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-badge px-2.5 py-1 text-label font-semibold",
        c.className,
        className
      )}
    >
      {c.dot && <span className="h-1.5 w-1.5 rounded-badge bg-current" />}
      {label ?? c.label}
    </span>
  );
}
