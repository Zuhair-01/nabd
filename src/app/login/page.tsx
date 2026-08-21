"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/marketing/AuthCard";
import { Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo-only: no backend, so the click still has to feel real before it routes.
    setTimeout(() => router.push("/app"), 500);
  };

  return (
    <AuthCard
      title="Sign in"
      subtitle="Know who to reach. Know why now."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-secondary hover:text-secondary-hover focus-ring">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
            Email
          </label>
          <Input id="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="text-label font-semibold uppercase text-text-muted">
              Password
            </label>
            <Link href="/auth/reset" className="text-label font-medium text-secondary hover:text-secondary-hover focus-ring">
              Forgot password?
            </Link>
          </div>
          <Input id="password" type="password" required autoComplete="current-password" placeholder="••••••••" />
        </div>
        <Button type="submit" block loading={loading}>
          Sign in
        </Button>
      </form>
      <div className="my-5 flex items-center gap-3 text-label text-text-muted">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" block>Google</Button>
        <Button variant="secondary" block>Microsoft</Button>
      </div>
    </AuthCard>
  );
}
