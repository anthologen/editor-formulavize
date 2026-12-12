import { describe, test, expect, vi } from "vitest";
import { trackEvent } from "src/telemetry/swetrix";

describe("trackEvent", () => {
  test("is a no-op before initTelemetry is called", () => {
    expect(() => trackEvent("EXPORT", { format: "png" })).not.toThrow();
  });

  test("stays a no-op when a window exists but telemetry was never started", () => {
    // Mirrors the tutorial tests, which stub a partial window object.
    vi.stubGlobal("window", { setTimeout: globalThis.setTimeout });
    try {
      expect(() => trackEvent("TUTORIAL_STARTED", { index: 0 })).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
