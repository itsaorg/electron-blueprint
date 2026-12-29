/** ==============================================================
 * 📡 IPC channels
 * ---------------------------------------------------------------
 * The channel names that the preload script and the main process share.
 *
 * HOW TO RUN:
 *   import { IPC } from "../shared/ipc-channels.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** One channel per call on `AppBridge`. */
export const IPC = {
  getInfo: "app:get-info",
  openExternal: "app:open-external",
} as const;
