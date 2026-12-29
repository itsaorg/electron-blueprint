/** ==============================================================
 * ⚡ Vite: window
 * ---------------------------------------------------------------
 * React for the page in `index.html`, its title, and the content security
 * policy of the built app.
 *
 * HOW TO RUN:
 *   npm run dev
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { readAppNames } from "./app-name.mts";

/**
 * What the built page may load: its own files only. To call an API, add its
 * origin to `connect-src`.
 */
const POLICY = [
  "default-src 'self'",
  "connect-src 'self'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/** Puts the app's name into the page title. */
const title: Plugin = {
  name: "app-title",
  transformIndexHtml: (html) => html.replace("%APP_NAME%", readAppNames().title),
};

/** Adds the policy to the built page. The dev server needs inline scripts, so it has none. */
const policy: Plugin = {
  name: "content-security-policy",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: POLICY },
      injectTo: "head-prepend",
    },
  ],
};

export default defineConfig({ plugins: [react(), title, policy] });
