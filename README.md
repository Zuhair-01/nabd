<p align="center">
  <img src=".github/banner.svg" alt="NABD — Know who to reach. Know why now." width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Postgres-Neon-4169E1?logo=postgresql&logoColor=white" alt="Postgres" />
  <img src="https://img.shields.io/badge/APIs-100%25%20free%20tier-14B8A6" alt="Free-tier APIs only" />
  <img src="https://img.shields.io/badge/status-archived%20%2F%20local--only-64748B" alt="Status: archived" />
</p>

# NABD | نبض — Free-First Sales Intelligence Engine

A real B2B sales-intelligence tool: detects buying signals for target companies from free public
data sources, scores them with a transparent formula, finds real contacts, and drafts outreach —
without a single paid API. Built and shipped end-to-end as a working product, then deliberately
decommissioned (live infra torn down) once it was validated as a technical/portfolio project
rather than a business to keep running.

## What it actually does

- **Signal detection** across three real, free, keyless sources: Google News RSS, Hacker News
  (Algolia API), and every major ATS platform's own public job-board API (Greenhouse, Lever,
  SmartRecruiters, Workable) — the last one is first-party hiring data, not a third-party guess.
- **Company discovery** via Wikidata's public SPARQL endpoint — finds new companies matching a
  saved ICP (region + industry), not just companies you already know to search for.
- **Transparent scoring** — `FIT × SIGNAL × TIMING = OPPORTUNITY`, a geometric mean (not an
  average) so a weak signal on any axis collapses the score, computed in ~80 lines of readable
  TypeScript anyone can audit (`src/lib/scoring.ts`), not a black-box model.
- **Real contact enrichment** via Hunter.io and **draft composition** from real facts only (the
  actual signal that triggered it, the real contact's real title) — no fabricated AI copy.
- **Outreach infrastructure built to the send boundary, deliberately**: drafts compose and queue
  for real, but the actual send is gated behind a provider key that was never configured —
  sending a message on someone's behalf needs an explicit human decision, not something a build
  task pre-authorizes.

## Real engineering, not a demo

Every "real X" above earned that word by replacing a working fake with something that shipped,
broke, got debugged, and got verified against live data — not shipped on faith. A sample of what
that looked like:

- A relevance filter that let "Noon" (a real fintech) match inside the word "afternoon" — fixed
  with word-boundary regex, verified with a direct before/after test.
- A `TIMESTAMP` (not `TIMESTAMPTZ`) column that read the same database row 3 hours apart between
  two different app connections — silently broke signal-decay scoring until caught by a score
  that appeared to *increase* with age, which is mathematically impossible.
- An enrichment endpoint with no dedup constraint that silently doubled every contact row on
  re-click — caught live at 10 rows for 5 real people, fixed with a real `UNIQUE` constraint.
- A 3D floating hero animation that was real code and completely invisible on screen — a classic
  CSS stacking-context bug, caught by actually watching the page render instead of trusting that
  a passing build meant a working feature.

Full build log — every real bug, every fix, every verification step — lives in this repo's commit
history; each commit message documents what broke and how it was actually confirmed fixed.

## Stack

Next.js 16 (App Router) · TypeScript · Postgres via Neon's serverless HTTP driver · Tailwind ·
zero animation/3D dependencies (hand-rolled CSS) · zero paid APIs in the default configuration.

## Status

Live deployment intentionally torn down (Vercel project + database both removed) after validating
the product end-to-end — this repo is the complete, working, redeployable source. `npm install`,
provision a fresh Postgres URL, `node scripts/migrate.mjs`, `npm run dev` brings it back to exactly
where it left off. No secrets or credentials of any kind are committed anywhere in this repo or
its history — verified before making it public.

**Known limitation if you redeploy this**: API routes have no authentication layer — anyone with
the URL could trigger a scan/import/enrich. Fine for a personal single-tenant instance; add auth
before exposing this to more than one trusted user.
