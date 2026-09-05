# Map: Frontend Taste Blueprint

`wayfinder:map`

## Destination

A repo an agent reads before building a web interface, so that what it produces
matches Juanes' taste by default: atomic **Rules** it can select from, a curated
**Registry** of components, and harness-agnostic **Filter** specs that mechanically
reject violations. Done when nothing is left to decide before an agent can be
pointed at this repo and told "build me X".

Planning effort. Producing actual project code is handoff, not part of this map.

## Notes

**Domain**: frontend / agent-built web apps. Glossary lives in `CONTEXT.md` — read it first.

**Skills every session should consult**: `grilling` and `domain-modeling` by default.
`prototype` for format/shape tickets, `research` for AFK fact-finding.

**Standing preferences for this effort**

- **Pareto, no overengineering.** Every mechanism must earn its place against a real,
  observed failure. Prefer the cheap version that works now.
- **Rules are human-gated.** Agents propose into `rules/proposed/`; only Juanes promotes.
  Adding a new `scope` value is gated the same way — an ungated vocabulary fragments.
- **Enforcement tier is derived, never declared.** A Filter declares which Rules it covers.
- **Rules are framework-agnostic.** Only the Registry may name a framework.
- **Filters are described here, implemented per-harness.** Specify what is checked,
  what input it needs, and what a violation looks like. No implementations in this repo.
- **Taste is discovered, not declared.** It accretes from real builds. Do not attempt
  to write a complete rule set up front — that is how the previous attempt died.
- **Default stack**: Vite + React + TypeScript + Tailwind 4 + Base UI, managed with **pnpm**.
  Escalate to Next.js only when the project needs public indexable pages, or
  server-side secrets/database access without a separate backend.
- **Versions are pinned in the Blueprint** and applied at project creation. "Latest stable"
  means latest stable *at project start*, not a continuous property of every project.

## Decisions so far

- [Destination shape: blueprint plus filters, not an authored library](tickets/001-destination-shape.md): Curate and vendor components from upstream; never author a component library.
- [Taste source: accretion through atomic Rules](tickets/002-taste-source.md): One rule per file, written as friction is encountered, never declared up front.
- [Rule anatomy](tickets/003-rule-anatomy.md): Frontmatter `id`/`scope`/`enforcement`/`statement`; body carries rationale and a mandatory good/bad example pair.
- [Rule birth and the human gate](tickets/004-rule-birth.md): Agents draft into `rules/proposed/` in the moment; `git mv` is the approval gesture.
- [Rule selection: a generated index](tickets/005-rule-selection.md): One generated `rules/INDEX.md` read per task; agent opens only the few full files it needs.
- [Registry model: copy-in](tickets/006-registry-model.md): Upstream source is vendored into the consuming project and owned locally. *Amended 2026-09-05 — the two-use rule is retired; admission is by curation.*
- [First three Filters](tickets/007-first-filters.md): Token allowlist, a11y assertions, forbidden patterns. Registry-first and visual regression deferred.
- [Default stack and its escalation rule](tickets/008-default-stack.md): Vite + React + TS + Tailwind 4 + Base UI; escalate to Next.js on public indexing or server-side secrets.
- [Does shadcn's registry format fit our Registry?](tickets/016-registry-entry-format.md): Base UI is officially supported and private multi-source registries work; the schema has no room for rationale, which is the part that matters to us.
- [Package manager and toolchain default](tickets/018-package-manager.md): pnpm, because its strict `node_modules` is a free deterministic filter at install time.
- [Latest-stable version policy](tickets/019-version-policy.md): pinned set in the Blueprint applied at project creation, plus vendored version-specific docs, because the real enemy is stale training data rather than drift.
- [Rule file format spec and template](tickets/009-rule-file-format.md): `rules/README.md`; filename is the identity, frontmatter is `statement` + `scope`, `## Why` is mandatory, and `scope` names the situation the agent is in rather than the rule's topic.
- [Registry Entry record format](tickets/020-registry-record-format.md): `registry/README.md`; directory is the identity, `job` is the index key, `license` must be verified from upstream source, and Entries reference Rules rather than restating them.
- [A browsable catalog for the Registry](tickets/021-catalog-viewer.md): a local Vite app at `catalog/`, in this repo so the thing you browse cannot drift from the thing you copy. Registration is a glob, not a list.

## Not yet specified

- **The token scale itself** (color, spacing, type, radii, motion). Deliberately empty:
  it accretes from real builds. The token-allowlist Filter takes the set as config, so
  it can be specified before the set exists.
- **Seeding the first Rules.** Which real build goes first, and how many rules a single
  build is expected to yield. Sharpens once one project has actually been built.
- **Project bootstrap.** Whether the Blueprint ships a scaffold command, a template repo,
  or prose instructions. Depends on how Registry Entries turn out to be consumed.
- **Per-genre Rule scoping.** Only becomes real when a second genre (content/marketing)
  appears. Today everything is "web app".
- **Registry population.** One Entry exists (`loader`, from beUI). Which components are worth
  curating next is a matter of what Juanes reaches for; there is no longer a mechanical gate
  deciding it.
- **Upstream vetting.** Partially settled: **licence is now mandatory and must be verified from
  upstream source**, with the notice retained in the Entry (ticket 020). Still unspecified is
  the judgement half — quality, maintenance, and whether an upstream's taste is close enough to
  ours to be worth vendoring. Sharpens when a second upstream appears; today everything comes
  from beUI.
- **When two Entries compete for one `job`.** The format allows it and the catalog groups by it,
  but nothing yet says how the choice is recorded or whether one is the default. Deliberately
  unanswered until it happens — see ticket 021 on the rejected `candidate`/`adopted` vocabulary.

## Out of scope

- **Astro and the content/marketing genre.** Ruled out as a default stack; a content-first
  genre has contradictory taste rules and belongs to its own map, not this one.
- **Security and sandboxing.** Explicitly deferred by Juanes for this effort.
- **Publishing the Registry as an installable package.** Versioning and release overhead
  for a single consumer; the copy-in model supersedes it.
- **Backend, auth, and data-layer choices.** Per-project decisions; the Blueprint governs
  interfaces only.
