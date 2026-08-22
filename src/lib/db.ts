/**
 * Real Postgres access via Neon's HTTPS driver — the same one scripts/migrate.mjs
 * uses. Deliberately not Prisma Client's query engine: this dev machine resets raw
 * Postgres-wire connections on port 5432 (see scripts/migrate.mjs), so anything
 * depending on that engine would work on Vercel but fail every local `npm run dev`.
 * neon() speaks HTTPS, which is unaffected everywhere, so dev and prod behave
 * identically. prisma/schema.prisma remains the documented shape of these tables.
 */
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type SignalType = "funding" | "hiring" | "leadership" | "intent" | "tech" | "news" | "custom";

export type CompanyRow = {
  id: string;
  name: string;
  domain: string;
  location: string | null;
  industry: string | null;
  headcount: number | null;
  source: string;
  createdAt: string;
};

export type IcpRow = {
  id: string;
  industries: string[];
  region: string;
  minHeadcount: number;
  maxHeadcount: number;
  updatedAt: string;
};

export type SignalRow = {
  id: string;
  companyId: string;
  type: SignalType;
  headline: string;
  sourceUrl: string;
  detectedAt: string;
  icpFit: number;
  signalStrength: number;
  readiness: number;
  relevance: number;
  dataConfidence: number;
  score: number;
};

export type ContactRow = {
  id: string;
  companyId: string;
  name: string | null;
  title: string | null;
  email: string | null;
  confidence: number | null;
  source: string;
};

export type DraftStatus = "draft" | "approved" | "sent" | "failed";

export type DraftRow = {
  id: string;
  companyId: string;
  contactId: string;
  signalId: string | null;
  subject: string;
  body: string;
  status: DraftStatus;
  error: string | null;
  createdAt: string;
  sentAt: string | null;
};

const newId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/**
 * Real entity dedup, scoped honestly: the `domain` UNIQUE constraint is
 * Postgres's case-sensitive TEXT comparison, so "Careem.com" and
 * "careem.com" would otherwise create two Company rows for the same real
 * company — normalizing here (not just at the CSV import boundary) makes
 * every caller safe, not just the one that happened to strip a protocol.
 * This is domain-exact dedup only; fuzzy name matching (e.g. "Careem" vs
 * "Careem FZ") is a real, harder problem left undone, not silently ignored.
 */
function normalizeDomain(domain: string): string {
  return domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

/** Insert a company by domain; a re-import of the same domain updates name/industry/headcount, not a duplicate. */
export async function upsertCompany(
  name: string,
  domain: string,
  location?: string,
  industry?: string,
  headcount?: number
): Promise<CompanyRow> {
  const rows = await sql`
    INSERT INTO "Company" (id, name, domain, location, industry, headcount)
    VALUES (${newId()}, ${name}, ${normalizeDomain(domain)}, ${location ?? null}, ${industry ?? null}, ${headcount ?? null})
    ON CONFLICT (domain) DO UPDATE SET
      name = EXCLUDED.name,
      industry = COALESCE(EXCLUDED.industry, "Company".industry),
      headcount = COALESCE(EXCLUDED.headcount, "Company".headcount)
    RETURNING *
  `;
  return rows[0] as CompanyRow;
}

/** Single global ICP definition — no multi-workspace model exists yet. */
export async function getIcp(): Promise<IcpRow | null> {
  const rows = await sql`SELECT * FROM "Icp" WHERE id = 'singleton'`;
  return (rows[0] as IcpRow) ?? null;
}

export async function upsertIcp(input: Omit<IcpRow, "id" | "updatedAt">): Promise<IcpRow> {
  const rows = await sql`
    INSERT INTO "Icp" (id, industries, region, "minHeadcount", "maxHeadcount", "updatedAt")
    VALUES ('singleton', ${input.industries}, ${input.region}, ${input.minHeadcount}, ${input.maxHeadcount}, now())
    ON CONFLICT (id) DO UPDATE SET
      industries = EXCLUDED.industries,
      region = EXCLUDED.region,
      "minHeadcount" = EXCLUDED."minHeadcount",
      "maxHeadcount" = EXCLUDED."maxHeadcount",
      "updatedAt" = now()
    RETURNING *
  `;
  return rows[0] as IcpRow;
}

export async function listCompanies(): Promise<CompanyRow[]> {
  const rows = await sql`SELECT * FROM "Company" ORDER BY "createdAt" DESC`;
  return rows as CompanyRow[];
}

export async function getCompany(id: string): Promise<CompanyRow | null> {
  const rows = await sql`SELECT * FROM "Company" WHERE id = ${id}`;
  return (rows[0] as CompanyRow) ?? null;
}

/** A duplicate (same company + source URL) is silently skipped, not double-counted. */
export async function insertSignal(input: Omit<SignalRow, "id" | "detectedAt">): Promise<SignalRow | null> {
  const rows = await sql`
    INSERT INTO "Signal" (id, "companyId", type, headline, "sourceUrl", "icpFit", "signalStrength", readiness, relevance, "dataConfidence", score)
    VALUES (${newId()}, ${input.companyId}, ${input.type}, ${input.headline}, ${input.sourceUrl}, ${input.icpFit}, ${input.signalStrength}, ${input.readiness}, ${input.relevance}, ${input.dataConfidence}, ${input.score})
    ON CONFLICT ("companyId", "sourceUrl") DO NOTHING
    RETURNING *
  `;
  return (rows[0] as SignalRow) ?? null;
}

export async function listSignalsWithCompany(): Promise<(SignalRow & { company: CompanyRow })[]> {
  const rows = await sql`
    SELECT
      s.*,
      c.id as "company.id", c.name as "company.name", c.domain as "company.domain",
      c.location as "company.location", c.industry as "company.industry", c.headcount as "company.headcount",
      c.source as "company.source", c."createdAt" as "company.createdAt"
    FROM "Signal" s
    JOIN "Company" c ON c.id = s."companyId"
    ORDER BY s.score DESC, s."detectedAt" DESC
  `;
  return rows.map((r: Record<string, unknown>) => ({
    id: r.id, companyId: r.companyId, type: r.type, headline: r.headline, sourceUrl: r.sourceUrl,
    detectedAt: r.detectedAt, icpFit: r.icpFit, signalStrength: r.signalStrength, readiness: r.readiness,
    relevance: r.relevance, dataConfidence: r.dataConfidence, score: r.score,
    company: {
      id: r["company.id"], name: r["company.name"], domain: r["company.domain"],
      location: r["company.location"], industry: r["company.industry"], headcount: r["company.headcount"],
      source: r["company.source"], createdAt: r["company.createdAt"],
    },
  })) as (SignalRow & { company: CompanyRow })[];
}

/** Overwrites only the derived `score` column — the raw factor inputs (icpFit, signalStrength, etc.) that were true at detection time are never rewritten. */
export async function updateSignalScore(id: string, score: number): Promise<void> {
  await sql`UPDATE "Signal" SET score = ${score} WHERE id = ${id}`;
}

/**
 * Real bug caught for real: re-enriching the same company (which happens
 * naturally — clicking "Find real contacts" again, or a re-verification
 * pass like this session's own testing) had no dedup at all, silently
 * doubling every contact row on each call. UNIQUE(companyId, email) + real
 * upsert closes it — a NULL email is never deduped against (Postgres
 * treats NULLs as distinct), which is correct: there's nothing to merge
 * without an email to key on.
 */
export async function insertContact(input: Omit<ContactRow, "id">): Promise<ContactRow> {
  const rows = await sql`
    INSERT INTO "Contact" (id, "companyId", name, title, email, confidence, source)
    VALUES (${newId()}, ${input.companyId}, ${input.name}, ${input.title}, ${input.email}, ${input.confidence}, ${input.source})
    ON CONFLICT ("companyId", email) DO UPDATE SET
      name = EXCLUDED.name,
      title = EXCLUDED.title,
      confidence = EXCLUDED.confidence
    RETURNING *
  `;
  return rows[0] as ContactRow;
}

export async function listContacts(companyId: string): Promise<ContactRow[]> {
  const rows = await sql`SELECT * FROM "Contact" WHERE "companyId" = ${companyId} ORDER BY confidence DESC NULLS LAST`;
  return rows as ContactRow[];
}

/** Every real Hunter-enriched contact across every company, for the real Prospects page — no per-contact score exists in the real schema, only company-level signal scores. */
export async function listAllContactsWithCompany(): Promise<(ContactRow & { company: CompanyRow })[]> {
  const rows = await sql`
    SELECT
      k.*,
      c.id as "company.id", c.name as "company.name", c.domain as "company.domain",
      c.location as "company.location", c.industry as "company.industry", c.headcount as "company.headcount",
      c.source as "company.source", c."createdAt" as "company.createdAt"
    FROM "Contact" k
    JOIN "Company" c ON c.id = k."companyId"
    ORDER BY k.confidence DESC NULLS LAST
  `;
  return rows.map((r: Record<string, unknown>) => ({
    id: r.id, companyId: r.companyId, name: r.name, title: r.title, email: r.email,
    confidence: r.confidence, source: r.source,
    company: {
      id: r["company.id"], name: r["company.name"], domain: r["company.domain"],
      location: r["company.location"], industry: r["company.industry"], headcount: r["company.headcount"],
      source: r["company.source"], createdAt: r["company.createdAt"],
    },
  })) as (ContactRow & { company: CompanyRow })[];
}

/** Outreach infrastructure, stopping deliberately before send — see lib/email.ts. */
export async function insertDraft(input: {
  companyId: string;
  contactId: string;
  signalId: string | null;
  subject: string;
  body: string;
}): Promise<DraftRow> {
  const rows = await sql`
    INSERT INTO "Draft" (id, "companyId", "contactId", "signalId", subject, body, status, "createdAt")
    VALUES (${newId()}, ${input.companyId}, ${input.contactId}, ${input.signalId}, ${input.subject}, ${input.body}, 'draft', now())
    RETURNING *
  `;
  return rows[0] as DraftRow;
}

export async function listDrafts(): Promise<(DraftRow & { company: CompanyRow; contact: ContactRow })[]> {
  const rows = await sql`
    SELECT
      d.*,
      c.id as "company.id", c.name as "company.name", c.domain as "company.domain",
      c.location as "company.location", c.industry as "company.industry", c.headcount as "company.headcount",
      c.source as "company.source", c."createdAt" as "company.createdAt",
      k.id as "contact.id", k."companyId" as "contact.companyId", k.name as "contact.name",
      k.title as "contact.title", k.email as "contact.email", k.confidence as "contact.confidence", k.source as "contact.source"
    FROM "Draft" d
    JOIN "Company" c ON c.id = d."companyId"
    JOIN "Contact" k ON k.id = d."contactId"
    ORDER BY d."createdAt" DESC
  `;
  return rows.map((r: Record<string, unknown>) => ({
    id: r.id, companyId: r.companyId, contactId: r.contactId, signalId: r.signalId,
    subject: r.subject, body: r.body, status: r.status, error: r.error,
    createdAt: r.createdAt, sentAt: r.sentAt,
    company: {
      id: r["company.id"], name: r["company.name"], domain: r["company.domain"],
      location: r["company.location"], industry: r["company.industry"], headcount: r["company.headcount"],
      source: r["company.source"], createdAt: r["company.createdAt"],
    },
    contact: {
      id: r["contact.id"], companyId: r["contact.companyId"], name: r["contact.name"],
      title: r["contact.title"], email: r["contact.email"], confidence: r["contact.confidence"], source: r["contact.source"],
    },
  })) as (DraftRow & { company: CompanyRow; contact: ContactRow })[];
}

export async function getDraft(id: string): Promise<DraftRow | null> {
  const rows = await sql`SELECT * FROM "Draft" WHERE id = ${id}`;
  return (rows[0] as DraftRow) ?? null;
}

export async function markDraftSent(id: string): Promise<void> {
  await sql`UPDATE "Draft" SET status = 'sent', "sentAt" = now(), error = NULL WHERE id = ${id}`;
}

export async function markDraftFailed(id: string, error: string): Promise<void> {
  await sql`UPDATE "Draft" SET status = 'failed', error = ${error} WHERE id = ${id}`;
}
