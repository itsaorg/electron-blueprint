#!/usr/bin/env node
/** ==============================================================
 * 📦 Package the app
 * ---------------------------------------------------------------
 * Runs `electron-forge package`: builds with Vite and writes the app for
 * this system into `out/`. Part of the `check` gate.
 *
 * HOW TO RUN:
 *   npm run forge:package
 *   npm run build
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `forge:package`.
 *
 * @module forge-package
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "forge:package",
  bin: "electron-forge",
  args: ["package"].concat(forwardedArgs()),
});
