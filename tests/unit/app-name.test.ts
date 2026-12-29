/** ==============================================================
 * 🧪 App name tests
 * ---------------------------------------------------------------
 * The names that files, installers and people see.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { describe, expect, it } from "vitest";
import { appNames } from "../../configs/app-name.mts";

describe("appNames", () => {
  it("drops the npm scope", () => {
    expect(appNames({ name: "@acme/my-app" })).toEqual({ title: "my-app", id: "my-app" });
  });

  it("shows productName to people and keeps the id for files", () => {
    expect(appNames({ name: "my-app", productName: "My App" })).toEqual({
      title: "My App",
      id: "my-app",
    });
  });
});
