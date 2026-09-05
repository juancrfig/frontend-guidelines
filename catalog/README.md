# Catalog

The local viewer for `registry/`. **Tooling, not blueprint** — an agent building an interface
reads `registry/` and `rules/`, never this directory.

```sh
pnpm install     # once, from the repo root
pnpm dev         # http://localhost:5173
```

Run from the repo root, not from here: `package.json` and `node_modules` live at the root
because `registry/` components have real runtime dependencies (`react`, `motion`, `clsx`,
`tailwind-merge`) and they are the *Registry's* dependencies, not the viewer's. The viewer's own
tools — Vite, Tailwind, `js-yaml`, `marked` — are `devDependencies`.

## What it does

Globs `registry/*/entry.md` for records and `registry/*/demo.tsx` for previews, groups entries
by their `job`, and live-renders each demo. There is no registration list: adding an Entry is
dropping a directory into `registry/`.

## Two behaviours worth knowing

- **Editing an existing entry hot-reloads.** Component source, `demo.tsx`, and `entry.md` all
  update live, even though `registry/` sits outside this app's root.
- **Adding a *new* entry directory needs a `pnpm dev` restart.** The new directory is not yet in
  the module graph, so the glob does not re-run on its own. A fresh `pnpm build` always picks it
  up.

## Three pieces of config that are load-bearing

- **`@` aliases to `registry/`** (`vite.config.ts` + `tsconfig.json`). Vendored components import
  `@/lib/utils` and `@/lib/ease` — the shadcn convention. The alias is what lets those files stay
  byte-identical to upstream instead of having their imports rewritten.
- **`@source "../../registry"`** (`src/index.css`). Tailwind 4 auto-detects content from the Vite
  root, which is this directory. Without the directive no class used by a vendored component or
  its demo is generated — including `sr-only`, which leaves every loader's screen-reader label
  rendered visibly on the page.
- **`server.fs.allow`** covers the repo root, so Vite may read `registry/` at all.

## Deliberately absent

No router, no test suite, no component of its own worth extracting. It is a window onto
`registry/`, and it should stay small enough that nobody is tempted to make it a product.
