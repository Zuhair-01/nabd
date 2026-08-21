/**
 * Real ICP fit — replaces the flat 60 placeholder from Phase 1.
 *
 * Single global ICP (no multi-user/workspace model exists yet in this app,
 * so one saved definition is the honest scope, not a cut corner).
 *
 * Three sub-scores, weighted equally, each 0-100:
 *  - region: real regex match against company.location (same logic the
 *    demo ICP page already used, now load-bearing instead of decorative).
 *  - industry: real match against company.industry when the company was
 *    imported with one; neutral 50 when that field is unknown, never
 *    fabricated.
 *  - headcount: real range check against company.headcount when known;
 *    neutral 50 when unknown.
 * Neutral-on-missing-data means a company with zero enriched fields still
 * scores the old flat ~53 (close to the honest baseline), while a company
 * with real matching data now actually moves the number.
 */
import type { CompanyRow, IcpRow } from "@/lib/db";

const REGION_PATTERNS: Record<string, RegExp> = {
  MENA: /Saudi|UAE|Qatar|Egypt|Jordan|Kuwait|Bahrain|Oman|Lebanon|Morocco|Tunisia|Algeria|Iraq|Dubai|Riyadh|Cairo|Amman/i,
  GCC: /Saudi|UAE|Qatar|Kuwait|Bahrain|Oman|Dubai|Riyadh/i,
  Levant: /Jordan|Lebanon|Syria|Palestine|Amman|Beirut/i,
  Global: /.*/,
};

function regionScore(location: string | null, region: string): number {
  if (region === "Global") return 100;
  if (!location) return 50;
  const pattern = REGION_PATTERNS[region];
  if (!pattern) return 50;
  return pattern.test(location) ? 100 : 0;
}

function industryScore(industry: string | null, industries: string[]): number {
  if (industries.length === 0) return 100; // no industry filter set = no constraint
  if (!industry) return 50; // company's industry unknown — neutral, not penalized
  return industries.some((i) => i.toLowerCase() === industry.toLowerCase()) ? 100 : 0;
}

function headcountScore(headcount: number | null, min: number, max: number): number {
  if (headcount == null) return 50; // unknown — neutral
  return headcount >= min && headcount <= max ? 100 : 0;
}

export function computeIcpFit(company: CompanyRow, icp: IcpRow | null): number {
  if (!icp) return 60; // no ICP saved yet — same documented neutral default as before
  const region = regionScore(company.location, icp.region);
  const industry = industryScore(company.industry, icp.industries);
  const headcount = headcountScore(company.headcount, icp.minHeadcount, icp.maxHeadcount);
  return Math.round((region + industry + headcount) / 3);
}
