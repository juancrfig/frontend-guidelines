# Registry

A **Registry Entry** records which Upstream component was chosen for a given job, and how it is
styled. One directory per Entry. The directory name is the identity: `kebab-case-slug/`. No
numeric prefix and no `id` field, for the same reasons Rules have neither — numbers carry no
meaning, collide when two sessions add entries at once, and create a second identity that drifts.

Components are **curated, not authored** (wayfinder ticket 001). Upstream source is vendored
**verbatim** — not reformatted, not re-indented, not tidied. An Entry's value is the rationale
wrapped around unmodified code, and a file you have edited is a file you now maintain.

## Layout

```
registry/
  lib/                  shared helpers vendored from upstream (cn, easing curves)
  <slug>/
    entry.md            the record — frontmatter plus prose
    <component>.tsx     vendored verbatim, unmodified
    demo.tsx            how the catalog previews it — never copied into a project
    NOTICE.md           upstream URL, author, licence text, fetch date
```

`demo.tsx` is the single filename that is catalog-only. Everything else in the directory is
copy-in payload, and the `files` frontmatter field states that payload explicitly rather than
leaving it to be inferred.

## Format

```markdown
---
job: loading indicator
tags: [feedback, async]
upstream: beui
upstream_url: https://beui.dev/components/motion/loader
upstream_ref: r/loader.json, fetched 2026-09-05
license: MIT
dependencies: [clsx, motion, tailwind-merge]
files: [loader/loader.tsx, lib/ease.ts, lib/utils.ts]
variants: [spinner, dots, bars]
---

## Why this one

## Variants

## Styling notes

## Rules it follows
```

### `job`

**The phrase that completes "I need a ___".** This is the index key: the catalog groups by it,
and it is how an Entry gets found at the moment of need. It names the problem, never the
implementation — `loading indicator`, not `animated SVG spinner`.

Two Entries may share a `job`. That is the point: choosing between them is the decision the
catalog exists to support.

### `upstream`, `upstream_url`, `upstream_ref`, `license`

Where the code came from and under what terms. `upstream_ref` records the exact artefact and
date fetched, so a later re-vendor can be diffed against what was actually taken rather than
against whatever upstream looks like now.

**`license` is mandatory and must be verified from the upstream source**, not from a marketing
page. Vendoring copies someone's work into this repo; MIT and its relatives require the notice
to travel with it, which is what `NOTICE.md` is for.

### `dependencies` and `files`

Borrowed from shadcn's `registry-item.json` for one reason: agents already recognise these
names and guess right more often. Recognition, not interop — this is not a shadcn registry and
does not aim to become one (wayfinder ticket 020).

`files` paths are relative to `registry/`, so an Entry can reference shared `lib/` helpers
without inventing a second path convention.

### `variants`

Present only when one component covers several looks behind a prop. It is documentation for a
reader skimming the record; the catalog reads the component's own types, never this list.

## `## Why this one` is not optional

Same reason a Rule's `## Why` is not. It is the field the shadcn schema has no room for and the
reason this Registry exists as prose rather than JSON. Without it an Entry decays into a
bookmark: nobody remembers what it was preferred over, so it can neither be defended nor
replaced.

Record what it was chosen *against*. "Picked over X because Y" ages far better than praise.

## Entries reference Rules; they never restate them

An Entry records *which* component and its code. A Rule records how *anything* should look or
behave. Both encode taste, so without this line they drift and age at different rates.

The only styling belonging in an Entry is what is specific to that component and genuinely
inexpressible as a general Rule. A build-up of such notes is a signal that a Rule is waiting to
be written — draft it into `rules/proposed/`.

## No `INDEX.md`

Unlike `rules/`, there is nothing to generate. The catalog globs this directory, so the listing
cannot desynchronise from what is here. Adding an Entry is dropping a directory in.

## Adding an Entry

1. Verify the licence from upstream source. Stop if it cannot be confirmed.
2. Fetch the source and write it out **unmodified**.
3. Write `entry.md` and `NOTICE.md`.
4. Write `demo.tsx`. Prefer a form that fails typecheck when upstream adds a variant — an
   exhaustive `Record<Variant, string>` rather than a hand-listed array.
5. `pnpm --dir catalog dev` and look at it.
