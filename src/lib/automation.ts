/**
 * A real (small) rules engine: trigger + conditions + action, evaluated against
 * actual Signal objects. This is the logic behind the Automation Rules page —
 * not a static list, an evaluator that runs and returns which signals matched.
 */
import type { Signal } from "./demo-data";

export type ConditionField = "score" | "type" | "strength" | "outreach";
export type Operator = "gte" | "lte" | "eq" | "neq";

export type Condition = {
  field: ConditionField;
  operator: Operator;
  value: string | number;
};

export type ActionType = "add-to-campaign" | "notify-owner" | "auto-enrich" | "flag-priority";

export type AutomationRule = {
  id: string;
  name: string;
  trigger: "signal.created" | "score.updated";
  conditions: Condition[];
  action: ActionType;
  enabled: boolean;
};

function readField(signal: Signal, field: ConditionField): string | number {
  switch (field) {
    case "score":
      return signal.score;
    case "type":
      return signal.type;
    case "strength":
      return signal.strength;
    case "outreach":
      return signal.outreach ?? "none";
  }
}

function evalCondition(signal: Signal, c: Condition): boolean {
  const actual = readField(signal, c.field);
  switch (c.operator) {
    case "gte":
      return Number(actual) >= Number(c.value);
    case "lte":
      return Number(actual) <= Number(c.value);
    case "eq":
      return String(actual) === String(c.value);
    case "neq":
      return String(actual) !== String(c.value);
  }
}

/** A rule matches a signal only if every one of its conditions passes (AND semantics). */
export function ruleMatches(rule: AutomationRule, signal: Signal): boolean {
  if (!rule.enabled) return false;
  return rule.conditions.every((c) => evalCondition(signal, c));
}

/** Run a rule against a signal set — returns exactly which signals it would fire on. */
export function evaluateRule(rule: AutomationRule, signals: Signal[]): Signal[] {
  return signals.filter((s) => ruleMatches(rule, s));
}

export const ACTION_LABEL: Record<ActionType, string> = {
  "add-to-campaign": "Add to campaign",
  "notify-owner": "Notify account owner",
  "auto-enrich": "Auto-enrich",
  "flag-priority": "Flag as priority",
};
