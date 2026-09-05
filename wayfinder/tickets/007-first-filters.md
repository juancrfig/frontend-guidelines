---
id: 007
title: First three Filters
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

Which Filters are built first, and which are deferred?

## Resolution

Only **machine-checkable** filters are in scope now. Honest framing: of the three
enforcement layers (machine check, agent review, human gate) only the machine layer is
actually deterministic; the design goal is to push as much as possible down into it,
because every rule expressible as a mechanical check is a rule never reviewed again.

Adopted, in order:

1. **Token allowlist** — no raw hex, no arbitrary px/rem outside the scale.
2. **A11y assertions** — labels, roles, focus order, contrast.
3. **Forbidden patterns** — the negative Rules, mechanically matched.

Deferred:

- **Registry-first** (fail when a component is hand-rolled despite an existing Entry):
  inert until the Registry has entries. Revisit after ticket 016 and real use.
- **Visual regression**: see ticket 017.

Each Filter is specified as *what it checks, what input it needs, what a violation looks
like*. No implementations live in this repo — harnesses implement.
