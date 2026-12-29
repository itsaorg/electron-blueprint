#!/usr/bin/env node
/** ==============================================================
 * 💿 Make the installers
 * ---------------------------------------------------------------
 * Runs `electron-forge make`: packages the app, then writes this system's
 * installers into `out/make/`. Linux needs `dpkg`, `fakeroot` and `rpm`.
 *
 * HOW TO RUN:
 *   npm run forge:make
 *   npm run make
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `forge:make`.
 *
 * @module forge-make
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "forge:make",
  bin: "electron-forge",
  args: ["make"].concat(forwardedArgs()),
});
