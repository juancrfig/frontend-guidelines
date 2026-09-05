---
id: 013
title: Filter spec - forbidden patterns
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: [009]
---

## Question

Specify the forbidden-patterns Filter: what it checks, what input it needs, what a violation
looks like.

This is the Filter that reads Rules directly — every Rule with `enforcement: lint` and a
negative statement becomes a pattern here. So it depends on the Rule format, and it is the
mechanism by which a Rule graduates from `review` to `lint`.

Open sub-questions: what a Rule must carry for this Filter to consume it mechanically
(a matcher expression? a grep pattern? an AST selector?); whether that matcher lives in the
Rule file or alongside it; and what happens to a `lint` Rule whose matcher cannot be
expressed.
