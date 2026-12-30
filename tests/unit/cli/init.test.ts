/** ==============================================================
 * 🧪 Init CLI test
 * ---------------------------------------------------------------
 * Creates a project from this template and checks its identity. Not copied
 * into new projects.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

describe("electron-blueprint init", () => {
  let parent: string;
  let project: string;
  const read = (file: string) => readFileSync(path.join(project, file), "utf8");

  beforeAll(() => {
    parent = mkdtempSync(path.join(tmpdir(), "electron-blueprint-"));
    project = path.join(parent, "my-app");
    execFileSync(process.execPath, [
      "cli/main.js",
      "init",
      project,
      "--yes",
      "--source",
      ".",
      "--name",
      "@acme/my-app",
      "--repo",
      "acme/my-app",
      "--no-git",
      "--no-install",
    ]);
  });

  afterAll(() => {
    rmSync(parent, { recursive: true, force: true });
  });

  it("makes a private app with its own identity", () => {
    const pkg = JSON.parse(read("package.json")) as Record<string, unknown>;
    expect(pkg).toMatchObject({
      name: "@acme/my-app",
      version: "0.0.0",
      private: true,
      main: ".vite/build/main.cjs",
    });
    for (const key of ["bin", "blueprint", "publishConfig"]) {
      expect(pkg).not.toHaveProperty(key);
    }
  });

  it("puts the app on vk with its own name", () => {
    expect(JSON.parse(read(".vishwakarma/vk.json"))).toMatchObject({ name: "my-app" });
    expect(existsSync(path.join(project, ".devenv"))).toBe(false);
  });

  it("copies the app and leaves the CLI behind", () => {
    for (const file of ["forge.config.mts", "index.html", "src/main/main.ts", ".gitignore"]) {
      expect(existsSync(path.join(project, file)), file).toBe(true);
    }
    for (const file of ["cli", "tests/unit/cli", ".vite", "out"]) {
      expect(existsSync(path.join(project, file)), file).toBe(false);
    }
  });
});
