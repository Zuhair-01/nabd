"use client";
import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NAV } from "@/lib/marketing-data";

export function MarketingNav() {
  const [open, setOpen] = React.useState(false);

  // Close the mobile menu on route change / resize past the breakpoint, and
  // stop background scroll while it's open — the same pattern the app's
  // Modal/Drawer use, kept local here since this menu is marketing-only.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo size={22} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-small font-medium text-text-muted transition-colors hover:text-text focus-ring"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="text-small font-medium text-text-muted hover:text-text focus-ring">
            Login
          </Link>
          <Link
            href="/signup"
            className="inline-flex h-10 items-center rounded-button bg-secondary px-4 text-small font-semibold text-white shadow-sm transition-colors hover:bg-secondary-hover focus-ring"
          >
            Start Free
          </Link>
        </div>

        {/* Mobile: below lg, the nav links and auth actions collapse behind this. */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-button p-2 text-text transition-colors hover:bg-surface-hover focus-ring lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-bg px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Main mobile">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-button px-3 py-2.5 text-small font-medium text-text-muted transition-colors hover:bg-surface-hover hover:text-text focus-ring"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-button px-3 py-2.5 text-center text-small font-semibold text-text hover:bg-surface-hover focus-ring"
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-button bg-secondary text-small font-semibold text-white shadow-sm hover:bg-secondary-hover focus-ring"
            >
              Start Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6">
        <Logo size={18} />
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-small text-text-muted" aria-label="Footer">
          <Link href="/product" className="hover:text-text focus-ring">Product</Link>
          <Link href="/pricing" className="hover:text-text focus-ring">Pricing</Link>
          <Link href="/help" className="hover:text-text focus-ring">Help</Link>
          <Link href="/status" className="hover:text-text focus-ring">Status</Link>
        </nav>
        <p className="text-small text-text-muted">
          © {new Date().getFullYear()} NABD. Know who to reach. Know why now.
        </p>
      </div>
    </footer>
  );
}
