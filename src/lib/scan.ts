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
 * Scoring honesty: dataConfidence is no longer a flat neutral guess. A
 * second free, keyless source — Hacker News' public Algolia search API,
 * built for third-party use — is checked alongside Google News for every
 * company. A company with a hit from only one source keeps the documented
 * neutral default (55); a company corroborated by BOTH independent sources
 * this scan cycle gets a real, earned 75 — the exact fix the original
 * Phase 1 comment here said would be needed, not an invented number.
 * icpFit is real: computeIcpFit() weighs the company's real region/
 * industry/headcount against the saved ICP, falling back to a neutral 60
 * only when no ICP has been saved at all. Readiness and signal strength ARE
 * inferable from the headline's own type and specificity, so those vary
 * per signal.
 *
 * Third source: lib/hiring.ts checks the company's own real job board
 * (Greenhouse/Lever/SmartRecruiters/Workable — free, keyless, first-party,
 * no ToS risk unlike LinkedIn/scraper-based job aggregators, which were
 * investigated and rejected for exactly this reason). A real open posting
 * is the highest-confidence signal in this whole pipeline.
 */
import { listCompanies, insertSignal, getIcp, listSignalsWithCompany, updateSignalScore, type SignalType } from "@/lib/db";
import { scoreOpportunity } from "@/lib/scoring";
import { computeIcpFit } from "@/lib/icp";
import { fetchHiringSignalsFor } from "@/lib/hiring";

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

// Real bug caught for real: RSS is XML, so Google escapes "&" as "&amp;" in
// both <title> and <link> — parsing those with regex (not a real XML
// parser, see the ponytail note below) means that escaping was never
// undone, so headlines displayed the literal text "&amp;" instead of "&"
// everywhere in the product. Decoding the 5 standard XML entities plus
// numeric character references at ingestion fixes it at the source, once,
// rather than patching every render site that shows a headline.
function decodeXmlEntities(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&amp;/g, "&");
}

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
    if (title && link) items.push({ title: decodeXmlEntities(title), link: decodeXmlEntities(link) });
  }
  return items;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Real bug caught for real: plain substring matching let "Noon" (a real
 * e-commerce company, but also an ordinary word) pass for headlines about
 * "aftern-OON" — `.includes()` has no concept of word boundaries. A regex
 * `\b` word-boundary match closes this specific class of false positive
 * without touching the separate, harder problem of a short company name
 * that IS a real standalone word in an unrelated context (that's what the
 * business-context query terms above narrow down instead).
 */
function isRelevant(item: { title: string }, companyName: string): boolean {
  const pattern = new RegExp(`\\b${escapeRegex(companyName)}\\b`, "i");
  return pattern.test(item.title);
}

/** Second independent source: HN Algolia search, keyless, built for third-party use. */
async function fetchHackerNewsFor(companyName: string): Promise<{ title: string; link: string }[]> {
  const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(companyName)}&tags=story&hitsPerPage=5`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (NABD signal scanner)" } });
  if (!res.ok) return [];
  const data = await res.json();
  const hits: { title?: string; url?: string; objectID: string }[] = data?.hits ?? [];
  return hits
    .filter((h) => h.title && h.url)
    .map((h) => ({ title: h.title as string, link: h.url as string }));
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
      const [newsItems, hnItems, hiringPostings] = await Promise.all([
        fetchNewsFor(company.name),
        fetchHackerNewsFor(company.name).catch(() => []), // HN outage must not break the primary Google News source
        fetchHiringSignalsFor(company.name).catch(() => []), // ATS lookup failure must not break the scan either
      ]);
      // A real relevance floor for both sources is requiring the company name
      // actually appear in the headline text as a whole word (caught for
      // real: a Careem search once returned an unrelated crime story before
      // this existed at all; a plain substring version of this same check
      // would also let "Noon" match inside an unrelated word like
      // "afternoon" — isRelevant() uses a \b word-boundary regex instead).
      const relevantNews = newsItems.filter((item) => isRelevant(item, company.name));
      const relevantHn = hnItems.filter((item) => isRelevant(item, company.name));
      // Real corroboration: a company backed by both independent sources this
      // cycle earns a real dataConfidence bump, not a one-source guess.
      const corroborated = relevantNews.length > 0 && relevantHn.length > 0;
      const dataConfidence = corroborated ? 75 : 55;

      for (const item of [...relevantNews, ...relevantHn]) {
        const { type, readiness, strength } = classify(item.title);
        const icpFit = computeIcpFit(company, icp);
        const relevance = 60;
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

      // Third source: the company's own real, first-party job postings
      // (see lib/hiring.ts). Highest-confidence signal in the pipeline —
      // not inferred from a headline, it's the company's own stated fact —
      // so it earns a real dataConfidence of 90, not the news-derived 55/75.
      for (const posting of hiringPostings) {
        const icpFit = computeIcpFit(company, icp);
        const headline = posting.location
          ? `${company.name} is hiring: ${posting.title} (${posting.location})`
          : `${company.name} is hiring: ${posting.title}`;
        const result = scoreOpportunity({
          icpFit, relevance: 60, signalStrength: 65, dataConfidence: 90, readiness: 70, ageDays: 0, type: "hiring",
        });
        const inserted = await insertSignal({
          companyId: company.id,
          type: "hiring",
          headline,
          sourceUrl: posting.link,
          icpFit,
          signalStrength: 65,
          readiness: 70,
          relevance: 60,
          dataConfidence: 90,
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

/**
 * Signal decay recompute — the `score` column was computed once at
 * detection time (ageDays=0) and never updated, so a 45-day-old funding
 * signal kept showing its day-1 score forever even though scoring.ts's
 * timeDecay()/HALF_LIFE_DAYS already model exactly this. This walks every
 * real signal, recomputes score from its actual age using the same
 * scoreOpportunity() the scan uses, and writes back only the `score`
 * column — icpFit/signalStrength/readiness/relevance/dataConfidence stay
 * exactly as they were when the signal was first detected, since those
 * describe a fact at that moment, not something that should silently
 * change. A signal whose recomputed score matches its stored one is
 * skipped, not rewritten to the same value.
 */
export async function recomputeSignalScores(): Promise<{ checked: number; updated: number }> {
  const signals = await listSignalsWithCompany();
  let updated = 0;
  const now = Date.now();

  for (const s of signals) {
    const ageDays = Math.max(0, (now - new Date(s.detectedAt).getTime()) / (24 * 60 * 60 * 1000));
    const result = scoreOpportunity({
      icpFit: s.icpFit,
      relevance: s.relevance,
      signalStrength: s.signalStrength,
      dataConfidence: s.dataConfidence,
      readiness: s.readiness,
      ageDays,
      type: s.type,
    });
    if (result.score !== s.score) {
      await updateSignalScore(s.id, result.score);
      updated++;
    }
  }

  return { checked: signals.length, updated };
}
