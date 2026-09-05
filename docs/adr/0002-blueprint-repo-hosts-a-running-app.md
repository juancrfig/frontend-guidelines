---
status: accepted
---

# The Blueprint repo hosts a running app

This repo's front door is markdown, read cheaply by an agent before it builds an interface. It
now also contains `catalog/` — a Vite app with `node_modules`, a build step, and a lockfile. A
future reader will assume that was drift. It was not.

The Registry is consulted while designing: "I need a loading component, what have I got?" That
question cannot be answered by prose for anything whose value is visual or animated. A loader
described in markdown is unjudgeable; seventeen of them side by side, animating, at a size and
speed you can drag, is the entire point. The viewer is not documentation *about* the Registry —
it is the only interface through which the Registry does its job.

It renders the same `.tsx` files that get copied into projects. Publishing the viewer separately
would let the thing you browse drift from the thing you ship, invisibly, and a catalog that
shows a component nobody uses is worse than no catalog.

## Consequences

- **`catalog/` is tooling, not blueprint.** An agent building an interface reads `rules/` and
  `registry/` and stops. The root README says so, the same quarantine `wayfinder/` gets.
- **Dependencies live at the repo root**, because `registry/` components have real runtime
  dependencies and those belong to the Registry rather than to one viewer of it. The viewer's
  own tools are `devDependencies`. A second consumer of `registry/` would need no restructuring.
- **The repo is no longer clone-and-read.** Seeing the catalog requires `pnpm install`. Reading
  the Blueprint still does not — every Rule and Entry remains plain markdown, and that is the
  property worth protecting if the app ever grows enough to threaten it.
- **A stale catalog is now possible.** It renders from source, so it cannot misreport a
  component's behaviour, but it can fall behind upstream. `upstream_ref` on each Entry records
  what was actually fetched so a re-vendor is a diff rather than a guess.
- **Reversal is cheap.** `registry/` is plain files with no dependency on the viewer. Deleting
  `catalog/` loses the browsing surface and nothing else.
