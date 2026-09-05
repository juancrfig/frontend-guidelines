---
id: 003
title: Rule anatomy
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

What does a single Rule file contain, and what makes it selectable without being read?

## Resolution

One Rule per file, genuinely atomic — the moment a file holds two rules they cannot be
enforced or retired independently.

Frontmatter: `statement` (one line) and `scope` (when it applies).
Body: rationale, plus a **mandatory good/bad example pair**.

The **bad** example is non-negotiable. Compliance with prohibitions is markedly more
reliable when the prohibited thing is shown concretely.

**AMENDED by ticket 009.** This resolution originally required an `id` field and a mandatory
`enforcement` field (`lint` | `review` | `human`), on the reasoning that a Rule's migration
`human` -> `review` -> `lint` is the engine of the system and needs to be visible. Both were
dropped:

- `id` duplicated the filename, giving two identities that could drift. The filename is the id.
- `enforcement` had a Rule assert that a Filter existed elsewhere to check it, with nothing
  keeping the claim true — a rule could be marked `lint` forever without any Filter being
  written. Inverted instead: **a Filter declares which Rules it covers**, so the tier is
  derived rather than declared and cannot go stale. The visibility that motivated the field
  is preserved, computed from what actually exists.

Exact field list, naming convention, and template: see ticket 009 and `rules/README.md`.
