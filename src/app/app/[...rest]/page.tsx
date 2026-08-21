"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Construction } from "lucide-react";
import { EmptyState } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";

/**
 * Catch-all for the nav items whose surfaces are not built yet (Companies, Agents,
 * Engage, Inbox, Pipeline, Analytics, Settings, API). One honest page beats eight
 * empty scaffolds — and it stops the sidebar from linking into a 404.
 */
export default function NotBuiltYet() {
  const { rest } = useParams<{ rest: string[] }>();
  const { locale } = useI18n();
  const ar = locale === "ar";
  const name = (rest?.[0] ?? "").replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-[720px] pt-16">
      <EmptyState
        icon={<Construction className="h-8 w-8" />}
        title={ar ? `${name} — قيد الإنشاء` : `${name} — not built yet`}
        description={
          ar
            ? "هذه الواجهة مُخطَّطة ولم تُبنَ بعد. راجع docs/PLAN.md للمرحلة التي تغطيها."
            : "This surface is planned but not built. docs/PLAN.md names the phase that covers it."
        }
        action={
          <Link href="/app/pulse">
            <Button variant="secondary">{ar ? "العودة إلى موجز النبض" : "Back to Pulse Feed"}</Button>
          </Link>
        }
      />
    </div>
  );
}
