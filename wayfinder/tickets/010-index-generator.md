---
id: 010
title: Rule index generator
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: [009]
---

## Question

How is `rules/INDEX.md` generated, and when does it run?

Open sub-questions: what generates it (script in this repo, a harness responsibility, or a
git hook); what triggers regeneration (pre-commit, manual, CI); and how staleness is
detected, since a silently stale index is worse than no index at all.

Tension to resolve: "Filters are described here, implemented per-harness" is a standing
preference, but the index is infrastructure for *this* repo rather than for consuming
projects — it may be the one thing that legitimately ships as code here.
