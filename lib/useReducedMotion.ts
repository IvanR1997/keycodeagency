import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Same intent as framer-motion's useReducedMotion, but SSR-hydration-safe:
 * useSyncExternalStore reports `false` for the server-rendered pass and can
 * safely flip to the real client value right after hydration without
 * triggering a hydration mismatch.
 */
export function useIsReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
