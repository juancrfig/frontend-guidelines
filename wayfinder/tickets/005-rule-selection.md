---
id: 005
title: Rule selection - a generated index
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

How does an agent find the Rules relevant to the task at hand, without reading all of them?

## Resolution

A single **generated** `rules/INDEX.md`: id, one-line statement, and scope per Rule.
The agent reads that one file for total awareness of what exists, then opens only the
handful of full Rule files that apply.

The index **must be generated**, never hand-maintained — a hand-kept index desynchronises
within weeks and then silently stops being trustworthy, which is worse than no index.

A directory taxonomy (`rules/layout/`, `rules/forms/`, ...) may sit underneath for
navigation, but cannot be the selection mechanism: real rules cross-cut, e.g. a rule about
confirming destructive actions is layout, forms, and motion simultaneously.

Rejected: semantic/vector search. Overengineering at this scale.

Generator implementation: see ticket 010.
