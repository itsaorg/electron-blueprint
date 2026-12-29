/** ==============================================================
 * 🌉 Preload script
 * ---------------------------------------------------------------
 * Gives the window `window.app` and nothing else of Electron or Node.
 *
 * HOW TO RUN:
 *   npm run dev
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { contextBridge, ipcRenderer } from "electron";
import type { AppBridge } from "../shared/app-bridge.js";
import type { AppInfo } from "../shared/app-info.js";
import { IPC } from "../shared/ipc-channels.js";

const bridge: AppBridge = {
  getInfo: () => ipcRenderer.invoke(IPC.getInfo) as Promise<AppInfo>,
  openExternal: (url) => ipcRenderer.invoke(IPC.openExternal, url) as Promise<boolean>,
};

contextBridge.exposeInMainWorld("app", bridge);
