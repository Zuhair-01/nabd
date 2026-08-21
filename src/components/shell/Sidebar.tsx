"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity, Users, Building2, Bot, Send, Inbox, GitBranch,
  BarChart3, Settings, Code2, PanelLeftClose, PanelLeftOpen, LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { useI18n } from "@/lib/i18n";

/** Nav is the brand board's ten items — see docs/BRAND.md §8. Order is fixed. */
const NAV = [
  { href: "/app", key: "overview", Icon: LayoutDashboard },
  { href: "/app/pulse", key: "pulse", Icon: Activity },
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

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <aside
      className={cn(
        "z-20 flex shrink-0 flex-col justify-between bg-primary text-text-inverse transition-[width] ease-nabd",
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
          {collapsed ? <LogoMark size={32} className="bg-white/10" /> : <Logo size={20} tone="dark" />}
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

        <nav className="space-y-0.5 p-3" aria-label="Main">
          {NAV.map(({ href, key, Icon }) => {
            const active = pathname === href || (href !== "/app" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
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
      </div>

      {!collapsed && (
        <div className="flex items-center gap-3 border-t border-white/8 p-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-avatar bg-white/10 text-label font-bold text-white">
            NK
          </span>
          <div className="min-w-0">
            <p className="truncate text-small font-semibold text-white">NABD Workspace</p>
            <p className="truncate text-label text-white/45">Enterprise Edition</p>
          </div>
        </div>
      )}
    </aside>
  );
}
