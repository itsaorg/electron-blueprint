#!/usr/bin/env node
/** ==============================================================
 * 💨 Smoke test the built app
 * ---------------------------------------------------------------
 * Builds the app, starts it in Electron and runs `tests/e2e/`. Linux
 * without a screen needs `xvfb-run -a` in front. `--no-build` tests the
 * build that is already there.
 *
 * HOW TO RUN:
 *   npm run electron:smoke
 *   npm run electron:smoke -- --no-build
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `electron:smoke`.
 *
 * @module electron-smoke
 */

import { forwardedArgs, runTool } from "../lib/tool-lib.mjs";

const args = forwardedArgs();
const built = args.includes("--no-build")
  ? 0
  : runTool({ label: "forge:package", bin: "electron-forge", args: ["package"] });
process.exitCode =
  built === 0
    ? runTool({
        label: "electron:smoke",
        bin: "vitest",
        args: ["run", "--config", "configs/vitest.e2e.config.ts"],
      })
    : built;
