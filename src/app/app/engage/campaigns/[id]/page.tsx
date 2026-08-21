"use client";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card, SectionLabel } from "@/components/ui/primitives";
import { StatePill } from "@/components/ui/StatePill";
import { KpiTile, Sparkline } from "@/components/ui/data";
import { Button } from "@/components/ui/Button";
import { CAMPAIGNS, SIGNALS } from "@/lib/demo-data";

export default function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const campaign = CAMPAIGNS.find((c) => c.id === id);
  if (!campaign) notFound();

  const recipients = SIGNALS.slice(0, Math.min(SIGNALS.length, 4));
  const replyRate = Math.round((campaign.replies / campaign.recipients) * 100);

  return (
    <div className="mx-auto max-w-[1000px] space-y-6">
      <Link href="/app/engage" className="inline-flex items-center gap-1.5 text-small font-medium text-text-muted hover:text-text focus-ring">
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
        Back to Engage
      </Link>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h2">{campaign.name}</h1>
            <StatePill state={campaign.status} />
          </div>
          <p className="mt-1 text-small text-text-muted capitalize">{campaign.channel} campaign</p>
        </div>
        <Button variant="secondary">{campaign.status === "active" ? "Pause" : "Resume"}</Button>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiTile label="Recipients" value={String(campaign.recipients)} />
        <KpiTile label="Reply rate" value={`${replyRate}%`} deltaTone="up" />
        <KpiTile label="Meetings" value={String(campaign.meetings)} />
      </div>

      <Card className="p-6">
        <SectionLabel className="mb-4">Reply trend</SectionLabel>
        <Sparkline points={[2, 4, 3, 6, 8, campaign.replies]} width={280} height={56} />
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-border p-5"><SectionLabel>Recipients</SectionLabel></div>
        <ul className="divide-y divide-border">
          {recipients.map((s) => (
            <li key={s.id} className="flex items-center justify-between p-4">
              <Link href={`/app/prospects/${s.prospect.id}`} className="text-small font-semibold hover:text-secondary focus-ring">
                {s.prospect.name}
              </Link>
              <span className="text-label text-text-muted">{s.prospect.company}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
