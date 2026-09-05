---
id: 015
title: What the patched code-review asserts
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: [009, 013]
---

## Question

Juanes plans to patch the `code-review` skill so agents check the things he cares about.
What exactly does the patched review assert, and how does it relate to the Filters?

This is the `review` tier of `enforcement` — the middle layer between machine checks and
human attention. It must not duplicate what the Filters already catch mechanically, or it
wastes the layer.

Open sub-questions: does review read `rules/INDEX.md` and select, or receive a fixed
checklist; how does it report a violation so it is distinguishable from ordinary review
findings; and can it *propose* Rules into `rules/proposed/` from what it flags, or is
proposal reserved for in-the-moment capture (ticket 004)?
