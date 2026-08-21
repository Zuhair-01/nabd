# NABD — build status (2026-08-21)

Run it: `npm run dev` → http://localhost:3000 (marketing) · /app (product) · /brand (brand sheet)
Verify logic: `npm run check` · Verify build: `npm run build`

## Done — the Opus-tier spine (taste + architecture + engine)

| Phase | State | Notes |
|---|---|---|
| 0 Foundation | **done** | Tokens as Tailwind v4 `@theme` from the **board** hexes (success `#109981`, danger `#EF4444`, primary `#0D1729`), Inter + IBM Plex Sans Arabic, reduced-motion zeroing, `Logo` with the pulse-notch A, `LogoMark` (simplifies under 20px), `Waveform` motif |
| 1 Components | **done** | Button · ScoreRing · ScoreBreakdown (5 factors) · SignalPill · StatePill (12 board states) · WhyBlock · AIRecommendation · Card · Avatar/AvatarGroup · CompanyChip · Input/Select/Toggle · Banner · Skeleton(+Card) · EmptyState · KpiTile · Donut · Sparkline · Tabs · FilterChipBar · Timeline · ProgressStepper · Modal · Drawer · ToastProvider · Tooltip |
| 2 App shell | **done** | Navy collapsible sidebar (board's 10 items, 240/64), top bar with ⌘K search, live locale switch, full RTL mirror via logical properties |
| 3 Pulse Feed | **done** | Matches the approved reference render; filters, search, approve→toast, j/k/a/Enter keyboard, empty + skeleton states, EN/AR |
| 4 Overview | **done** | Board KPI row (127 / 32 / 87 / $2.45M) with sparklines, pulse digest, hot prospects, pipeline donut, EN/AR |
| 5 Prospects | **done** | List (sortable bands, search) + detail: 5-factor breakdown, FIT/SIGNAL/TIMING axes, limiting-factor advice, activity timeline, Draft Outreach modal |
| 8 Marketing | **hero + full page done** | Nav, hero (waveform motif + live product card), problem band, 6 capabilities, 4-step how-it-works, agency, pricing, FAQ, final CTA, footer — EN with real Arabic sublines |
| — **System layer** | **done + tested** | `lib/scoring.ts` (FIT × SIGNAL × TIMING, geometric mean, per-type half-life decay) · `lib/outreach.ts` (8-state machine, no draft→sent path that skips approval) · `npm run check` self-check, 20 assertions, passing |

**One score, one source.** Scores are derived by the engine in `lib/demo-data.ts`, never hand-written,
so the feed, list and detail cannot disagree. A regression assert guards it.

## Verified
- `npm run build` clean · `npx tsc --noEmit` clean · `npm run check` passing
- Real browser at 1440×900, **LTR and RTL**, zero console errors — shots in `docs/shots/`

## Not built yet (deliberate — see docs/PLAN.md)
Phases 6 (Engage: approvals queue, campaigns, inbox, pipeline board), 7 (Agents, Analytics),
9 (Settings, API, Agency mode), 10 (motion polish, axe pass, visual regression wiring).
Routes `/app/companies`, `/app/agents`, `/app/engage`, `/app/inbox`, `/app/pipeline`,
`/app/analytics`, `/app/settings`, `/app/api` are **in the sidebar but have no page yet** —
they 404. Nothing was scaffolded as an empty shell on purpose.
