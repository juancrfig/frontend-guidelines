---
id: 006
title: Registry model - copy-in, earned by recurrence
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

Does the Blueprint ship code into projects, and if so how do components get there?

## Resolution

**Copy-in.** Upstream source is vendored into the consuming project and restyled to the
project's tokens; thereafter it is owned locally. This is the shadcn/ui registry model —
adopt the pattern rather than invent one.

**The two-use rule**: a component becomes a Registry Entry only after it has been used in
**two** real projects. First use, the agent builds it from Rules alone. This is the
anti-overengineering valve — it prevents authoring dozens of components that never get
used, which is precisely how the earlier `design-system/` attempt died.

Rejected: `npm install` from this repo. Versioning and publishing overhead for a single
consumer is pure cost.

A Registry Entry records which upstream component was chosen for a job and how it is styled.
Exact entry format: see ticket 016.
