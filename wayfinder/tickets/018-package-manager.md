---
id: 018
title: Package manager and toolchain default
labels: [wayfinder:grilling]
status: closed
assignee: juanes
blocked_by: []
---

## Question

Which package manager is the default, and how is it enforced against agents that reach
for `npm` by habit?

Candidates: npm, pnpm, bun, yarn.

Open sub-questions: whether the choice is enforced by the `packageManager` field plus
corepack, by a Filter that fails on the presence of a foreign lockfile, or both; and
whether the runtime/test-runner question (bun conflates them) is part of this decision
or a separate one.

## Resolution

**pnpm.**

Chosen for a property specific to this effort rather than general preference: pnpm's
`node_modules` is **strict**, so a package not declared in `package.json` is not importable.
Under npm's flat layout a transitive dependency is silently importable, and code that
compiles locally fails elsewhere. That strictness is a **deterministic filter obtained for
free at install time**, which is the class of enforcement this Blueprint is built to
accumulate. Speed and disk efficiency are secondary benefits that matter when spinning up
many small projects.

Rejected: **bun** — genuinely fastest, but it bundles package manager, runtime, and test
runner into one adoption, and has ecosystem edge cases agents handle inconsistently.
Revisit as a deliberate, separate decision if speed ever becomes the binding constraint.
Rejected: **npm** — its only virtue is agent familiarity, which enforcement solves directly.
Rejected: **yarn** — no advantage over pnpm here.

Enforcement (two mechanisms, both cheap):

1. `"packageManager": "pnpm@x.y.z"` in `package.json`, via corepack.
2. A Filter that fails on the presence of `package-lock.json`, `yarn.lock`, or `bun.lockb`.
   A one-line grep — a model case of pushing a rule all the way down to the mechanical tier.
