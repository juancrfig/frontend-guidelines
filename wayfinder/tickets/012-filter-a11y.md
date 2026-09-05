---
id: 012
title: Filter spec - a11y assertions
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: []
---

## Question

Specify the a11y Filter: what it checks, what input it needs, what a violation looks like.

Open sub-questions: which assertions are in the Pareto set (labels, roles, focus order,
contrast were named, but not all are statically checkable); which require a rendered DOM
versus static source; and where the line sits between this Filter and what Base UI already
guarantees, since duplicating primitive-level guarantees is wasted enforcement.
