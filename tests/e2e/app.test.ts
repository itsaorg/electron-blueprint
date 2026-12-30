/** ==============================================================
 * 🧪 App smoke test
 * ---------------------------------------------------------------
 * Starts the built app in Electron and checks what a user and an attacker
 * would find. `npm run electron:smoke` builds the app first.
 *
 * HOW TO RUN:
 *   npm run electron:smoke
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { _electron, type ElectronApplication, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readAppNames } from "../../configs/app-name.mts";

describe("the built app", () => {
  let app: ElectronApplication;
  let page: Page;
  let userData: string;

  beforeAll(async () => {
    // GitHub's and Docker's Linux machines cannot run Chromium's own sandbox helper.
    const sandbox = process.platform === "linux" && process.env["CI"] ? ["--no-sandbox"] : [];
    // The app keeps its data in a folder of this run, which goes away afterwards.
    userData = mkdtempSync(path.join(tmpdir(), "electron-smoke-"));
    const args = [".", `--user-data-dir=${userData}`, ...sandbox];
    app = await _electron.launch({ args });
    page = await app.firstWindow();
    await page.waitForSelector("dl");
  }, 60_000);

  afterAll(async () => {
    await app.close();
    rmSync(userData, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  });

  it("shows its name and versions", async () => {
    expect(await page.title()).toBe(readAppNames().title);
    expect(await page.textContent("h1")).toBe(readAppNames().title);
    const electron = await app.evaluate(() => process.versions.electron);
    expect(await page.textContent("dl")).toContain(electron);
  });

  it("gives the page the bridge and no Node.js", async () => {
    const seen = await page.evaluate(() => ({
      bridge: Object.keys(window.app).sort(),
      require: typeof (globalThis as Record<string, unknown>)["require"],
      process: typeof (globalThis as Record<string, unknown>)["process"],
    }));
    expect(seen).toEqual({
      bridge: ["getInfo", "openExternal"],
      require: "undefined",
      process: "undefined",
    });
  });

  it("refuses links that are not https", async () => {
    expect(await page.evaluate(() => window.app.openExternal("file:///etc/passwd"))).toBe(false);
  });

  it("stays on its own page and opens no windows", async () => {
    const before = page.url();
    await page.evaluate(() => {
      window.open("about:blank");
      window.location.href = "https://example.com/";
    });
    await page.waitForTimeout(500);
    expect(page.url()).toBe(before);
    expect(app.windows()).toHaveLength(1);
  });

  it("blocks inline scripts", async () => {
    const ran = await page.evaluate(() => {
      const script = document.createElement("script");
      script.textContent = "window.inlineRan = true";
      document.head.append(script);
      return "inlineRan" in window;
    });
    expect(ran).toBe(false);
  });
});
