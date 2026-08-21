import { NextResponse } from "next/server";
import { getCompany, insertContact } from "@/lib/db";

/**
 * Real Hunter.io domain search — free tier, 25 searches/month. This is the
 * only paid-capable provider in Phase 1, gated behind a real signup Zoher
 * did himself; the key lives server-side only (HUNTER_API_KEY), never sent
 * to the client.
 */
export async function POST(req: Request) {
  const { companyId } = await req.json();
  const company = await getCompany(companyId);
  if (!company) return NextResponse.json({ error: "Company not found" }, { status: 404 });

  const apiKey = process.env.HUNTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "HUNTER_API_KEY not configured" }, { status: 500 });
  }

  const url = `https://api.hunter.io/v2/domain-search?domain=${encodeURIComponent(company.domain)}&limit=5&api_key=${apiKey}`;
  const res = await fetch(url);
  const body = await res.json();

  if (!res.ok) {
    // Hunter returns a real error body (e.g. rate limit, invalid key) — surface it, don't fabricate a contact.
    return NextResponse.json({ error: body?.errors?.[0]?.details ?? "Hunter request failed" }, { status: res.status });
  }

  const emails: { value: string; first_name?: string; last_name?: string; position?: string; confidence: number }[] =
    body?.data?.emails ?? [];

  const saved = [];
  for (const e of emails) {
    const name = [e.first_name, e.last_name].filter(Boolean).join(" ") || null;
    const contact = await insertContact({
      companyId: company.id,
      name,
      title: e.position ?? null,
      email: e.value,
      confidence: e.confidence ?? null,
      source: "hunter",
    });
    saved.push(contact);
  }

  return NextResponse.json({ found: saved.length, contacts: saved });
}
