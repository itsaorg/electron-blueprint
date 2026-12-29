/** ==============================================================
 * 🌉 App bridge
 * ---------------------------------------------------------------
 * The whole API the window can call, as `window.app`. To add a call:
 * add it here, give it a channel in `ipc-channels.ts`, forward it in
 * `src/preload/preload.ts` and answer it in `src/main/ipc.ts`.
 *
 * HOW TO RUN:
 *   import type { AppBridge } from "../shared/app-bridge.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { AppInfo } from "./app-info.js";

/** The typed API that the preload script exposes on `window.app`. */
export interface AppBridge {
  /** Reads the app and runtime versions. */
  readonly getInfo: () => Promise<AppInfo>;
  /**
   * Opens an `https:` link in the user's browser.
   * Resolves to `false` when the main process refuses the link.
   */
  readonly openExternal: (url: string) => Promise<boolean>;
}
