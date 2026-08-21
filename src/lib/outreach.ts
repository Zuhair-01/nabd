/**
 * Outreach lifecycle — the state machine behind the Approval Queue, Inbox and Pipeline.
 * States are the board's vocabulary (docs/BRAND.md §6); nothing invents new ones.
 *
 * drafted → approved → queued → sent → reply → meeting
 *     └────→ rejected                  └────→ bounced
 *
 * Human-in-the-loop is structural: nothing reaches `queued` without passing through
 * `approved`, so no AI draft can leave the system unreviewed.
 */
export type OutreachState =
  | "drafted"
  | "approved"
  | "rejected"
  | "queued"
  | "sent"
  | "reply"
  | "meeting"
  | "bounced";

const TRANSITIONS: Record<OutreachState, OutreachState[]> = {
  drafted: ["approved", "rejected"],
  approved: ["queued", "rejected"],
  rejected: ["drafted"],
  queued: ["sent", "rejected"],
  sent: ["reply", "bounced"],
  reply: ["meeting"],
  meeting: [],
  bounced: ["drafted"],
};

export const canTransition = (from: OutreachState, to: OutreachState) =>
  TRANSITIONS[from].includes(to);

export function transition(from: OutreachState, to: OutreachState): OutreachState {
  if (!canTransition(from, to)) {
    throw new Error(`Illegal outreach transition: ${from} → ${to}`);
  }
  return to;
}

/** Terminal for reporting purposes — no further automated movement. */
export const isTerminal = (s: OutreachState) => TRANSITIONS[s].length === 0;

/** What the UI offers next, in the order it should render the buttons. */
export const nextActions = (s: OutreachState) => TRANSITIONS[s];
