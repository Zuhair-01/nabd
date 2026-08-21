/**
 * Real, free, keyless industry auto-detection — Wikidata's public search API,
 * no signup, no API key, no rate-limit account (same free-first bar as the
 * Google News signal source). Used only when a CSV import doesn't already
 * supply an industry column, so an explicit value from the customer always
 * wins.
 *
 * Wikidata's wbsearchentities already returns a short English description
 * alongside the best-matching entity in one call — no need for a second
 * EntityData fetch to resolve P452 claims. That description is matched
 * against the same four buckets the ICP Builder UI offers
 * (src/app/app/icp/page.tsx's INDUSTRIES) via keyword rules.
 *
 * Best-effort only: a company with no Wikidata entry, an ambiguous name, or
 * a description that doesn't match any bucket returns null — the caller
 * treats that exactly like "not supplied," not an error. A network hiccup
 * must never block a CSV import, so failures are swallowed with a short
 * timeout.
 */
const INDUSTRY_RULES: { industry: string; pattern: RegExp }[] = [
  { industry: "Fintech", pattern: /fintech|financial service|payment|bank|insurance|neobank/i },
  { industry: "Healthtech", pattern: /health ?tech|medical|pharmaceutical|biotech|hospital/i },
  { industry: "E-commerce", pattern: /e-commerce|online retail|marketplace|online shopping/i },
  { industry: "B2B SaaS", pattern: /software company|saas|cloud (computing|software)|technology company|tech company/i },
];

export async function lookupIndustry(companyName: string): Promise<string | null> {
  try {
    const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(companyName)}&language=en&format=json&type=item&limit=1`;
    const res = await fetch(url, {
      headers: { "User-Agent": "NABD Opportunity Engine (github.com/Zuhair-01/nabd)" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const description: string | undefined = data?.search?.[0]?.description;
    if (!description) return null;
    for (const rule of INDUSTRY_RULES) {
      if (rule.pattern.test(description)) return rule.industry;
    }
    return null;
  } catch {
    return null;
  }
}
