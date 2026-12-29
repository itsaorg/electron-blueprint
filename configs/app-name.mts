/** ==============================================================
 * 🏷️ App name
 * ---------------------------------------------------------------
 * Reads the names the build uses from `package.json`. Set `productName`
 * there to change what people see.
 *
 * HOW TO RUN:
 *   import { readAppNames } from "./app-name.mts";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { readFileSync } from "node:fs";

/**
 * Works out the app's names. An npm scope is dropped, because a `/` cannot
 * go into a file name.
 *
 * @param pkg - The parsed `package.json`.
 * @returns `title` for people, and `id` for files and installers.
 *
 * @example
 * ```ts
 * appNames({ name: "@acme/my-app", productName: "My App" });
 * // { title: "My App", id: "my-app" }
 * ```
 */
export function appNames(pkg: { name: string; productName?: string }): {
  title: string;
  id: string;
} {
  const id = pkg.name.replace(/^@[^/]+\//, "");
  return { title: pkg.productName ?? id, id };
}

/**
 * Reads this project's names.
 *
 * @returns The names from the `package.json` next to `configs/`.
 */
export function readAppNames(): { title: string; id: string } {
  const text = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  return appNames(JSON.parse(text) as { name: string; productName?: string });
}
