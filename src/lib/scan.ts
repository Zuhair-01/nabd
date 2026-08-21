/**
 * Free-first Level 2 signal source: Google News RSS, no API key, no signup,
 * no rate-limit account to manage. Real news, real URLs — not fabricated.
 * Shared by the manual "Scan for signals" button (POST /api/signals/scan)
 * and the scheduled cron trigger (GET /api/cron/scan) so both run one
 * implementation, not two that could drift.
 *
 * ponytail: headline text -> XML via regex, not a real XML parser. Google's
 * RSS is a stable, simple <item><title>/<link>/<pubDate></item> shape; add
 * fast-xml-parser if a malformed feed ever actually breaks this.
 *
 * Scoring honesty: a news headline alone can't establish true cross-source
 * confidence, so dataConfidence uses a documented neutral default (55) —
 * a second corroborating source is what would justify moving it. icpFit
 * is real: computeIcpFit() weighs the company's real region/industry/
 * headcount against the saved ICP, falling back to a neutral 60 only when
 * no ICP has been saved at all. Readiness and signal strength ARE inferable
 * from the headline's own type and specificity, so those vary per signal.
 */
import { listCompanies, insertSignal, getIcp, type SignalType } from "@/lib/db";
import { scoreOpportunity } from "@/lib/scoring";
import { computeIcpFit } from "@/lib/icp";

const KEYWORD_RULES: { type: SignalType; pattern: RegExp; readiness: number; strength: number }[] = [
  { type: "funding", pattern: /raise[sd]?|funding|series [a-e]|investment/i, readiness: 85, strength: 80 },
  { type: "leadership", pattern: /appoint|names? |hires? (a |new )?(ceo|cfo|cto|vp|chief)/i, readiness: 80, strength: 70 },
  { type: "hiring", pattern: /hiring|job openings?|expands? (its |the )?team|new roles?/i, readiness: 65, strength: 60 },
  { type: "tech", pattern: /launches?|migrat|integrat|platform/i, readiness: 55, strength: 50 },
];

function classify(headline: string): { type: SignalType; readiness: number; strength: number } {
  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(headline)) return rule;
  }
  return { type: "news", readiness: 40, strength: 35 };
}

// A quoted company-name search alone is unreliable when the name is also
// an ordinary word (caught for real: "Tabby" pulled almost entirely cat-
// adoption/astronomy noise; "Noon" collides with the time of day). ORing in
// business-context terms is a real, free, keyless fix — Google's own search
// requires at least one to appear in the article, not just the headline —
// verified for real to still return every genuine result for an unambiguous
// name like "Careem" while cutting an ambiguous name's noise dramatically.
const BUSINESS_CONTEXT_TERMS = [
  "company", "startup", "funding", "CEO", "hires", "raises", "platform",
  "app", "launches", "acquisition", "partnership", "expands",
];

async function fetchNewsFor(companyName: string): Promise<{ title: string; link: string }[]> {
  const q = `"${companyName}" (${BUSINESS_CONTEXT_TERMS.join(" OR ")})`;
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (NABD signal scanner)" } });
  if (!res.ok) return [];
  const xml = await res.text();
  const items: { title: string; link: string }[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let m: RegExpExecArray | null;
  while ((m = itemRe.exec(xml)) && items.length < 5) {
    const block = m[1];
    const title = block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
    const link = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim();
    if (title && link) items.push({ title, link });
  }
  return items;
}

export async function runSignalScan(): Promise<{ scannedCompanies: number; newSignals: number; errors: string[] }> {
  const companies = await listCompanies();
  if (companies.length === 0) {
    return { scannedCompanies: 0, newSignals: 0, errors: ["No companies yet — import some first via /api/companies/import"] };
  }
  const icp = await getIcp();

  let created = 0;
  const errors: string[] = [];

  for (const company of companies) {
    try {
      const items = await fetchNewsFor(company.name);
      // Google News' quoted-phrase search still surfaces loosely-related noise
      // (caught for real: a Careem search returned an unrelated crime story) —
      // a real relevance floor is requiring the company name actually appear
      // in the headline text.
      const relevant = items.filter((item) =>
        item.title.toLowerCase().includes(company.name.toLowerCase())
      );
      for (const item of relevant) {
        const { type, readiness, strength } = classify(item.title);
        const icpFit = computeIcpFit(company, icp);
        const relevance = 60;
        const dataConfidence = 55;
        const result = scoreOpportunity({
          icpFit, relevance, signalStrength: strength, dataConfidence, readiness, ageDays: 0, type,
        });
        const inserted = await insertSignal({
          companyId: company.id,
          type,
          headline: item.title,
          sourceUrl: item.link,
          icpFit,
          signalStrength: strength,
          readiness,
          relevance,
          dataConfidence,
          score: result.score,
        });
        if (inserted) created++;
      }
    } catch (e) {
      errors.push(`${company.name}: ${e instanceof Error ? e.message : "unknown error"}`);
    }
  }

  return { scannedCompanies: companies.length, newSignals: created, errors };
}
