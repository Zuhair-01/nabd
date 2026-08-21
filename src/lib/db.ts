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
  source: string;
  createdAt: string;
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

const newId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Insert a company by domain; a re-import of the same domain is a no-op, not a duplicate. */
export async function upsertCompany(name: string, domain: string, location?: string): Promise<CompanyRow> {
  const rows = await sql`
    INSERT INTO "Company" (id, name, domain, location)
    VALUES (${newId()}, ${name}, ${domain}, ${location ?? null})
    ON CONFLICT (domain) DO UPDATE SET name = EXCLUDED.name
    RETURNING id, name, domain, location, source, "createdAt"
  `;
  return rows[0] as CompanyRow;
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
      c.location as "company.location", c.source as "company.source", c."createdAt" as "company.createdAt"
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
      location: r["company.location"], source: r["company.source"], createdAt: r["company.createdAt"],
    },
  })) as (SignalRow & { company: CompanyRow })[];
}

export async function insertContact(input: Omit<ContactRow, "id">): Promise<ContactRow> {
  const rows = await sql`
    INSERT INTO "Contact" (id, "companyId", name, title, email, confidence, source)
    VALUES (${newId()}, ${input.companyId}, ${input.name}, ${input.title}, ${input.email}, ${input.confidence}, ${input.source})
    RETURNING *
  `;
  return rows[0] as ContactRow;
}

export async function listContacts(companyId: string): Promise<ContactRow[]> {
  const rows = await sql`SELECT * FROM "Contact" WHERE "companyId" = ${companyId} ORDER BY confidence DESC NULLS LAST`;
  return rows as ContactRow[];
}
