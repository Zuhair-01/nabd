# LinkedIn post draft — NABD

I built and shipped a real B2B sales-intelligence tool, end to end, using zero paid APIs.

NABD (نبض, "pulse") detects buying signals for target companies from free public sources — Google News RSS, Hacker News, and every major ATS's own public job-board API (Greenhouse, Lever, SmartRecruiters, Workable) — scores them with a transparent formula (FIT × SIGNAL × TIMING, a geometric mean so one weak axis collapses the score, ~80 lines of readable TypeScript, no black box), finds real contacts via Hunter.io, and drafts outreach from real facts only.

It's fully built, was deployed live, and I've now deliberately torn the infra down (Vercel + database) after validating it end to end — this was a technical/portfolio project, not a business I wanted to keep running. The repo is the complete, working, redeployable source.

What made it real rather than a demo: it shipped with actual bugs and actual fixes, not a happy-path walkthrough. A relevance filter that matched "Noon" (a real fintech) inside the word "afternoon" — fixed with word-boundary regex. A `TIMESTAMP` column (not `TIMESTAMPTZ`) that silently broke signal-decay scoring across timezones, caught because a score appeared to increase with age, which is mathematically impossible. An enrichment endpoint with no dedup constraint that doubled every contact row on re-click, caught live at 10 rows for 5 real people. Every one of those is in the commit history with what broke and how it was actually confirmed fixed.

Stack: Next.js 16, TypeScript, Postgres (Neon), Tailwind, hand-rolled CSS animation — no animation/3D dependencies, no paid APIs in the default config.

Repo: github.com/Zuhair-01/nabd

---
Notes for Zoher before posting:
- Swap in a screenshot or the banner GIF/PNG if you want an image attached — post reads fine text-only too.
- Consider tagging #buildinpublic #nextjs #typescript if you want reach.
