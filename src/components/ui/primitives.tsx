import React from "react";
import { cn } from "@/lib/cn";

/* ── Card ───────────────────────────────────────────────────────────────── */
export function Card({
  className,
  interactive,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface shadow-sm",
        interactive && "transition-all ease-nabd hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
      style={interactive ? { transitionDuration: "var(--duration-standard)" } : undefined}
      {...props}
    />
  );
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-label font-bold uppercase text-text-muted", className)}>{children}</p>;
}

/* ── Avatar ─────────────────────────────────────────────────────────────── */
export function Avatar({
  name,
  src,
  size = 40,
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-avatar border border-border bg-bg-subtle text-text-muted",
        className
      )}
      style={{ width: size, height: size, fontSize: Math.max(10, size * 0.32) }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <span className="font-semibold">{initials}</span>
      )}
    </span>
  );
}

export function AvatarGroup({ people, max = 4 }: { people: { name: string; src?: string }[]; max?: number }) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className="flex items-center -space-x-2 rtl:space-x-reverse">
      {shown.map((p) => (
        <Avatar key={p.name} name={p.name} src={p.src} size={28} className="ring-2 ring-surface" />
      ))}
      {rest > 0 && (
        <span className="inline-flex h-7 items-center rounded-avatar bg-surface-hover px-2 text-label font-semibold text-text-muted ring-2 ring-surface tabular-nums">
          +{rest}
        </span>
      )}
    </div>
  );
}

/* ── Company chip ───────────────────────────────────────────────────────── */
export function CompanyChip({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-button border border-border bg-bg-subtle px-2.5 py-1 text-small font-medium text-text",
        className
      )}
    >
      <span className="grid h-4 w-4 place-items-center rounded-[3px] bg-secondary/15 text-[9px] font-bold text-secondary">
        {name[0]?.toUpperCase()}
      </span>
      {name}
    </span>
  );
}

/* ── Inputs ─────────────────────────────────────────────────────────────── */
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-10 w-full rounded-button border border-border bg-surface px-3 text-small text-text",
          "placeholder:text-text-muted focus-ring focus:border-secondary",
          "transition-colors ease-nabd",
          className
        )}
        style={{ transitionDuration: "var(--duration-micro)" }}
        {...props}
      />
    );
  }
);

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 rounded-button border border-border bg-surface px-3 text-small text-text focus-ring focus:border-secondary",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-5 w-9 shrink-0 rounded-badge transition-colors ease-nabd focus-ring",
        checked ? "bg-secondary" : "bg-border-strong"
      )}
      style={{ transitionDuration: "var(--duration-micro)" }}
    >
      <span
        className="absolute top-0.5 h-4 w-4 rounded-avatar bg-white shadow-sm transition-all ease-nabd"
        style={{
          insetInlineStart: checked ? "1.125rem" : "0.125rem",
          transitionDuration: "var(--duration-micro)",
        }}
      />
    </button>
  );
}

/* ── Feedback ───────────────────────────────────────────────────────────── */
export function Banner({
  tone = "info",
  title,
  children,
  action,
}: {
  tone?: "info" | "success" | "warning" | "danger";
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  const tones = {
    info: "border-secondary/25 bg-secondary/[0.06] text-secondary-hover",
    success: "border-success/25 bg-success/[0.08] text-success",
    warning: "border-accent/30 bg-accent/[0.08] text-accent-hover",
    danger: "border-danger/25 bg-danger/[0.07] text-danger",
  }[tone];
  return (
    <div className={cn("flex items-start gap-3 rounded-card border p-4", tones)} role="status">
      <div className="flex-1">
        {title && <p className="text-small font-semibold">{title}</p>}
        {children && <p className="text-small text-text-muted">{children}</p>}
      </div>
      {action}
    </div>
  );
}

/* ── Skeletons ──────────────────────────────────────────────────────────── */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-button bg-border/70", className)} />;
}

export function SkeletonCard() {
  return (
    <Card className="space-y-4 p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="h-12 w-12 rounded-avatar" />
        <Skeleton className="h-5 w-28" />
      </div>
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-16 w-full" />
      <div className="flex gap-3">
        <Skeleton className="h-9 flex-1" />
        <Skeleton className="h-9 flex-1" />
      </div>
    </Card>
  );
}

/* ── Empty state ────────────────────────────────────────────────────────── */
export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border bg-surface px-6 py-16 text-center">
      {icon && <div className="text-text-muted">{icon}</div>}
      <p className="text-h3">{title}</p>
      {description && <p className="max-w-sm text-small text-text-muted">{description}</p>}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
