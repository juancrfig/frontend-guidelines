---
id: 014
title: Rule conflict resolution
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: [009]
---

## Question

When two Rules selected for the same task contradict each other, how does an agent resolve it?

Atomicity guarantees conflicts will happen — independent Rules written months apart, in
different contexts, will collide. Options to weigh: specificity ordering (narrower `scope`
wins), explicit precedence declared in frontmatter, recency, or escalation to the human.

Also to settle: whether conflicts should be *detected* mechanically at index-generation time
rather than discovered mid-build, and whether an unresolvable conflict is a signal that one
of the two Rules was never atomic to begin with.
