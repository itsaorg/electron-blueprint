/** ==============================================================
 * 📨 IPC handlers
 * ---------------------------------------------------------------
 * Answers the calls of `window.app`. Each handler first checks that the
 * call comes from the app's own page, then checks its arguments.
 *
 * HOW TO RUN:
 *   import { registerIpc } from "./ipc.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { app, ipcMain, shell, type IpcMainInvokeEvent } from "electron";
import type { AppInfo } from "../shared/app-info.js";
import { IPC } from "../shared/ipc-channels.js";
import { isAppUrl, isSafeExternalUrl } from "./urls.js";

/**
 * Registers every handler. Call it once, before the first window opens.
 *
 * @param entry - The page the app loads. Calls from any other page fail.
 */
export function registerIpc(entry: string): void {
  const handle = (channel: string, answer: (...args: unknown[]) => unknown): void => {
    ipcMain.handle(channel, (event: IpcMainInvokeEvent, ...args: unknown[]) => {
      if (!isAppUrl(event.senderFrame?.url ?? "", entry)) {
        throw new Error(`${channel}: refused, the call is not from the app.`);
      }
      return answer(...args);
    });
  };

  handle(IPC.getInfo, (): AppInfo => ({
    version: app.getVersion(),
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
    platform: process.platform,
  }));

  handle(IPC.openExternal, async (url): Promise<boolean> => {
    if (typeof url !== "string" || !isSafeExternalUrl(url)) {
      return false;
    }
    await shell.openExternal(url);
    return true;
  });
}
