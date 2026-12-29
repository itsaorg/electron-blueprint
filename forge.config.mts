/** ==============================================================
 * 🔨 Electron Forge config
 * ---------------------------------------------------------------
 * How the app is built, packaged and turned into installers.
 *
 * HOW TO RUN:
 *   npm run dev
 *   npm run build
 *   npm run make
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { fileURLToPath } from "node:url";
import { MakerDeb } from "@electron-forge/maker-deb";
import { MakerRpm } from "@electron-forge/maker-rpm";
import { MakerSquirrel } from "@electron-forge/maker-squirrel";
import { MakerZIP } from "@electron-forge/maker-zip";
import { FusesPlugin } from "@electron-forge/plugin-fuses";
import { VitePlugin } from "@electron-forge/plugin-vite";
import type { ForgeConfig } from "@electron-forge/shared-types";
import { FuseV1Options, FuseVersion } from "@electron/fuses";
import { readAppNames } from "./configs/app-name.mts";

const { title, id } = readAppNames();

const config: ForgeConfig = {
  packagerConfig: { asar: true, name: title, executableName: id },
  makers: [
    new MakerSquirrel({ name: id }),
    new MakerZIP({}, ["darwin"]),
    new MakerDeb({ options: { name: id, bin: id } }),
    new MakerRpm({
      options: {
        name: id,
        bin: id,
        // Works with rpm 4.20 and later, which the maker's own template does not.
        // Forge passes the option on, but its types do not list it, hence the spread.
        ...{ specTemplate: fileURLToPath(new URL("configs/rpm-spec.ejs", import.meta.url)) },
      },
    }),
  ],
  plugins: [
    new VitePlugin({
      build: [
        { entry: "src/main/main.ts", config: "configs/vite.main.config.mts", target: "main" },
        {
          entry: "src/preload/preload.ts",
          config: "configs/vite.preload.config.mts",
          target: "preload",
        },
      ],
      renderer: [{ name: "main_window", config: "configs/vite.renderer.config.mts" }],
    }),
    // Switches inside the Electron binary. They are set before the app is signed.
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
