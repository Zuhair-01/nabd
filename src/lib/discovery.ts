/**
 * Real company discovery — closes the actual core gap this session's own
 * testing exposed: NABD could only monitor companies a user already typed
 * in by name (one real one, Careem). This finds NEW companies matching the
 * saved ICP's region, via Wikidata's free, public, keyless SPARQL endpoint
 * (query.wikidata.org) — real companies, real names, real websites.
 *
 * Real investigation before building this (see Handoff Log): the official
 * LinkedIn Sales Navigator API is closed to new partners; scraper-based
 * resellers carry the same legal risk that got Proxycurl sued out of
 * existence; free job-board APIs (Arbeitnow, Adzuna) have zero MENA
 * coverage; UAE/GCC government business registries (DED, DIFC, ADGM) have
 * no free public API at all, only paid scrapers. Wikidata is the one real,
 * free, keyless, legally clean option that actually works for this region
 * — verified live before writing any code: a SPARQL query for
 * country=UAE + is-a-business + has-a-website returned 25 real companies
 * with real names/descriptions/URLs in one call.
 *
 * Coverage is honestly scoped: Wikidata only has entries for companies
 * notable enough to have their own page, so this surfaces real
 * mid-to-large companies, not early-stage startups — a documented
 * limitation, not a claim of comprehensive coverage. Industry filtering
 * reuses the exact same classifyIndustryFromDescription() already proven
 * for the single-company industry lookup, applied to the description
 * Wikidata already returns in the same query — no second network call.
 */
import { classifyIndustryFromDescription, isNonCommercialEntity } from "@/lib/industry-lookup";

// Real Wikidata country entity IDs, matching the same region vocabulary lib/icp.ts already scores against.
const COUNTRY_NAMES: Record<string, string> = {
  Q878: "UAE", Q851: "Saudi Arabia", Q846: "Qatar", Q817: "Kuwait", Q398: "Bahrain", Q842: "Oman",
  Q810: "Jordan", Q822: "Lebanon", Q858: "Syria", Q219060: "Palestine",
  Q79: "Egypt", Q1028: "Morocco", Q948: "Tunisia", Q262: "Algeria", Q796: "Iraq",
};
const REGION_COUNTRY_QIDS: Record<string, string[]> = {
  GCC: ["Q878", "Q851", "Q846", "Q817", "Q398", "Q842"], // UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman
  Levant: ["Q810", "Q822", "Q858", "Q219060"], // Jordan, Lebanon, Syria, Palestine
  MENA: ["Q878", "Q851", "Q846", "Q817", "Q398", "Q842", "Q810", "Q822", "Q858", "Q219060", "Q79", "Q1028", "Q948", "Q262", "Q796"], // GCC + Levant + Egypt, Morocco, Tunisia, Algeria, Iraq
  Global: ["Q878", "Q851", "Q79"], // Global still needs a real, bounded query — defaults to the three largest MENA economies rather than an unbounded worldwide scan.
};

export type DiscoveredCompany = {
  name: string;
  domain: string;
  location: string;
  industry: string | null;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Real reliability bug caught live: firing one SPARQL request per country
 * in parallel (up to 15 at once for a MENA-wide discovery) got this app's
 * own IP rate-limited (HTTP 429) by Wikidata's shared public endpoint
 * during testing — and the failure was silently swallowed into an empty
 * result, indistinguishable from "genuinely zero companies found." Fixed
 * two ways: sequential requests with a small gap (more respectful of a
 * free public service, and the actual fix for the 429), and a distinct
 * `failed` flag per country so the API route can tell the caller "some
 * countries didn't respond" instead of silently claiming zero matches.
 */
async function queryCountry(countryQid: string): Promise<{ rows: { name: string; website: string; description: string }[]; failed: boolean }> {
  const query = `
    SELECT ?companyLabel ?website ?description WHERE {
      ?company wdt:P31/wdt:P279* wd:Q4830453 .
      ?company wdt:P17 wd:${countryQid} .
      ?company wdt:P856 ?website .
      ?company schema:description ?description .
      FILTER(LANG(?description) = "en")
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    } LIMIT 30
  `;
  try {
    const res = await fetch(`https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}`, {
      headers: { Accept: "application/json", "User-Agent": "NABD Opportunity Engine (github.com/Zuhair-01/nabd)" },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return { rows: [], failed: true };
    const data = await res.json();
    const bindings: { companyLabel?: { value: string }; website?: { value: string }; description?: { value: string } }[] = data?.results?.bindings ?? [];
    return {
      rows: bindings
        .filter((b) => b.companyLabel && b.website && b.description)
        .map((b) => ({ name: b.companyLabel!.value, website: b.website!.value, description: b.description!.value })),
      failed: false,
    };
  } catch {
    return { rows: [], failed: true };
  }
}

function domainFromUrl(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Discovers real companies for a region, optionally filtered to industries
 * already in the saved ICP. Dedupes by domain across the queried countries
 * (a company can be tagged to more than one country entity in Wikidata).
 * Queries countries sequentially with a small gap, not in parallel — see
 * queryCountry()'s note on why.
 */
export async function discoverCompanies(
  region: string,
  industries: string[]
): Promise<{ companies: DiscoveredCompany[]; failedCountries: string[] }> {
  const qids = REGION_COUNTRY_QIDS[region] ?? REGION_COUNTRY_QIDS.MENA;
  const perCountry: { country: string; rows: { name: string; website: string; description: string }[]; failed: boolean }[] = [];
  for (const q of qids) {
    const { rows, failed } = await queryCountry(q);
    perCountry.push({ country: COUNTRY_NAMES[q] ?? q, rows, failed });
    if (qids.indexOf(q) < qids.length - 1) await sleep(400);
  }
  const failedCountries = perCountry.filter((c) => c.failed).map((c) => c.country);

  const seenDomains = new Set<string>();
  const discovered: DiscoveredCompany[] = [];

  for (const { country, rows } of perCountry) {
    for (const row of rows) {
      const domain = domainFromUrl(row.website);
      if (!domain || seenDomains.has(domain)) continue;
      if (isNonCommercialEntity(row.description)) continue; // real leads, not regulators — see industry-lookup.ts
      const industry = classifyIndustryFromDescription(row.description);
      // If the saved ICP names specific industries, only surface real matches — an
      // unclassified company is skipped here rather than shown as a false positive,
      // since discovery (unlike scoring) is about proposing genuinely relevant leads.
      if (industries.length > 0 && (!industry || !industries.includes(industry))) continue;
      seenDomains.add(domain);
      discovered.push({ name: row.name, domain, location: country, industry });
    }
  }

  return { companies: discovered, failedCountries };
}
