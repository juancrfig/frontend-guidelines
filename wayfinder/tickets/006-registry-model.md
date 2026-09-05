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

> **Retired 2026-09-05.** See the Amendment below. The rest of this resolution stands.

Rejected: `npm install` from this repo. Versioning and publishing overhead for a single
consumer is pure cost.

A Registry Entry records which upstream component was chosen for a job and how it is styled.
Exact entry format: see ticket 016.

## Amendment (2026-09-05): the two-use rule is retired

The two-use rule assumed the Registry's job was **shipping code into projects**, where the
valve is real: authoring components nobody uses is pure cost, and that is how the previous
`design-system/` folder died.

Building the catalog (ticket 021) exposed the actual job. Juanes consults the Registry at the
moment of *designing* — "I need a loading component, what have I got?" — which is before the
first use, not after the second. A Registry gated on second use is empty at exactly the moment
it is opened, so under that rule the catalog could never have been built at all.

**What replaces it:** nothing. Curation is the valve. An Entry is admitted because Juanes chose
it, and the cost the two-use rule was defending against does not apply here — these components
are *vendored verbatim from upstream*, not authored. Copying a file that already exists and is
already maintained elsewhere is not the expense that killed `design-system/`; writing and
owning components was.

What survives from the original reasoning is the prohibition it was protecting: **the Registry
still never authors**. Ticket 001 holds. An Entry that cannot name an Upstream is a component we
have taken ownership of, and that is the thing to refuse.

Recorded rather than rewritten, because the rule was right about its own premise. The premise
changed.
