/** Turns the demo "2h ago" / "yesterday" / "3 days ago" strings into days for the decay curve. */
export function ageDaysOf(detectedAt: string): number {
  const s = detectedAt.trim().toLowerCase();
  if (s === "yesterday") return 1;
  const hours = s.match(/^(\d+)\s*h/);
  if (hours) return Number(hours[1]) / 24;
  const days = s.match(/^(\d+)\s*d/);
  if (days) return Number(days[1]);
  const weeks = s.match(/^(\d+)\s*w/);
  if (weeks) return Number(weeks[1]) * 7;
  return 0;
}
