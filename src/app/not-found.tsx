import Link from "next/link";
import { Waveform } from "@/components/brand/Waveform";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="marketing-surface flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Waveform className="mb-6 w-56 text-border-strong" dotColor="var(--color-accent)" />
      <p className="text-label font-bold uppercase text-text-muted">404</p>
      <h1 className="mt-2 text-h1">This page went cold.</h1>
      <p className="mt-2 max-w-sm text-body text-text-muted">
        No signal at this address. It may have moved, or never existed.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/">
          <Button variant="secondary">Home</Button>
        </Link>
        <Link href="/app/pulse">
          <Button>Go to Pulse</Button>
        </Link>
      </div>
    </div>
  );
}
