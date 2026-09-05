---
id: 009
title: Rule file format spec and template
labels: [wayfinder:prototype]
status: open
assignee:
blocked_by: []
---

## Question

What exactly does a Rule file look like? Ticket 003 settled the anatomy in principle;
this pins the concrete artifact.

Needs to produce: the exact frontmatter field list and allowed values (especially the
`scope` vocabulary, which the index and Filters both key off), the body section order,
the file naming convention, and a committed `rules/TEMPLATE.md`.

Best resolved by writing two or three plausible Rules against it and seeing where the
format chafes — a format judged in the abstract will be wrong in ways only a real Rule reveals.

This ticket is load-bearing: rule selection, the index generator, the forbidden-patterns
Filter, conflict resolution, and the code-review patch all read this format.
