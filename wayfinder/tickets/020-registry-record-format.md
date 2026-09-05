---
id: 020
title: Registry Entry record format
labels: [wayfinder:prototype]
status: open
assignee:
blocked_by: []
---

## Direction settled

Take the middle path from ticket 016: keep the copy-in model, stay close to
`registry-item.json`'s shape so the record stays subset-compatible and legible to agents that
already know the format, but **do not** adopt the shadcn CLI or registry protocol — that is
infrastructure to run for a benefit the Blueprint may not need. Extend the record with the
fields the schema cannot hold: rationale, what job it was chosen for, styling decisions.

## Question

The concrete shape, which still needs to be judged against real Entries rather than settled
in the abstract.

Open sub-questions: whether the Blueprint needs a resolver/copier script at all or whether
an agent reading files is sufficient; whether staying subset-compatible with
`registry-item.json` is worth real constraint today for optional interop later; and how a
Registry Entry relates to the Rules that govern it, since both encode taste and duplicating
between them would rot.

Sized to be judged against two or three invented Entries rather than in the abstract.
