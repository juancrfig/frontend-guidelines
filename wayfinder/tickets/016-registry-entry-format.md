---
id: 016
title: Does shadcn's registry format fit our Registry?
labels: [wayfinder:research]
status: closed
assignee: research-subagent
blocked_by: []
---

## Question

Ticket 006 adopted the copy-in model and noted it is the shadcn/ui pattern. Research
whether shadcn's actual registry format and tooling can be adopted wholesale, or whether
only the pattern transfers.

Facts to surface: the current registry JSON schema and what it can express; whether a
registry can be self-hosted and consumed by the shadcn CLI from a private repo; whether
Base UI components can be distributed through it (the format grew up around Radix); and
what it does *not* express that a Registry Entry needs — chiefly the "which upstream
component was chosen for which job, and why" rationale.

Also in scope: whether a single registry can aggregate **multiple upstreams**. Juanes does
not source only from shadcn — animation-heavy collections such as vgpu.sh are also in play,
which is the practical argument for our Registry being a layer *above* any one upstream's
catalogue rather than a fork of it.

AFK. Resolvable by a subagent calling the `research` skill; no human input needed.

## Resolution

Facts established (full report: [research/016-shadcn-registry.md](../research/016-shadcn-registry.md)).

- **Schema**: `registry.json` (name/homepage/include/items) and `registry-item.json`
  (name, type, files, dependencies, cssVars/css, envVars, docs, categories, meta).
- **Private registries are first-party supported**: `components.json` `registries` map with
  `@namespace` keys, bearer/API-key auth, env-var interpolation for secrets.
- **Base UI is no longer excluded.** As of a January 2026 changelog, shadcn/ui officially
  supports Base UI as an alternative to Radix, and community registries already ship Base UI
  components in this format. The Radix-lock-in concern that motivated this ticket is void.
- **Multi-upstream aggregation works** two ways: `include` composes a registry from several
  JSON files, and consumer-side namespaces let one project pull from several registries at
  once (kept visibly separate, not flattened).
- **The gap that matters**: no field for rationale, styling decisions, or variants. `meta` is
  the only escape hatch and the CLI ignores it. This is precisely the content the Blueprint
  exists to carry.

Recommendation from the research (a decision, not a fact — see ticket 020): adopt the
copy-in model and stay close to the `registry-item.json` *shape*, but do not take on the
shadcn CLI and registry protocol, and extend the record with the fields the schema cannot hold.

Correction recorded: **vgpu.sh is not a component or animation registry.** It is Vercel Labs'
MIT-licensed WebGPU/WGSL library for agents. The multi-upstream question stands on its own
merits regardless.
