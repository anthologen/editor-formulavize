import * as Swetrix from "swetrix";

// A Swetrix Project ID is public, browser-side config, not a credential.
// Swetrix drops localhost events unless devMode is on, so `pnpm dev` is inert.
const PROJECT_ID = "eIvp9IaBaEU2";

// The pageview payload carries only the path, and all Formulavize sites
// report into this one project. Tag which site a view came from so the
// editor's "/" and the landing page's "/" stay distinguishable.
const SITE = "editor";

let initialized = false;

export function initTelemetry(): void {
  // The window guard is not cosmetic: vitest runs in the node environment
  // here, so this makes every call below a no-op under test with no mock.
  if (typeof window === "undefined" || initialized) return;
  Swetrix.init(PROJECT_ID);
  initialized = true;
  void Swetrix.trackViews({
    callback: (payload) => ({ ...payload, meta: { site: SITE } }),
  }).catch(() => undefined);
}

/**
 * Record a custom event. Never pass user text: event metadata must be bounded
 * enums, booleans or small integers. No fiz source, compiler output, error
 * messages, import URLs, or the user-typed export file name.
 */
export function trackEvent(
  ev: string,
  meta?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined" || !initialized) return;
  // Swetrix.track awaits a bare fetch, so a blocked or offline request
  // rejects; swallow it rather than logging an unhandled rejection.
  void Swetrix.track({ ev, meta }).catch(() => undefined);
}
