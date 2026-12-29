/** ==============================================================
 * 🔒 Window security
 * ---------------------------------------------------------------
 * Applies to every window and page the app ever opens: it stays on its
 * own page, opens no extra windows and gets no device permissions.
 *
 * HOW TO RUN:
 *   import { hardenSession, hardenContents } from "./security.js";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { shell, type Session, type WebContents } from "electron";
import { isAppUrl, isSafeExternalUrl } from "./urls.js";

/**
 * Refuses every permission a page can ask for, such as the camera or
 * notifications. To allow one, return `true` for that permission only.
 *
 * @param session - The session the windows use.
 */
export function hardenSession(session: Session): void {
  session.setPermissionRequestHandler((_contents, _permission, callback) => {
    callback(false);
  });
  session.setPermissionCheckHandler(() => false);
}

/**
 * Keeps a page inside the app. A link to another site opens in the user's
 * browser when it is `https:`, and is dropped when it is not.
 *
 * @param contents - The page to guard.
 * @param entry - The page the app loads.
 */
export function hardenContents(contents: WebContents, entry: string): void {
  contents.on("will-navigate", (event) => {
    if (!isAppUrl(event.url, entry)) {
      event.preventDefault();
    }
  });
  contents.on("will-attach-webview", (event) => {
    event.preventDefault();
  });
  contents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });
}
