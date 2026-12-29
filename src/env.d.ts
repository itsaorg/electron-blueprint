/** ==============================================================
 * 🧩 Ambient types
 * ---------------------------------------------------------------
 * The constants that Electron Forge fills in, and `window.app`.
 *
 * HOW TO RUN:
 *   npm run tsc:typecheck
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
/// <reference types="vite/client" />

interface Window {
  /** The API from `src/preload/preload.ts`. */
  readonly app: import("./shared/app-bridge.js").AppBridge;
}
