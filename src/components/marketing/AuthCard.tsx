import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

/** Shared centered-card shell for Login / Signup / Reset (spec pages 05-07). */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="marketing-surface flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-[400px]">
        <Link href="/" className="mb-8 flex justify-center">
          <Logo size={24} />
        </Link>
        <div className="rounded-card border border-border bg-surface p-8 shadow-md">
          <h1 className="text-h2 text-center">{title}</h1>
          {subtitle && <p className="mt-1.5 text-center text-small text-text-muted">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
        {footer && <p className="mt-6 text-center text-small text-text-muted">{footer}</p>}
      </div>
    </div>
  );
}
