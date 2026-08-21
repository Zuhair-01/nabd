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
    "createdAt" TIMESTAMP NOT NULL DEFAULT now()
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
    "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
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
    "createdAt" TIMESTAMP NOT NULL DEFAULT now()
  )
`;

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
    "detectedAt" TIMESTAMP NOT NULL DEFAULT now(),
    "icpFit" INTEGER NOT NULL,
    "signalStrength" INTEGER NOT NULL,
    readiness INTEGER NOT NULL,
    relevance INTEGER NOT NULL,
    "dataConfidence" INTEGER NOT NULL,
    score INTEGER NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
    UNIQUE ("companyId", "sourceUrl")
  )
`;

await sql`CREATE INDEX IF NOT EXISTS "Signal_companyId_idx" ON "Signal"("companyId")`;

console.log("OK — schema created");
