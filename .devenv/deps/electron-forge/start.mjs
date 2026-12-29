#!/usr/bin/env node
/** ==============================================================
 * ▶️ Start the app in development
 * ---------------------------------------------------------------
 * Runs `electron-forge start`: the dev server, hot reload for the window
 * and a restart when the main process changes. Type `rs` to restart.
 *
 * HOW TO RUN:
 *   npm run forge:start
 *   npm run dev
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `forge:start`.
 *
 * @module forge-start
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "forge:start",
  bin: "electron-forge",
  args: ["start"].concat(forwardedArgs()),
});
