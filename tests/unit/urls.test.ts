/** ==============================================================
 * 🧪 URL rule tests
 * ---------------------------------------------------------------
 * Which addresses are the app, and which links may leave it.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { describe, expect, it } from "vitest";
import { isAppUrl, isSafeExternalUrl } from "../../src/main/urls.js";

describe("isAppUrl", () => {
  it("accepts any path on the dev server's origin", () => {
    expect(isAppUrl("http://localhost:5173/a?b#c", "http://localhost:5173")).toBe(true);
    expect(isAppUrl("http://localhost:5174/", "http://localhost:5173")).toBe(false);
    expect(isAppUrl("http://localhost:5173.evil.test/", "http://localhost:5173")).toBe(false);
  });

  it("accepts only the built page in a packaged app", () => {
    const entry = "file:///opt/app/index.html";
    expect(isAppUrl("file:///opt/app/index.html#/settings", entry)).toBe(true);
    expect(isAppUrl("file:///etc/passwd", entry)).toBe(false);
    expect(isAppUrl("file://server/opt/app/index.html", entry)).toBe(false);
    expect(isAppUrl("https://example.com/opt/app/index.html", entry)).toBe(false);
  });

  it("refuses text that is not a URL", () => {
    expect(isAppUrl("", "file:///opt/app/index.html")).toBe(false);
  });
});

describe("isSafeExternalUrl", () => {
  it("allows https only", () => {
    expect(isSafeExternalUrl("https://www.electronjs.org/docs")).toBe(true);
    for (const url of [
      "http://example.com",
      "file:///C:/Windows/System32/calc.exe",
      "javascript:alert(1)",
      "ms-settings:privacy",
      "https://user:secret@example.com",
      "nonsense",
    ]) {
      expect(isSafeExternalUrl(url), url).toBe(false);
    }
  });
});
