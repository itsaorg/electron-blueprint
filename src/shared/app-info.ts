/** ==============================================================
 * ℹ️ App info
 * ---------------------------------------------------------------
 * What the window may know about the app and its runtime.
 *
 * HOW TO RUN:
 *   import type { AppInfo } from "../shared/app-info.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** Facts the main process shares with the window. */
export interface AppInfo {
  /** The app's version from `package.json`. */
  readonly version: string;
  /** Electron, for example `45.8.2`. */
  readonly electron: string;
  /** Chromium. */
  readonly chrome: string;
  /** The Node.js inside Electron. */
  readonly node: string;
  /** `win32`, `darwin` or `linux`. */
  readonly platform: string;
}
