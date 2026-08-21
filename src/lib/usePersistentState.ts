"use client";
import React from "react";

/**
 * useState that survives a reload via localStorage.
 *
 * The restore-then-persist split must flip its "hydrated" gate through a STATE
 * update, not a ref. A ref mutates synchronously inside the restore effect,
 * so on the very first commit the persist effect (which runs right after, in
 * the same flush) would already see hydrated=true but a still-stale `state`
 * closure from before the restore's setState took effect — and immediately
 * overwrite the just-read value with the pre-restore default. Gating on state
 * instead forces a fresh render (and a fresh closure) before the persist
 * effect is allowed to write, which is what actually avoids the race.
 * (Confirmed by reproduction: a Playwright reload test cleared storage on
 * every load until this was fixed to use state.)
 */
export function usePersistentState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = React.useState<T>(initial);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setState(JSON.parse(raw));
    } catch {
      /* corrupt value or private mode — fall back to initial */
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  React.useEffect(() => {
    if (!hydrated) return; // don't clobber storage with `initial` before restore's render lands
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [key, state, hydrated]);

  return [state, setState];
}
