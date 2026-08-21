"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity, Users, Building2, Bot, Send, Inbox, GitBranch,
  BarChart3, Settings, Code2, PanelLeftClose, PanelLeftOpen, LayoutDashboard, X, Zap,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { useI18n } from "@/lib/i18n";

/** Nav is the brand board's ten items — see docs/BRAND.md §8. Order is fixed. */
const NAV = [
  { href: "/app", key: "overview", Icon: LayoutDashboard },
  { href: "/app/pulse", key: "pulse", Icon: Activity },
  { href: "/app/live", key: "live", Icon: Zap },
  { href: "/app/prospects", key: "prospects", Icon: Users },
  { href: "/app/companies", key: "companies", Icon: Building2 },
  { href: "/app/agents", key: "agents", Icon: Bot },
  { href: "/app/engage", key: "engage", Icon: Send },
  { href: "/app/inbox", key: "inbox", Icon: Inbox },
  { href: "/app/pipeline", key: "pipeline", Icon: GitBranch },
  { href: "/app/analytics", key: "analytics", Icon: BarChart3 },
  { href: "/app/settings", key: "settings", Icon: Settings },
  { href: "/app/api", key: "api", Icon: Code2 },
] as const;

function NavLinks({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { t } = useI18n();
  return (
    <nav className="space-y-0.5 p-3" aria-label="Main">
      {NAV.map(({ href, key, Icon }) => {
        const active = pathname === href || (href !== "/app" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            title={collapsed ? t[key] : undefined}
            className={cn(
              "flex items-center gap-3 rounded-button px-3 py-2.5 text-small font-medium transition-colors focus-ring",
              collapsed && "justify-center px-0",
              active
                ? "bg-secondary/12 font-semibold text-secondary"
                : "text-white/55 hover:bg-white/6 hover:text-white/90"
            )}
            style={{ transitionDuration: "var(--duration-micro)" }}
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span className="truncate">{t[key]}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

function WorkspaceFooter() {
  return (
    <div className="flex items-center gap-3 border-t border-white/8 p-4">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-avatar bg-white/10 text-label font-bold text-white">
        NK
      </span>
      <div className="min-w-0">
        <p className="truncate text-small font-semibold text-white">NABD Workspace</p>
        <p className="truncate text-label text-white/45">Enterprise Edition</p>
      </div>
    </div>
  );
}

/**
 * Desktop (md+): a static column that can collapse to an icon rail.
 * Below md: this renders nothing — MobileSidebarDrawer (below) takes over,
 * since "collapsed to 64px" and "off-canvas drawer" are different concepts
 * that don't share a sensible single width.
 */
export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  return (
    <aside
      className={cn(
        "z-20 hidden shrink-0 flex-col justify-between bg-primary text-text-inverse transition-[width] ease-nabd md:flex",
        collapsed ? "w-16" : "w-60"
      )}
      style={{ transitionDuration: "var(--duration-standard)" }}
    >
      <div>
        <div
          className={cn(
            "flex h-16 items-center border-b border-white/8",
            collapsed ? "justify-center px-2" : "justify-between gap-2 px-4"
          )}
        >
          {collapsed ? <LogoMark size={32} /> : <Logo size={20} tone="dark" />}
          {!collapsed && (
            <button
              onClick={onToggle}
              aria-label="Collapse sidebar"
              aria-expanded
              className="rounded-button p-1.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white focus-ring"
              style={{ transitionDuration: "var(--duration-micro)" }}
            >
              <PanelLeftClose className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          )}
        </div>

        {collapsed && (
          <button
            onClick={onToggle}
            aria-label="Expand sidebar"
            aria-expanded={false}
            className="mx-auto mt-3 grid h-8 w-8 place-items-center rounded-button text-white/50 transition-colors hover:bg-white/10 hover:text-white focus-ring"
            style={{ transitionDuration: "var(--duration-micro)" }}
          >
            <PanelLeftOpen className="h-4 w-4 rtl:-scale-x-100" />
          </button>
        )}

        <NavLinks collapsed={collapsed} />
      </div>

      {!collapsed && <WorkspaceFooter />}
    </aside>
  );
}

/**
 * Below md: an off-canvas drawer + backdrop, opened from TopBar's hamburger.
 * Always full-width nav (icon-rail "collapsed" mode is a desktop concept —
 * on a phone there's no reason to show icons-only in a drawer you can just
 * close instead).
 */
export function MobileSidebarDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div
        className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="nabd-signal-in absolute inset-y-0 start-0 flex w-72 max-w-[80vw] flex-col justify-between bg-primary text-text-inverse shadow-lg"
      >
        <div>
          <div className="flex h-16 items-center justify-between gap-2 border-b border-white/8 px-4">
            <Logo size={20} tone="dark" />
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="rounded-button p-1.5 text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-ring"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <NavLinks collapsed={false} onNavigate={onClose} />
        </div>
        <WorkspaceFooter />
      </aside>
    </div>
  );
}
