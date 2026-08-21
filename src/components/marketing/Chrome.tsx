import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { NAV } from "@/lib/marketing-data";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        <Link href="/">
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
        <div className="flex items-center gap-3">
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
      </div>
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
