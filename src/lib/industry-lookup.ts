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
  { industry: "Fintech", pattern: /fintech|financial service|payment|\bbank\b|insurance|neobank/i },
  { industry: "Healthtech", pattern: /health ?tech|medical|pharmaceutical|biotech|hospital/i },
  { industry: "E-commerce", pattern: /e-commerce|online retail|marketplace|online shopping/i },
  { industry: "B2B SaaS", pattern: /software company|saas|cloud (computing|software)|technology company|tech company/i },
];

// Real precision bug caught live: government regulators (central banks,
// monetary authorities) matched the Fintech "bank" pattern, surfacing them
// as discovered leads even though nobody sells B2B SaaS to a central bank
// — it's a regulator, not an addressable commercial account. Checked
// before industry classification, not folded into the Fintech regex as a
// negative lookahead, so it's a real exclusion any future rule benefits
// from too, not a one-off patch.
const NON_COMMERCIAL_PATTERN = /central bank|monetary authority|financial regulator|reserve bank|government agency|state-owned/i;

/** Exported so lib/discovery.ts can exclude non-commercial entities up front, unconditionally — not only when an industry filter happens to catch them. */
export function isNonCommercialEntity(description: string): boolean {
  return NON_COMMERCIAL_PATTERN.test(description);
}

/** Exported so lib/discovery.ts can classify a Wikidata description it already fetched, without a second network round-trip per company. */
export function classifyIndustryFromDescription(description: string): string | null {
  if (isNonCommercialEntity(description)) return null;
  for (const rule of INDUSTRY_RULES) {
    if (rule.pattern.test(description)) return rule.industry;
  }
  return null;
}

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
    return classifyIndustryFromDescription(description);
  } catch {
    return null;
  }
}
