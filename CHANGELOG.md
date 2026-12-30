# @itsaorg/electron-blueprint

## 0.2.0

### ✨ Minor Changes

- d3e7edc: ✨ Use vk instead of the devenv scripts

  - [✨ Added](#-added)
  - [🔧 Changed](#-changed)
  - [🐛 Fixed](#-fixed)
  - [🗑️ Removed](#️-removed)
  - [📌 Good to know](#-good-to-know)

  #### ✨ Added
  - 🧰 `@itsaorg/vishwakarma` (`vk`) is a dev dependency, and `.vishwakarma/vk.json` holds the tasks and hooks of the repo
  - 🏗️ An app made with `init` starts on `vk`, with its own name in `vk.json`
  - 🛡️ The Git hooks refuse a direct commit or push to `main` and `develop`
  - 📝 The GitHub Release page shows the changelog text of its version

  #### 🔧 Changed
  - 🌿 Git, Git Flow, GitHub, npm and changeset commands run as `vk <command>`, or `npm run vk -- <command>`
  - 📁 `.devenv/` is gone. The few scripts that `vk` does not have, such as `electron:smoke`, are in `scripts/`
  - 🍎 The macOS checks run only for a `release/*` pull request into `main`, or by hand
  - 🐶 An install no longer signs in to GitHub or npm, and no longer syncs labels
  - 🏷️ `vk gh:label:sync` keeps labels that are not in `labels.json`; the old script deleted them

  #### 🐛 Fixed
  - 📂 `init` without a folder now suggests `my-electron-project` instead of `my-ts-lib`
  - 🧹 The smoke test removes the app data that it creates

  #### 🗑️ Removed
  - 🗑️ The `git:*`, `gf:*`, `gh:*`, `npm:*` and `changeset:*` scripts in `package.json`
  - 🌊 Git Flow AVH is not needed any more

  #### 📌 Good to know
  - 📌 Apps made with an older version keep their scripts and go on working

### 🩹 Patch Changes

- 7b28e25: ⬆️ Update Electron to 45.8.3

  #### 🔧 Changed
  - ⬆️ `electron` goes from 45.8.2 to 45.8.3, so new apps start on the current patch version

## 0.1.1

### 🩹 Patch Changes

- 00149e1: 🐛 `npm clean-install` no longer fails when a new `minimatch` is released

  The `minimatch` override now applies only to `typedoc`, which needs the patched version. Before, it applied to every package, and npm rejected the lockfile as soon as a newer `minimatch` 11 was out. That also stopped 0.1.0 from reaching npm, so 0.1.1 is the first version on npm.

## 0.1.0

### ✨ Minor Changes

- 06b3936: 🖥️ First release of the Electron blueprint

  - [What is in it](#what-is-in-it)
  - [How it fits together](#how-it-fits-together)
  - [What to know](#what-to-know)

  #### What is in it
  - `npx @itsaorg/electron-blueprint init my-app` creates an Electron app on Electron Forge, Vite, React and strict TypeScript.
  - The window is sandboxed, stays on its own page and reaches the main process only through a typed bridge.
  - `npm run make` writes the installers for Windows, macOS or Linux, and a `v*` tag adds all of them to the GitHub Release.

  #### How it fits together

  ```mermaid
  flowchart LR
      I["init my-app"] --> A["Your app"]
      A --> D["npm run dev"]
      A --> C["npm run check"]
      A --> M["npm run make"]
      M --> R["GitHub Release"]
  ```

  #### What to know
  - It needs Node.js 26.
  - The installers are not signed. The README says how to add signing.
