import { NextResponse } from "next/server";
import { getIcp, upsertCompany } from "@/lib/db";
import { discoverCompanies } from "@/lib/discovery";

/**
 * Real company discovery — see lib/discovery.ts for the full investigation
 * behind this. Uses the saved ICP's region/industries by default (the
 * whole point is finding NEW companies matching what you already told
 * NABD you're targeting) so there's nothing new to configure here.
 */
export async function POST() {
  const icp = await getIcp();
  const region = icp?.region ?? "MENA";
  const industries = icp?.industries ?? [];

  const { companies, failedCountries } = await discoverCompanies(region, industries);

  let imported = 0;
  for (const c of companies) {
    await upsertCompany(c.name, c.domain, c.location, c.industry ?? undefined);
    imported++;
  }

  return NextResponse.json({ region, industries, found: companies.length, imported, failedCountries });
}
