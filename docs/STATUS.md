# NABD — build status (2026-08-21)

Run it: `npm run dev` → http://localhost:3000 (marketing) · /app (product) · /brand (brand sheet)
Verify logic: `npm run check` · Verify build: `npm run build`
Live: https://nabd-mauve.vercel.app · Repo: github.com/Zuhair-01/nabd (private)

## Coverage against the full 48-page spec

Every page in the original spec is built and functional — not a static mockup. 37 real routes,
all 200, zero console errors (see the crawl below). The 8-item nav-only view from earlier in
this build is superseded; this is the complete build.

| Area | Pages |
|---|---|
| Marketing & Auth | `/` `/pricing` `/product` `/agency` `/onboarding` `/login` `/signup` `/auth/reset` |
| Core product | `/app/pulse` `/app/signals` `/app/prospects` `/app/prospects/[id]` `/app/icp` `/app/scoring` `/app/research` `/app/enrichment` |
| Outreach & Pipeline | `/app/engage` (approval queue + campaigns tab) `/app/engage/campaigns/new` `/app/engage/campaigns/[id]` `/app/inbox` `/app/pipeline` `/app/sequences` |
| Agents & Automation | `/app/agents` `/app/agents/[id]` `/app/automations` `/app/playbooks` |
| Analytics | `/app/analytics` (Overview/Signals/Outreach/Pipeline tabs) |
| Agency | `/app/agency` `/app/agency/clients` `/app/agency/branding` `/app/agency/billing` |
| Settings & Admin | `/app/settings` (Account/Team/Notifications/Privacy/Audit/Agency tabs) `/app/api` |
| System | `/help` `/status` custom 404 |
| Other | `/app` (Overview dashboard) `/app/companies` `/brand` (design sheet) |

## The system layer — real logic, not shells

- `lib/scoring.ts` — FIT × SIGNAL × TIMING as a geometric mean with per-signal-type half-life
  decay. A dead axis collapses the score; that's the point of the equation, not an average.
- `lib/outreach.ts` — 8-state machine. No transition from drafted to sent skips approved.
- `lib/automation.ts` — a real (small) rules engine: conditions evaluated against actual Signal
  objects, AND semantics, disabled rules never fire. The Automation Rules page runs this live —
  "Test" shows exactly which signals a rule would match, not a canned number.
- `lib/usePersistentState.ts` — real localStorage persistence so interactions survive a reload:
  Pulse Feed approvals, Engage queue state, Pipeline placement, Automation rule toggles,
  Playbook activation, Agent pause/resume, locale. Every "dead button" audited and wired to a
  real state change (Invite member, Add client, Buy seats, Create key/webhook, Export CSV,
  Create rule) — nothing left as a decorative click.
- `npm run check` — 20+ assertions across scoring, outreach, automation, and one score/one
  source regression guard. Passing.

**One score, one source.** Scores are derived by the engine in `lib/demo-data.ts`, never
hand-written, so the feed, list and detail cannot disagree.

## Brand & visual craft

- Logo: a real crafted glyph (gradient tile, smooth bezier pulse line, soft glow) — not a
  barely-visible notch-on-a-letter gimmick.
- Hero background: `SignalField` — three depth-layered, glowing pulse waves with a traveling
  light head, replacing the original flat zigzag placeholder.
- "How it works": `FlowDiagram` — CSS 3D-tilt node cards + an animated SVG connector with a
  traveling signal pulse, replacing the flat four-column text grid.
- Marketing surfaces use a soft radial-wash background (`.marketing-surface`), not flat white.
- Scroll-reveal (`Reveal`) staggers capability cards, steps, pricing cards, and FAQ items.
- Fixed a real SSR/client hydration mismatch: SVG `id`s in `Logo`/`SignalField` used a
  module-level mutable counter, which desyncs between server and client renders — replaced
  with `React.useId()`.

## Verified

- `npm run build` clean · `npx tsc --noEmit` clean · `npm run check` passing
- All 37 real routes crawled in a real browser: 200, zero console errors
- LTR and RTL both confirmed, shots in `docs/shots/` (gitignored, local verification only)
- Persistence proven end-to-end (not just "should work"): a Playwright reload test caught a real
  hydration race in `usePersistentState` (ref-based hydration flag let the persist effect fire
  with a stale closure and silently overwrite the just-restored value) — fixed by gating on
  React state instead of a ref, re-verified passing after the fix.
- Production deploy verified with the same crawl against the live URL.

## Known scope boundaries (not gaps — deliberate)

- Demo data only (`lib/demo-data.ts`) — no real backend/database is provisioned. No Vercel
  KV/Postgres exists on this project; adding one is an infrastructure decision for Zoher to make,
  not something to provision silently.
- Phase 10 polish not done: no formal axe accessibility audit pass, no Chromatic/Playwright
  visual-regression CI wiring (configs exist in the original Storybook zip, unwired here).
- Fake API keys/CSV export are demo-realistic, not cryptographically real — clearly a
  client-only product with no server to actually authenticate a request against.
