---
"@itsaorg/electron-blueprint": patch
---

🐛 `npm clean-install` no longer fails when a new `minimatch` is released

The `minimatch` override now applies only to `typedoc`, which needs the patched version. Before, it applied to every package, and npm rejected the lockfile as soon as a newer `minimatch` 11 was out. That also stopped 0.1.0 from reaching npm, so 0.1.1 is the first version on npm.
