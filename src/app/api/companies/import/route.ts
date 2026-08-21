import { NextResponse } from "next/server";
import { upsertCompany } from "@/lib/db";
import { lookupIndustry } from "@/lib/industry-lookup";

/**
 * Free-first Level 1 (customer-owned data): CSV import,
 * "name,domain,location,industry,headcount" — the last two columns are
 * optional. No provider, no cost — this is the fastest real path to real
 * companies in the system, per the spec's own §11 (customer data is always
 * free). industry/headcount, when supplied, feed real ICP matching
 * (Phase 2) instead of the flat-60 placeholder. When a row doesn't supply
 * an industry, a real free Wikidata lookup (lib/industry-lookup.ts) is
 * attempted before falling back to unknown — an explicit CSV value always
 * wins over the guess.
 */
export async function POST(req: Request) {
  const { csv } = await req.json();
  if (typeof csv !== "string" || !csv.trim()) {
    return NextResponse.json({ error: "csv text is required" }, { status: 400 });
  }

  const lines = csv.split("\n").map((l) => l.trim()).filter(Boolean);
  const results: { name: string; domain: string; ok: boolean; industry?: string | null; error?: string }[] = [];

  for (const line of lines) {
    const [name, domain, location, industryRaw, headcountRaw] = line.split(",").map((s) => s?.trim());
    if (!name || !domain) {
      results.push({ name: name ?? "", domain: domain ?? "", ok: false, error: "missing name or domain" });
      continue;
    }
    const headcount = headcountRaw ? Number(headcountRaw) : undefined;
    const industry = industryRaw || (await lookupIndustry(name)) || undefined;
    try {
      await upsertCompany(
        name,
        domain.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        location || undefined,
        industry,
        Number.isFinite(headcount) ? headcount : undefined
      );
      results.push({ name, domain, ok: true, industry: industry ?? null });
    } catch (e) {
      results.push({ name, domain, ok: false, error: e instanceof Error ? e.message : "unknown error" });
    }
  }

  return NextResponse.json({ imported: results.filter((r) => r.ok).length, results });
}
