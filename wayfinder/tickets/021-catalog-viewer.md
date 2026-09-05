---
id: 021
title: A browsable catalog for the Registry
labels: [wayfinder:prototype]
status: closed
assignee: juanes
blocked_by: [020]
---

## Question

The Registry is consulted at the moment of designing — "I need a loading component, what have
I got?" Markdown records alone cannot answer that for anything whose value is visual or
animated: a loader is unjudgeable as prose. What surface makes the Registry browsable, and
does it belong in this repo?

## Resolution

**A local Vite app at `catalog/`, in this repo.** See [catalog/README.md](../../catalog/README.md).

**Why in this repo rather than a sibling.** The viewer renders the same `.tsx` files that get
copied into projects. Split across two repos, the thing you browse and the thing you copy drift,
and the drift is invisible — the catalog would keep showing a component nobody ships. One clone,
one source of truth.

The cost is real and accepted: a repo whose front door is markdown now carries `node_modules`
and a build. Quarantined the way `wayfinder/` already is — the root README states `catalog/` is
tooling and not read when building interfaces. See [ADR 0002](../../docs/adr/0002-blueprint-repo-hosts-a-running-app.md).

**Dependencies live at the repo root, not in `catalog/`.** `registry/` components have genuine
runtime dependencies, and they belong to the Registry rather than to one viewer of it. The
viewer's own tools are `devDependencies`. This also happens to be what makes module resolution
work for files outside the app root — but the ordering matters: it is correct first and
convenient second.

**No status or tier field on Entries.** Considered `candidate` vs `adopted` to preserve ticket
006's two-use rule. Rejected as vocabulary invented ahead of the need — with one Entry there is
nothing to disambiguate, and a field that nothing reads is a field that rots. Retiring the
two-use rule outright was the smaller change; see the amendment on ticket 006. When two Entries
genuinely compete for one `job`, revisit — that is the first moment the distinction earns
anything.

**Registration is a glob, never a list.** `registry/*/entry.md` and `registry/*/demo.tsx`.
Adding an Entry is dropping a directory in. This is the same reasoning as ticket 005's generated
`rules/INDEX.md` — a hand-maintained list desynchronises and then silently stops being
trustworthy — but one step better, because there is no artefact to generate at all.

**`demo.tsx` is the one filename never vendored.** Everything else in an Entry directory is
copy-in payload. Entries whose preview needs controls (a size or speed slider) own that in their
demo rather than the catalog guessing a generic control surface per component.

## Found by building it

- **Tailwind 4 detects content from the Vite root**, which does not cover `registry/`. Without
  `@source "../../registry"`, no class in a vendored component is generated — including
  `sr-only`, which rendered every loader's screen-reader label visibly on the page. Recorded
  because it fails silently and looks like a component bug rather than a config one.
- **Vendored code can be typechecked verbatim under `strict`.** An apparent `implicit any` in
  beUI's source was a cascade from unresolved `react` types, not upstream sloppiness. Worth
  knowing before anyone concludes vendored code needs a loosened tsconfig.
- **An exhaustive `Record<Variant, …>` in a demo is worth the keystrokes.** It caught a variant
  omitted from the first draft, and it means a variant added upstream on re-vendor fails the
  build until it is described.
