"use client";
import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { AuthCard } from "@/components/marketing/AuthCard";
import { Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";

export default function ResetPage() {
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 500);
  };

  return (
    <AuthCard
      title={sent ? "Check your email" : "Reset your password"}
      subtitle={sent ? undefined : "We'll email you a link to get back in."}
      footer={
        <Link href="/login" className="font-semibold text-secondary hover:text-secondary-hover focus-ring">
          Back to login
        </Link>
      }
    >
      {sent ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <CheckCircle2 className="h-10 w-10 text-success" />
          <p className="text-small text-text-muted">
            If an account matches that address, a reset link is on its way.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
              Email
            </label>
            <Input id="email" type="email" required autoComplete="email" placeholder="you@company.com" />
          </div>
          <Button type="submit" block loading={loading}>
            Send reset link
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
