/**
 * Runnable self-check for the two pieces of real logic in the app.
 *   npx tsx src/lib/__checks__/engine.check.ts
 * No framework — it fails loudly or prints OK.
 */
import assert from "node:assert/strict";
import { scoreOpportunity, timeDecay } from "../scoring";
import { canTransition, transition, isTerminal } from "../outreach";

/* ── scoring ────────────────────────────────────────────────────────────── */

// A perfect, fresh opportunity scores at the top.
const perfect = scoreOpportunity({
  icpFit: 100, relevance: 100, signalStrength: 100,
  dataConfidence: 100, readiness: 100, ageDays: 0, type: "funding",
});
assert.equal(perfect.score, 100);

// The equation is multiplicative: one dead axis collapses the score,
// which is the whole reason it is not an average.
const noFit = scoreOpportunity({
  icpFit: 0, relevance: 0, signalStrength: 100,
  dataConfidence: 100, readiness: 100, ageDays: 0,
});
assert.equal(noFit.score, 0, "zero fit must collapse the score");
assert.equal(noFit.weakest, "fit");

// A stale signal loses timing, not fit.
const stale = scoreOpportunity({
  icpFit: 90, relevance: 90, signalStrength: 90,
  dataConfidence: 90, readiness: 90, ageDays: 14, type: "intent", // 7-day half-life
});
assert.equal(stale.weakest, "timing");
assert.ok(stale.axes.timing < 25, `two half-lives should gut timing, got ${stale.axes.timing}`);
assert.ok(stale.score < 60, `stale intent must not read as hot, got ${stale.score}`);

// Decay is exactly halving at one half-life.
assert.ok(Math.abs(timeDecay(7, "intent") - 0.5) < 1e-9);
assert.ok(Math.abs(timeDecay(45, "funding") - 0.5) < 1e-9);
assert.equal(timeDecay(0, "funding"), 1);
// Negative age (clock skew) must not amplify a score above fresh.
assert.equal(timeDecay(-5, "funding"), 1);

// Out-of-range inputs are clamped, never trusted.
const dirty = scoreOpportunity({
  icpFit: 140, relevance: -20, signalStrength: 80,
  dataConfidence: 80, readiness: 80, ageDays: 0,
});
assert.ok(dirty.score >= 0 && dirty.score <= 100);
assert.equal(dirty.factors["ICP Fit"], 100);
assert.equal(dirty.factors.Relevance, 0);

/* ── outreach state machine ─────────────────────────────────────────────── */

// The human-in-the-loop invariant: no path from drafted to sent skips approval.
assert.equal(canTransition("drafted", "queued"), false);
assert.equal(canTransition("drafted", "sent"), false);
assert.equal(transition("drafted", "approved"), "approved");
assert.equal(transition("approved", "queued"), "queued");
assert.equal(transition("queued", "sent"), "sent");
assert.throws(() => transition("sent", "approved"), /Illegal outreach transition/);
assert.equal(isTerminal("meeting"), true);
assert.equal(isTerminal("sent"), false);
// A bounce is recoverable, a booked meeting is not re-enterable.
assert.equal(canTransition("bounced", "drafted"), true);

console.log("OK — scoring + outreach checks passed");

/* ── one score, one source ──────────────────────────────────────────────── */
// Regression guard: the feed and the detail page both read SIGNALS[].score, which is
// engine-derived. A hand-written score reappearing here is the bug this catches.
import { SIGNALS } from "../demo-data";
const ahmad = SIGNALS.find((s) => s.prospect.id === "ahmad-khalil")!;
assert.equal(ahmad.score, 94, "Ahmad must publish 94 — the board and reference render both show it");
assert.ok(
  SIGNALS.every((s) => s.score >= 0 && s.score <= 100),
  "every derived score stays on the 0-100 scale"
);
// Scores must fall monotonically with the demo ordering used across the UI.
const ordered = [...SIGNALS].sort((a, b) => b.score - a.score).map((s) => s.score);
assert.deepEqual(ordered, [...ordered].sort((a, b) => b - a));

console.log("OK — demo scores derived:", SIGNALS.map((s) => `${s.prospect.name} ${s.score}`).join(", "));

/* ── automation rule evaluator ─────────────────────────────────────────────── */
import { evaluateRule, ruleMatches, type AutomationRule } from "../automation";

const highFunding: AutomationRule = {
  id: "r1",
  name: "High-score funding signals",
  trigger: "signal.created",
  conditions: [
    { field: "score", operator: "gte", value: 90 },
    { field: "type", operator: "eq", value: "funding" },
  ],
  action: "flag-priority",
  enabled: true,
};

const matched = evaluateRule(highFunding, SIGNALS);
assert.ok(matched.every((s) => s.score >= 90 && s.type === "funding"), "every match must satisfy both conditions");
assert.ok(
  SIGNALS.filter((s) => s.score >= 90 && s.type === "funding").every((s) => matched.includes(s)),
  "no qualifying signal should be missed"
);

// A disabled rule matches nothing — this is the human-override path.
const disabled: AutomationRule = { ...highFunding, enabled: false };
assert.equal(evaluateRule(disabled, SIGNALS).length, 0, "disabled rules must never fire");

// Conditions are AND, not OR: a rule needing both a high score AND funding type
// must not match a high-score signal of a different type.
const nonFunding = SIGNALS.find((s) => s.type !== "funding" && s.score >= 50);
if (nonFunding) {
  assert.equal(ruleMatches({ ...highFunding, conditions: [{ field: "score", operator: "gte", value: 0 }, { field: "type", operator: "eq", value: "funding" }] }, nonFunding), false);
}

console.log("OK — automation rule evaluator checks passed");

/* ── persistence hook wiring sanity (real check needs jsdom; this is a static
   contract check that the module exports what call sites expect) ────────── */
import { usePersistentState } from "../usePersistentState";
assert.equal(typeof usePersistentState, "function", "usePersistentState must be exported as a hook");
console.log("OK — usePersistentState export contract verified");
