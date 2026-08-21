"use client";
import React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

/** Escape + backdrop close + focus return. Shared by Modal and Drawer. */
function useDismiss(open: boolean, onClose: () => void) {
  React.useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [open, onClose]);
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 520,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
}) {
  useDismiss(open, onClose);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center p-4"
      style={{ background: "rgba(15,23,42,0.4)" }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="nabd-signal-in w-full rounded-modal border border-border bg-surface shadow-lg"
        style={{ maxWidth: width }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <div>
            <h2 className="text-h3">{title}</h2>
            {description && <p className="mt-1 text-small text-text-muted">{description}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-button p-1 text-text-muted hover:bg-surface-hover hover:text-text focus-ring"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children && <div className="p-5">{children}</div>}
        {footer && <div className="flex justify-end gap-3 border-t border-border p-5">{footer}</div>}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  width = 480,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactNode;
  width?: number;
}) {
  useDismiss(open, onClose);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ background: "rgba(15,23,42,0.4)" }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="h-full w-full overflow-y-auto border-s border-border bg-surface shadow-lg"
        style={{ maxWidth: width }}
      >
        <header className="sticky top-0 flex items-center justify-between border-b border-border bg-surface p-5">
          <h2 className="text-h3">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-button p-1 text-text-muted hover:bg-surface-hover hover:text-text focus-ring"
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="p-5">{children}</div>
      </aside>
    </div>
  );
}

/* ── Toasts ─────────────────────────────────────────────────────────────── */
export type Toast = { id: number; tone: "success" | "info" | "warning" | "danger"; text: string };

const ToastCtx = React.createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => React.useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const push = React.useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4000);
  }, []);

  const tones = {
    success: "border-success/30 bg-success/10 text-success",
    info: "border-secondary/30 bg-secondary/10 text-secondary-hover",
    warning: "border-accent/30 bg-accent/10 text-accent-hover",
    danger: "border-danger/30 bg-danger/10 text-danger",
  };

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div
        className="pointer-events-none fixed bottom-6 end-6 z-[60] flex flex-col gap-2"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "nabd-signal-in pointer-events-auto rounded-card border bg-surface px-4 py-3 text-small font-medium shadow-md",
              tones[t.tone]
            )}
          >
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ── Tooltip (CSS-only, no positioning library) ─────────────────────────── */
export function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="group/tt relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full start-1/2 z-40 mb-2 -translate-x-1/2 whitespace-nowrap rounded-tooltip bg-primary px-2 py-1 text-label text-white opacity-0 transition-opacity ease-nabd group-hover/tt:opacity-100 rtl:translate-x-1/2"
        style={{ transitionDuration: "var(--duration-micro)" }}
      >
        {label}
      </span>
    </span>
  );
}
