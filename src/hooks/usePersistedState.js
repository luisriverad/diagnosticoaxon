import { useEffect, useRef, useState } from "react";

const PREFIX = "axon.cc.v1.";

/**
 * Persistent state, auto-saved to localStorage under a namespaced key.
 * Usage: const [v, setV] = usePersistedState("tool.5ws.task1", "");
 */
export function usePersistedState(key, initial) {
  const storageKey = PREFIX + key;
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw == null) return typeof initial === "function" ? initial() : initial;
      return JSON.parse(raw);
    } catch {
      return typeof initial === "function" ? initial() : initial;
    }
  });

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [storageKey, state]);

  return [state, setState];
}
