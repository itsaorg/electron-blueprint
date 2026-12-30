<!--
 Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 SPDX-License-Identifier: Apache-2.0
-->

# 🖥️ Electron Blueprint (`@itsaorg/electron-blueprint`)

[![CI](https://github.com/itsaorg/electron-blueprint/actions/workflows/ci.yml/badge.svg)](https://github.com/itsaorg/electron-blueprint/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@itsaorg/electron-blueprint.svg)](https://www.npmjs.com/package/@itsaorg/electron-blueprint)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-26-brightgreen.svg)](https://nodejs.org/)

Start an Electron desktop app with one command. It is built on [Electron Forge](https://www.electronforge.io/), the official Electron toolchain, with its Vite and TypeScript setup, and adds React, a locked-down window, a typed bridge between the window and the main process, installers for Windows, macOS and Linux, and the full [`@itsaorg/ts-blueprint`](https://github.com/itsaorg/ts-blueprint) toolchain: strict TypeScript, ESLint, Prettier, Vitest, Husky, Changesets, Git Flow with [`vk`](https://github.com/itsaorg/vishwakarma) and CI.

## 📑 Table of Contents

- [📋 Requirements](#-requirements)
- [🚀 Quick Start](#-quick-start)
- [🧰 Init CLI Options](#-init-cli-options)
- [🧱 What Your App Has](#-what-your-app-has)
- [🌉 Calling the Main Process](#-calling-the-main-process)
- [🔒 Security Defaults](#-security-defaults)
- [⌨️ Everyday Commands](#️-everyday-commands)
- [💿 Installers and Releases](#-installers-and-releases)
- [✍️ Signing](#️-signing)
- [🙋 Help](#-help)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 📋 Requirements

- Node.js 26 (`.nvmrc` pins the major) and Git
- On Linux, `dpkg`, `fakeroot` and `rpm` to make the installers

`vk` comes with the project, so there is nothing else to install.

## 🚀 Quick Start

```bash
npx @itsaorg/electron-blueprint init my-app
cd my-app
npm run dev
```

The CLI asks for the package name, description, author and GitHub repository (press Enter for each default). It copies this blueprint at the tag that matches the CLI's version, gives the new project its identity, starts a git repository with `main` and `develop`, and runs `npm run setup`. `npm run dev` then opens the app: changes to the window show at once, and changes to the main process restart the app.

Without questions, for a script or an agent:

```bash
npx @itsaorg/electron-blueprint init my-app --yes --name @acme/my-app --repo acme/my-app
```

To see what it would do first, add `--dry-run`.

## 🧰 Init CLI Options

| Option                          | What it does                                        |
| :------------------------------ | :-------------------------------------------------- |
| `-y`, `--yes`                   | Takes every default and asks nothing.               |
| `--name`, `--description`       | Sets the package name and description.              |
| `--author`, `--repo <o/r>`      | Sets the author and the GitHub repository.          |
| `--dry-run`                     | Shows what it would do and writes nothing.          |
| `--force`                       | Replaces files that differ from the blueprint.      |
| `--no-git`, `--no-install`      | Skips the git repository or `npm run setup`.        |
| `--ref <tag>`, `--source <dir>` | Uses another tag, or a local copy of the blueprint. |
| `-h`, `--help`                  | Lists every option.                                 |

Running it again in the same folder is safe: files that already match are skipped, and files you changed are kept unless you pass `--force`.

## 🧱 What Your App Has

| Path                        | What it does                                                       |
| :-------------------------- | :----------------------------------------------------------------- |
| `src/renderer/app.tsx`      | The first screen. Start here.                                      |
| `src/main/main.ts`          | The app's entry: opens the window.                                 |
| `src/main/ipc.ts`           | Answers the calls that the window makes.                           |
| `src/main/security.ts`      | Keeps every window on the app's own page.                          |
| `src/preload/preload.ts`    | Gives the window `window.app` and nothing else.                    |
| `src/shared/app-bridge.ts`  | The typed list of those calls.                                     |
| `forge.config.mts`          | Packaging, installers and the switches inside the Electron binary. |
| `configs/vite.*.config.mts` | The three builds, and the content security policy.                 |
| `tests/e2e/app.test.ts`     | Starts the built app and checks it.                                |

Files and installers take their name from `name` in `package.json`, without the npm scope. Add `"productName": "My App"` there to show people another name.

Vite bundles everything the app uses, so keep npm packages in `devDependencies`. A package with a native module is the exception: follow Forge's guide for [native modules](https://www.electronforge.io/config/plugins/vite#native-node-modules).

## 🌉 Calling the Main Process

The window is a plain web page. When it needs the computer, it calls `window.app`, and the main process decides. To add a call:

1. Add it to `src/shared/app-bridge.ts`.
2. Give it a channel in `src/shared/ipc-channels.ts`.
3. Forward it in `src/preload/preload.ts`.
4. Answer it in `src/main/ipc.ts`, and check its arguments there.

TypeScript reports a missing step 3. The handlers already refuse a call that does not come from the app's own page.

## 🔒 Security Defaults

- The window runs in Chromium's sandbox with context isolation and without Node.js.
- It cannot leave the app's page or open other windows. `https:` links open in the user's browser, and other links are dropped.
- It gets no permission for the camera, the microphone, notifications and so on. Allow the ones you need in `src/main/security.ts`.
- The built page loads only its own files. To call an API, add its origin to `connect-src` in `configs/vite.renderer.config.mts`.
- The Electron binary cannot be started as plain Node.js or with a debugger, and it loads the app only from its own archive.

## ⌨️ Everyday Commands

| Command                            | What it does                                                          |
| :--------------------------------- | :-------------------------------------------------------------------- |
| `npm run dev`                      | Opens the app with hot reload.                                        |
| `npm run build`                    | Packages the app for this system into `out/`.                         |
| `npm run make`                     | Writes this system's installers into `out/make/`.                     |
| `npm run check`                    | The gate CI runs: typecheck, format, lint, layout, tests and package. |
| `npm run vitest:run`               | Runs the unit tests.                                                  |
| `npm run electron:smoke`           | Builds the app, starts it and checks it.                              |
| `npm run docker:ci:linux`          | Runs every CI step on Linux in Docker, against the committed code.    |
| `vk npm:deps:add --dev <pkg>`      | Adds a package.                                                       |
| `vk gf:feature:start 12-add-login` | Starts a feature branch for issue 12.                                 |
| `vk changeset:add`                 | Records a change for the next version.                                |
| `vk gf:feature:publish`            | Pushes the branch and opens the pull request.                         |
| `vk doctor`                        | Checks the machine, with a fix for each problem.                      |

For a plain `vk`, install it once with `npm install --global @itsaorg/vishwakarma`: it hands over to the version your app pins. Without that, run `npm run vk -- <command>`. `.github/CONTRIBUTING.md` lists every command and the branch and release flow.

## 💿 Installers and Releases

| System  | `npm run make` writes                |
| :------ | :----------------------------------- |
| Windows | A `Setup.exe` that installs per user |
| macOS   | A `.zip` with the app                |
| Linux   | A `.deb` and a `.rpm`                |

Each system makes only its own installers. A `v*` tag on `main` runs `.github/workflows/release.yml`, which makes them on all three and adds them to the GitHub Release:

```bash
vk gf:release:start 1.0.0
vk changeset:version
vk git:commit --all --message "chore(release): version 1.0.0"
vk gf:release:publish
```

After the merge into `main`:

```bash
vk gf:release:finish
vk git:switch main
vk git:pull
vk git:tag:version --push
vk gf:release:backmerge
```

The macOS checks run only for a `release/*` pull request into `main`, or by hand from the Actions tab, because GitHub is often short of Macs.

## ✍️ Signing

The installers are not signed, so Windows and macOS warn people who download them. Before you publish an app, get a certificate and follow Forge's guides for [Windows](https://www.electronforge.io/guides/code-signing/code-signing-windows) and [macOS](https://www.electronforge.io/guides/code-signing/code-signing-macos). Keep certificates and passwords in GitHub secrets, never in the repository.

## 🙋 Help

- [How-to guides](.github/HOW-TO.md)
- [Support](.github/SUPPORT.md)
- [Security policy](.github/SECURITY.md)

## 🤝 Contributing

See [CONTRIBUTING](.github/CONTRIBUTING.md).

## 📄 License

[Apache-2.0](LICENSE). Please follow the [Code of Conduct](.github/CODE_OF_CONDUCT.md).
