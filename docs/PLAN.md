# NABD — Build Plan

**Repo:** `C:\Users\Zoher\Desktop\Empire_Base\nabd`
**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind · CSS-variable tokens · lucide-react
**Authority order:** brand board → Pulse Feed reference render → Grok 48-page spec.
**Reused, not rebuilt:** the 15 Storybook components from `files-ccae176c.zip` are ported in
(Phase 1) rather than re-written; they already match the token system.

## Reconciliations decided up front
1. **Nav** = the board's 10 app items (adds Companies, Engage, Inbox, API), not the spec's shorter list.
2. **Colors** = board hexes (`success #109981`, `danger #EF4444`, `primary #0D1729`).
3. **PulseCard layout** = the reference render (PROSPECT label, company chip, teal AI box,
   grey "Open Prospect" + teal "Approve & Send"), NOT the looser Storybook version.
4. **Score** = ring + five-factor breakdown (ICP Fit, Signal Strength, Readiness, Relevance,
   Data Confidence), a board detail the spec omits.
5. **48 pages** are the map, not the build order. Real surfaces get built; nothing is scaffolded
   as an empty route "for later".

## Phases

| # | Phase | Ships | Done when |
|---|---|---|---|
| 0 | **Foundation** | tokens.css (board-reconciled), Tailwind config, Inter + IBM Plex Sans Arabic, `cn()`, dir/locale plumbing, Logo SVGs (wordmark w/ pulse-A, icon 16/32), waveform motif | app boots, `/` renders lockup in EN + AR |
| 1 | **Component library** | 15 ported components + brand-new: `ScoreBreakdown`, `StatePill` (11 states), `KpiTile`, `Waveform`, `Logo`, `CommandPalette` | every component renders in Storybook, LTR + RTL |
| 2 | **App shell** | navy collapsible sidebar (10 items, 240/64), top bar (search, bell w/ dot, avatar), RTL mirror, mobile drawer | shell matches board mockups both directions |
| 3 | **Pulse Feed** `/pulse` | pixel-match of the reference render: filter chips, score ring, signal pill, PROSPECT row + company chip, WHY bullets, teal AI box, Open/Approve actions; search, filtering, approve state, j/k/a keyboard, skeleton + empty | side-by-side screenshot matches reference |
| 4 | **Overview** `/` (app) | KPI row (127 / 32 / 87 / $2.45M), pulse digest, hot prospects, pipeline donut — the board's dashboard mockup, LTR + RTL | matches board dashboard, both directions |
| 5 | **Prospects** | `/prospects` list, `/prospects/[id]` detail w/ 5-factor score, signals timeline, research brief, activity | detail answers WHAT/WHY/NEXT |
| 6 | **Engage** | `/approvals` queue + Draft Outreach modal, `/campaigns`, `/inbox`, `/pipeline` board | an approved draft moves through Approved→Queued→Sent |
| 7 | **Agents + Analytics** | `/agents` (+detail), `/analytics` overview + signal/outreach/pipeline views | agent Active/Paused states live; charts token-coloured |
| 8 | **Marketing site** | `/` public: hero w/ waveform, problem band, 6 capabilities, how-it-works, product showcase, agency, pricing, FAQ, footer; `/pricing`, `/product` | EN + AR, real copy from the board |
| 9 | **Settings / API / Agency** | settings group, API keys, agency mode ("One NABD. Every client.") | — |
| 10 | **Polish** | 4-frame motion language, a11y pass (axe), visual regression (Chromatic + Playwright configs from the zip), Phase-0 security gate | tests green, gate checklist filed |

## Standing constraints
- Every colour/space/radius from tokens. No raw hex in components.
- Arabic is first-class: real copy, real RTL mirroring, +2–4px line-height — never a `dir` flip alone.
- Every decision surface answers **WHAT → WHY → NEXT**.
- Reduced-motion honoured on every animation.
- Demo data is clearly demo (`src/lib/demo-data.ts`), never presented as live.
