# @itsaorg/electron-blueprint

## 0.1.0

### Minor Changes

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
