"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthCard } from "@/components/marketing/AuthCard";
import { Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

function strength(pw: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const bands = [
    { label: "Too short", color: "bg-border-strong" },
    { label: "Weak", color: "bg-danger" },
    { label: "Fair", color: "bg-accent" },
    { label: "Good", color: "bg-secondary" },
    { label: "Strong", color: "bg-success" },
  ];
  return { score, ...bands[Math.min(score, 4)] };
}

export default function SignupPage() {
  const router = useRouter();
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const s = strength(password);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/onboarding"), 500);
  };

  return (
    <AuthCard
      title="Create your free account"
      subtitle="No card required."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-secondary hover:text-secondary-hover focus-ring">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
            Full name
          </label>
          <Input id="name" required autoComplete="name" placeholder="Alex Morgan" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
            Work email
          </label>
          <Input id="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-label font-semibold uppercase text-text-muted">
            Password
          </label>
          <Input
            id="password"
            type="password"
            required
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
          />
          {password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn("h-1 flex-1 rounded-badge", i < s.score ? s.color : "bg-border")} />
                ))}
              </div>
              <span className="text-label text-text-muted">{s.label}</span>
            </div>
          )}
        </div>
        <label className="flex items-start gap-2 text-small text-text-muted">
          <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-border-strong text-secondary focus-ring" />
          I agree to the Terms of Service and Privacy Policy.
        </label>
        <Button type="submit" block loading={loading}>
          Create free account
        </Button>
      </form>
    </AuthCard>
  );
}
