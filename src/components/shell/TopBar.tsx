"use client";
import React from "react";
import { Bell, Search, Languages, Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { useI18n } from "@/lib/i18n";
import { Avatar } from "@/components/ui/primitives";

export function TopBar({
  query,
  onQuery,
  onMenuClick,
  unread = 3,
}: {
  query: string;
  onQuery: (v: string) => void;
  onMenuClick?: () => void;
  unread?: number;
}) {
  const { t, locale, setLocale } = useI18n();
  const inputRef = React.useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl-K focuses search — the one shortcut every operator expects.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-surface px-3 sm:gap-6 sm:px-6">
      {onMenuClick && (
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="shrink-0 rounded-button p-2 text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}

      <div className="relative min-w-0 flex-1 sm:max-w-96 sm:flex-none">
        <Search
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
          style={{ insetInlineStart: "0.875rem" }}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          // The browser clips a search-input placeholder with no ellipsis by
          // default once it doesn't fit — a real screenshot caught it reading
          // as "Search for signals or pros" with the word just cut off.
          // text-ellipsis fixes the clip; the shorter placeholder plus a
          // native ::-webkit-search-cancel-button reset gives it more room.
          className="h-10 w-full truncate rounded-button border border-border bg-bg-subtle ps-10 pe-4 text-small text-text placeholder:text-text-muted focus-ring focus:border-secondary focus:bg-surface sm:pe-16 [&::-webkit-search-cancel-button]:appearance-none"
          style={{ transitionDuration: "var(--duration-micro)" }}
        />
        <kbd
          className="pointer-events-none absolute top-1/2 hidden -translate-y-1/2 rounded-[4px] border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium text-text-muted sm:block"
          style={{ insetInlineEnd: "0.625rem" }}
        >
          ⌘K
        </kbd>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          onClick={() => setLocale(locale === "en" ? "ar" : "en")}
          className="inline-flex items-center gap-1.5 rounded-button px-2 py-2 text-small font-semibold text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring sm:px-2.5"
          style={{ transitionDuration: "var(--duration-micro)" }}
          aria-label={locale === "en" ? "التبديل إلى العربية" : "Switch to English"}
        >
          <Languages className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{locale === "en" ? "العربية" : "EN"}</span>
        </button>

        <button
          className="relative rounded-button p-2 text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring"
          style={{ transitionDuration: "var(--duration-micro)" }}
          aria-label={`${t.notifications}${unread ? `, ${unread} unread` : ""}`}
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span
              className={cn("absolute top-1.5 h-2 w-2 rounded-badge bg-accent ring-2 ring-surface")}
              style={{ insetInlineEnd: "0.375rem" }}
              aria-hidden="true"
            />
          )}
        </button>

        <Avatar name="Alex Morgan" size={32} className="bg-accent/20 text-accent-hover" />
      </div>
    </header>
  );
}
