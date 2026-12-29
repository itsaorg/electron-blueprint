/** ==============================================================
 * ⚛️ App
 * ---------------------------------------------------------------
 * The first screen. Start here.
 *
 * HOW TO RUN:
 *   npm run dev
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { useEffect, useState } from "react";
import type { AppInfo } from "../shared/app-info.js";

const DOCS = "https://www.electronjs.org/docs/latest/";

/**
 * The first screen: the app's name, its versions and a link.
 *
 * @returns The screen.
 */
export function App() {
  const [info, setInfo] = useState<AppInfo | null>(null);

  useEffect(() => {
    void window.app.getInfo().then(setInfo);
  }, []);

  return (
    <main>
      <h1>{document.title}</h1>
      <p>
        Edit <code>src/renderer/app.tsx</code> and save to see it change.
      </p>
      {info && (
        <dl>
          <dt>App</dt>
          <dd>{info.version}</dd>
          <dt>Electron</dt>
          <dd>{info.electron}</dd>
          <dt>Chromium</dt>
          <dd>{info.chrome}</dd>
          <dt>Node.js</dt>
          <dd>{info.node}</dd>
          <dt>Platform</dt>
          <dd>{info.platform}</dd>
        </dl>
      )}
      <button type="button" onClick={() => void window.app.openExternal(DOCS)}>
        Open the Electron docs
      </button>
    </main>
  );
}
