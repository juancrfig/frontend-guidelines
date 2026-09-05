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

Frontmatter (minimum): `id`, `scope` (when it applies), `enforcement`
(`lint` | `review` | `human`), `statement` (one line).
Body: rationale, plus a **mandatory good/bad example pair**.

Two load-bearing details:

- `enforcement` is required from day one. A Rule's life is migrating
  `human` -> `review` -> `lint`; without the field you cannot see what is still costing
  attention, and that migration is the engine of the whole system.
- The **bad** example is non-negotiable. Compliance with prohibitions is markedly more
  reliable when the prohibited thing is shown concretely.

Exact field list, naming convention, and template: see ticket 009.
