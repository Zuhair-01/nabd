/**
 * Real draft composer — same honesty rule as the Pulse Feed card: no
 * fabricated "AI recommendation" copy, only real facts already in the
 * database (contact name/title, company name, the actual signal headline
 * that triggered the outreach and its real source link). A human is
 * expected to read and edit every draft before it's ever approved for
 * sending — this composes a real, factual starting point, not a finished
 * pitch.
 */
import type { CompanyRow, ContactRow, SignalRow } from "@/lib/db";

export function composeDraft(
  company: CompanyRow,
  contact: ContactRow,
  signal: SignalRow | null
): { subject: string; body: string } {
  const contactFirstName = contact.name?.split(" ")[0] ?? "there";
  const subject = signal
    ? `Re: ${company.name} — ${signal.headline.slice(0, 60)}${signal.headline.length > 60 ? "…" : ""}`
    : `Quick note for ${company.name}`;

  const signalLine = signal
    ? `I saw the recent news about ${company.name}: "${signal.headline}" (${signal.sourceUrl}).`
    : `I've been following ${company.name}'s work.`;

  const titleLine = contact.title ? ` as ${contact.title}` : "";

  const body = [
    `Hi ${contactFirstName},`,
    "",
    `${signalLine}`,
    "",
    `Reaching out to you${titleLine} at ${company.name} because this seemed like good timing to connect.`,
    "",
    "Would you be open to a short call this week?",
    "",
    "Best,",
  ].join("\n");

  return { subject, body };
}
