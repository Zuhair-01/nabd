import { NextResponse } from "next/server";
import { upsertCompany } from "@/lib/db";

/**
 * Free-first Level 1 (customer-owned data): CSV import,
 * "name,domain,location,industry,headcount" — the last two columns are
 * optional. No provider, no cost — this is the fastest real path to real
 * companies in the system, per the spec's own §11 (customer data is always
 * free). industry/headcount, when supplied, feed real ICP matching
 * (Phase 2) instead of the flat-60 placeholder.
 */
export async function POST(req: Request) {
  const { csv } = await req.json();
  if (typeof csv !== "string" || !csv.trim()) {
    return NextResponse.json({ error: "csv text is required" }, { status: 400 });
  }

  const lines = csv.split("\n").map((l) => l.trim()).filter(Boolean);
  const results: { name: string; domain: string; ok: boolean; error?: string }[] = [];

  for (const line of lines) {
    const [name, domain, location, industry, headcountRaw] = line.split(",").map((s) => s?.trim());
    if (!name || !domain) {
      results.push({ name: name ?? "", domain: domain ?? "", ok: false, error: "missing name or domain" });
      continue;
    }
    const headcount = headcountRaw ? Number(headcountRaw) : undefined;
    try {
      await upsertCompany(
        name,
        domain.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        location || undefined,
        industry || undefined,
        Number.isFinite(headcount) ? headcount : undefined
      );
      results.push({ name, domain, ok: true });
    } catch (e) {
      results.push({ name, domain, ok: false, error: e instanceof Error ? e.message : "unknown error" });
    }
  }

  return NextResponse.json({ imported: results.filter((r) => r.ok).length, results });
}
