// One-off schema creation, run over HTTPS via Neon's serverless driver.
// Not `prisma migrate` on purpose: this dev machine's network resets raw
// Postgres-protocol connections on port 5432 (TCP connects, then
// ECONNRESET — a local TLS-interception pattern, not a Neon/Prisma bug).
// HTTPS on 443 is unaffected, so this is the reliable path both locally and
// on Vercel. prisma/schema.prisma stays the source of truth for shape and
// for generating the typed client; this script just makes the DB match it.
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS "Company" (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    domain TEXT NOT NULL UNIQUE,
    location TEXT,
    industry TEXT,
    headcount INTEGER,
    source TEXT NOT NULL DEFAULT 'csv_import',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;
await sql`ALTER TABLE "Company" ADD COLUMN IF NOT EXISTS industry TEXT`;
await sql`ALTER TABLE "Company" ADD COLUMN IF NOT EXISTS headcount INTEGER`;

await sql`
  CREATE TABLE IF NOT EXISTS "Icp" (
    id TEXT PRIMARY KEY,
    industries TEXT[] NOT NULL DEFAULT '{}',
    region TEXT NOT NULL DEFAULT 'Global',
    "minHeadcount" INTEGER NOT NULL DEFAULT 0,
    "maxHeadcount" INTEGER NOT NULL DEFAULT 1000000,
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS "Contact" (
    id TEXT PRIMARY KEY,
    "companyId" TEXT NOT NULL REFERENCES "Company"(id) ON DELETE CASCADE,
    name TEXT,
    title TEXT,
    email TEXT,
    confidence INTEGER,
    source TEXT NOT NULL DEFAULT 'hunter',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;

// Real duplicate-contact bug caught for real: re-enriching a company had no
// dedup, silently doubling every row on each call. Delete the extras
// (keep the earliest row per companyId+email) before the constraint below
// can be added — a UNIQUE constraint fails to create over existing dupes.
await sql`
  DELETE FROM "Contact" a USING "Contact" b
  WHERE a.id > b.id AND a."companyId" = b."companyId" AND a.email = b.email AND a.email IS NOT NULL
`;
// Postgres has no "ADD CONSTRAINT IF NOT EXISTS" — this script is meant to
// be safely re-runnable, so the duplicate-constraint error is swallowed.
try {
  await sql`ALTER TABLE "Contact" ADD CONSTRAINT contact_company_email_unique UNIQUE ("companyId", email)`;
} catch (e) {
  if (!String(e?.message ?? e).includes("already exists")) throw e;
}

await sql`DO $$ BEGIN
  CREATE TYPE "SignalType" AS ENUM ('funding','hiring','leadership','intent','tech','news','custom');
EXCEPTION WHEN duplicate_object THEN NULL; END $$`;

await sql`
  CREATE TABLE IF NOT EXISTS "Signal" (
    id TEXT PRIMARY KEY,
    "companyId" TEXT NOT NULL REFERENCES "Company"(id) ON DELETE CASCADE,
    type "SignalType" NOT NULL,
    headline TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "detectedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
    "icpFit" INTEGER NOT NULL,
    "signalStrength" INTEGER NOT NULL,
    readiness INTEGER NOT NULL,
    relevance INTEGER NOT NULL,
    "dataConfidence" INTEGER NOT NULL,
    score INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE ("companyId", "sourceUrl")
  )
`;

await sql`CREATE INDEX IF NOT EXISTS "Signal_companyId_idx" ON "Signal"("companyId")`;

// Outreach infrastructure (Phase 2i), deliberately stops before send — see
// src/lib/email.ts and docs on the Draft status lifecycle there.
await sql`
  CREATE TABLE IF NOT EXISTS "Draft" (
    id TEXT PRIMARY KEY,
    "companyId" TEXT NOT NULL REFERENCES "Company"(id) ON DELETE CASCADE,
    "contactId" TEXT NOT NULL REFERENCES "Contact"(id) ON DELETE CASCADE,
    "signalId" TEXT REFERENCES "Signal"(id) ON DELETE SET NULL,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    error TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
    "sentAt" TIMESTAMPTZ
  )
`;
await sql`CREATE INDEX IF NOT EXISTS "Draft_companyId_idx" ON "Draft"("companyId")`;

// Real bug caught for real: a "timestamp without time zone" column is
// ambiguous — the exact same stored row read back 3 hours apart between
// this local script's connection and the Vercel-deployed app's connection
// to the identical database, which silently corrupted the signal-decay
// recompute this session (score briefly appeared to increase with age,
// which is mathematically impossible under the decay formula). TIMESTAMPTZ
// always carries an explicit UTC offset on the wire, closing the ambiguity
// regardless of which client/session interprets it. Existing rows are
// converted assuming their naive value was already correct UTC clock time
// (Neon's own default session timezone is UTC, matching what this script's
// connection showed) — a one-time, idempotent conversion, safe to re-run.
for (const [table, column] of [
  ["Company", "createdAt"],
  ["Contact", "createdAt"],
  ["Signal", "detectedAt"],
  ["Signal", "createdAt"],
  ["Icp", "updatedAt"],
]) {
  await sql.query(
    `ALTER TABLE "${table}" ALTER COLUMN "${column}" TYPE TIMESTAMPTZ USING "${column}" AT TIME ZONE 'UTC'`
  );
}

console.log("OK — schema created");
