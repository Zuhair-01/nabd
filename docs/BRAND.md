# NABD | نبض — Brand Truth
Source: brand identity board (2026-08-21) + Grok master design spec + Pulse Feed reference render.
Where the two disagree, **the brand board wins** and the delta is noted.

## 1. Identity
- Name: **NABD | نبض** (nabd = "pulse")
- Motto (primary): KNOW WHO TO REACH. KNOW WHY NOW. / اعرف من يحتاجك، ولماذا الآن.
- Motto (secondary): TURN SIGNALS INTO SALES. / نحوّل إشارات السوق إلى مبيعات.
- Equation: **FIT × SIGNAL × TIMING = OPPORTUNITY**
  AR: الملاءمة × الإشارة × التوقيت = الفرصة
- Positioning line (social): "The best leads don't fill out a form. They leave signals."
- Personality: Intelligent · Premium · Precise · Calm · Confident · Analytical · Human · Arabic-native

## 2. Logo system
- Wordmark: `NABD` (Inter-like, tight tracking, 700) + hairline divider `|` + `نبض`.
- The **A** carries the pulse motif (a small waveform notch through the apex). This is the
  single ownable detail — never substitute a plain A in the primary lockup.
- Lockups: (a) light bg, (b) dark bg (white/teal wordmark, teal نبض), (c) icon + wordmark,
  (d) icon only.
- Icon mark: rounded-square tile, dark navy, containing a compressed pulse glyph.
  Ships at 16px and 32px — the glyph simplifies at 16px (fewer peaks).
- Divider `|` is always `--color-secondary` (teal) on dark, `--color-border-strong` on light.

## 3. Graphic motif
A continuous thin **pulse waveform** — long flat runs, sparse sharp peaks, small filled dots at
inflection points. Used as: hero background line, section divider, empty-state art, loading
indicator, motion signature. Stroke 1.5–2px, rounded caps. Never thick, never neon.

## 4. Color system (board values are authoritative)
| Role | Token | Hex | Delta vs Grok spec |
|---|---|---|---|
| Deep Slate-Navy | `--color-primary` | `#0D1729` | Grok had `#0F172A` → board is 1 step deeper |
| Primary text / dark surface | `--color-text` / `--color-bg-dark` | `#0F172A` | same |
| Refined Teal | `--color-secondary` | `#0D9488` | same |
| Warm Amber-Signal | `--color-accent` / `--color-signal` | `#F59E0B` | same |
| Pure White | `--color-bg` | `#FFFFFF` | same |
| Soft Gray | `--color-bg-subtle` | `#F8FAFC` | same |
| Soft Slate (surface hover) | `--color-surface-hover` | `#F1F5F9` | same |
| Muted text | `--color-text-muted` | `#64748B` | same |
| Borders | `--color-border` | `#E2E8F0` | same |
| Success (Teal-Green) | `--color-success` | `#109981` | Grok `#059669` → **board wins**, it is teal-leaning by design |
| Warning Amber | `--color-warning` | `#F59E0B` | Grok `#D97706` → board reuses signal amber |
| Danger Soft Red | `--color-danger` | `#EF4444` | Grok `#DC2626` → board is softer on purpose |

Score bands: high `--color-score-high` `#109981`, mid `#D97706`, low `#94A3B8`.
Gradients are permitted only as a **teal→amber** ramp on data viz and the pipeline donut.

## 5. Typography
- English: **Inter** (system-ui fallback). Display 48/56/700 tracking -0.02em → Label 12/16/500 uppercase 0.04em.
- Arabic: **IBM Plex Sans Arabic** or **Noto Sans Arabic**, 500–700, line-height +2–4px vs Latin.
- Numbers/data: `tabular-nums` everywhere — scores, currency, %, counts, timestamps.

## 6. Semantic state vocabulary (from board — richer than the Grok spec)
- Signal strength: `Strong` (teal) · `Medium` (amber) · `Low` (slate) · `New` (navy) · `AI Processing` (teal, animated)
- Outreach lifecycle: `Approved` · `Queued` · `Sent` · `Reply Detected` · `Meeting Booked`
- Agent state: `Active` (teal dot) · `Paused` (amber)

## 7. Score component (board is more specific than the spec)
Score `94 /100` plus a **five-factor breakdown with mini bars**:
ICP Fit · Signal Strength · Readiness · Relevance · Data Confidence.
Used at 24 / 40 / 64px ring; the 5-bar breakdown appears at 64px and in Prospect Detail.

## 8. Information architecture (board nav wins over the 48-page spec)
- **App nav:** Pulse Feed · Prospects · Companies · Agents · Engage · Inbox · Pipeline · Analytics · Settings · API
- **Marketing nav:** Product · Signals · Prospects · Campaigns · Analytics · Pricing · Login · Start Free
- **Brand architecture:** NABD → Signals · Agents · Engage · Client → Inbox · Pipeline · Insights · API
- **Agency mode:** "One NABD. Every client." — multi-client signals, campaigns, pipeline.
  AR: أصول / تحكم بكل العملاء

## 9. Dashboard overview KPIs (canonical demo numbers)
**Superseded 2026-08-22**: these were the original demo-data numbers; `/app` now shows real
computed values (real signal count, real avg score, real contact count) and dropped Pipeline
Impact entirely since NABD's real schema has no deal/revenue tracking — a fabricated dollar figure
would be fiction, not a brand number. Kept here only as the historical demo reference.
New Signals **127** (+10% vs yesterday) · Hot Prospects **32** (+18% this week) ·
Avg NABD Score **87** (+4 pts) · Pipeline Impact **$2.45M** (+$310K last 7 days)

## 10. Motion language (four frames, board-defined)
`Signal Appears` → `Expands Into Prospect` → `Score Updates` → `Opportunity Path`
Waveform draws in, node expands to a card, score ring sweeps, path traces to pipeline.
Durations 150/220/320ms, easing `cubic-bezier(.25,.1,.25,1)`, all disabled under reduced-motion.

## 11. Voice
Do: precise, relevant, actionable · human-led, AI-powered, results-driven.
Don't: endless data dumps · vague buzzwords · hype without substance.
AR tone: واثق · هادئ · دقيق · موثوق (confident, calm, precise, trustworthy).

## 12. Social / narrative assets
Dark cityscape photography, heavy navy grade, white condensed headline, NABD lockup bottom-left.
Headline pattern: bold claim in EN + Arabic subline. Formats: LinkedIn, X, Instagram, Story.

## 13. Investor numbers (deck reference, not product data)
TAM $28B+ sales intelligence · +34% qualified-pipeline growth · $2.4M revenue impact.

## 14. Hero motion (real techniques, added 2026-08-22)
Sourced via `open-pinterest` (refs in `design-refs/pinterest/`, gitignored — reference only, never
shipped as assets) then rebuilt natively in CSS, zero new dependency:
- **Floating 3D pulse orbs** (`components/marketing/HeroOrb.tsx`) — three layered-gradient spheres
  (offset highlight + mid-tone body + dark rim + blurred glow halo), each floating on an
  independent period. Matches the brand name itself (نبض = pulse).
- **Breathing background wash** (`.marketing-surface` in `globals.css`) — `@property`-typed custom
  properties drive the radial-gradient positions through `@keyframes` for real slow drift.
- **Card float + tilt** (`components/marketing/FloatingTilt.tsx`) — continuous CSS float +
  pointer-driven 3D tilt (max 6deg), split across two nested elements so the CSS `animation` and
  the JS-driven inline `transform` don't fight over the same property.
Full technique writeup (including the real bugs each one cost) is in the global
`frontend_master_spec` memory's "Verified Techniques" section — check there before re-sourcing
Pinterest refs for the same look on a future project.
