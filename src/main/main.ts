/** ==============================================================
 * 🖥️ Main process
 * ---------------------------------------------------------------
 * The app's entry. Opens the window, and runs with full access to the
 * computer, so keep page content out of here.
 *
 * HOW TO RUN:
 *   npm run dev
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import path from "node:path";
import { pathToFileURL } from "node:url";
import { app, BrowserWindow, session } from "electron";
import startedByInstaller from "electron-squirrel-startup";
import { registerIpc } from "./ipc.js";
import { hardenContents, hardenSession } from "./security.js";

/** The dev server while `npm run dev` runs, otherwise the built page. */
const entry =
  (MAIN_WINDOW_VITE_DEV_SERVER_URL as string | undefined) ??
  pathToFileURL(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`)).href;

/** Opens the main window, and shows it once the page is drawn. */
function openWindow(): void {
  const window = new BrowserWindow({
    width: 960,
    height: 640,
    minWidth: 480,
    minHeight: 360,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      // Electron's defaults, written out so that nobody turns them off by accident.
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  window.once("ready-to-show", () => {
    window.show();
  });
  void window.loadURL(entry);
}

if (startedByInstaller) {
  // The Windows installer starts the app to add or remove shortcuts.
  app.quit();
} else {
  app.on("web-contents-created", (_event, contents) => {
    hardenContents(contents, entry);
  });
  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });
  void app.whenReady().then(() => {
    hardenSession(session.defaultSession);
    registerIpc(entry);
    openWindow();
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        openWindow();
      }
    });
  });
}
