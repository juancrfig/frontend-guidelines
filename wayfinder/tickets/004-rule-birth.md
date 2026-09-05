---
id: 004
title: Rule birth and the human gate
labels: [wayfinder:grilling]
status: closed
blocked_by: []
---

## Question

How is a Rule created, and how is human approval structurally enforced rather than
left to convention?

## Resolution

**In the moment.** When Juanes reacts to agent output, the agent drafts the Rule
immediately — **before** applying the fix, so the Rule derives from the stated objection
rather than being reverse-engineered from the patch.

Drafts land in `rules/proposed/`. Approval is a `git mv` into `rules/`. Cheap, atomic,
and recorded in git history.

Rules cannot enter `rules/` without human action. Agents propose; they never promote.
The generated index reads `rules/` only, so proposals are invisible to building agents
until promoted — the gate is structural, not honour-system.

Rejected: end-of-session harvesting. Rationale evaporates within minutes; by session end
you recall *that* something was rejected but not *why*, and a Rule without its why can be
neither enforced nor retired.

A manual escape hatch (an explicit "write this down" invocation) is retained.
