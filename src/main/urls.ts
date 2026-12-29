/** ==============================================================
 * 🔗 URL rules
 * ---------------------------------------------------------------
 * Decides which addresses count as the app itself, and which links may
 * leave it. Pure functions, so the tests need no Electron.
 *
 * HOW TO RUN:
 *   import { isAppUrl, isSafeExternalUrl } from "./urls.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * Parses a URL without throwing.
 *
 * @param value - The text to parse.
 * @returns The URL, or `null` when it is not one.
 */
function parse(value: string): URL | null {
  return URL.canParse(value) ? new URL(value) : null;
}

/**
 * Whether an address is the app's own page.
 *
 * On the dev server any path on the same origin counts. In a packaged app
 * only the one `index.html` file does, because every `file:` page shares
 * the same origin.
 *
 * @param url - The address to check.
 * @param entry - The page the window loads.
 * @returns `true` for the app's own page.
 *
 * @example
 * ```ts
 * isAppUrl("http://localhost:5173/settings", "http://localhost:5173"); // true
 * isAppUrl("file:///etc/passwd", "file:///opt/app/index.html"); // false
 * ```
 */
export function isAppUrl(url: string, entry: string): boolean {
  const target = parse(url);
  const own = parse(entry);
  if (target === null || own === null) {
    return false;
  }
  if (own.protocol === "file:") {
    return (
      target.protocol === "file:" && target.host === own.host && target.pathname === own.pathname
    );
  }
  return target.origin === own.origin;
}

/**
 * Whether a link may open in the user's browser: `https:` only, with no
 * user name or password in it.
 *
 * @param url - The link.
 * @returns `true` when it is safe to hand to the operating system.
 *
 * @example
 * ```ts
 * isSafeExternalUrl("https://www.electronjs.org"); // true
 * isSafeExternalUrl("file:///C:/Windows/System32/calc.exe"); // false
 * ```
 */
export function isSafeExternalUrl(url: string): boolean {
  const target = parse(url);
  return target?.protocol === "https:" && target.username === "" && target.password === "";
}
