/** ==============================================================
 * 🧪 Vitest config for the smoke test
 * ---------------------------------------------------------------
 * Runs `tests/e2e/` alone, in plain Node.js.
 *
 * HOW TO RUN:
 *   npm run electron:smoke
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: fileURLToPath(new URL("..", import.meta.url)),
  test: { include: ["tests/e2e/**/*.test.ts"] },
});
