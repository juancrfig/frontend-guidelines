---
id: 019
title: Latest-stable version policy and stale-idiom enforcement
labels: [wayfinder:grilling]
status: closed
assignee: juanes
blocked_by: []
---

## Question

Juanes wants the stack always on latest stable versions. How is that expressed, and
more importantly how is it *enforced* against the real failure mode?

The real failure mode is not dependency drift — it is that an agent's training data is
older than the stack, so it confidently writes the previous major version's idiom while
`package.json` correctly says the new one. Tailwind v3 config syntax under Tailwind v4 is
the canonical example.

Open sub-questions: where the pinned version set lives; whether "latest stable" is
resolved at project start (a lookup) or pinned in the Blueprint and periodically bumped;
whether version-specific upstream docs are vendored into the Blueprint so agents read
current idiom rather than recalling stale idiom (the deleted `libraries/base-ui.md` was an
attempt at this); and whether a stale-idiom Filter — matching known dead syntax for the
pinned major versions — is worth its maintenance cost.

## Resolution

**A pinned version set lives in the Blueprint and is applied to new projects at creation.**
Bumped deliberately, not continuously.

Reframing that drove this: the enemy is **not dependency drift**. It is that an agent's
training data is older than the stack, so it writes the previous major version's idiom while
`package.json` correctly states the new one — Tailwind v3 config syntax under Tailwind v4 is
the canonical case. Pinning alone does not fix this, because the versions were already right.

Three parts:

1. **Pinned version set in the Blueprint**, applied to new projects, bumped deliberately.
2. **Vendored version-specific upstream docs**, so current idiom sits in context and outweighs
   stale recall. Note the deleted `libraries/base-ui.md` was Base UI's own agent-facing doc
   file — the instinct was already right; this makes it policy.
3. **A stale-idiom Filter** covering a small set of known-dead syntaxes for the pinned majors
   (e.g. a `tailwind.config.js` under v4). Deliberately narrow: it becomes a maintenance
   liability the moment it tries to be comprehensive.

Rejected: resolving "latest" dynamically at project start. Every project lands on a different
version, reproducibility is lost, and day-one release bugs are inherited.

Explicit scope note: "always latest stable" is honoured as *latest stable at project start*,
not as a continuous property across all existing projects.
