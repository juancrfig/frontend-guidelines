# Rules

A **Rule** is one atomic, standalone taste constraint. One rule per file. The moment a file
holds two rules they can no longer be enforced or retired independently.

Rules are **framework-agnostic**. They describe how an interface should look and behave, never
which library builds it. Anything naming a framework belongs in a Registry Entry, not here.

## Format

Filename is the identity: `kebab-case-slug.md`. No numeric prefix — numbers carry no meaning,
collide when two sessions add rules at once, and create a second identity that can drift from
the filename. There is no `id` field for the same reason.

```markdown
---
statement: <one line, the rule itself, imperative>
scope: [always]
---

## Why

<the rationale — why this is right, not merely what to do>

## Good
​```tsx
<the smallest snippet that shows compliance>
​```

## Bad
​```tsx
<the smallest snippet that shows the violation>
​```
```

### `statement`

One line, imperative, the whole rule. This is what appears in `INDEX.md`, so it must be
comprehensible without opening the file.

### `scope`

**When the rule applies, described as the situation the agent is in — not the topic the rule
is about.**

This distinction decides whether selection works. "Confirm destructive actions" is, by topic,
simultaneously forms, dialogs, motion, and colour: it fragments across four buckets and is
missed from all of them. By situation it is one thing — *building an action that deletes or
overwrites* — and the agent knows when it is in that situation. It does not know when it is
"doing colour work".

**The vocabulary accretes; it is not designed up front.** Early rules mostly say
`[always]`, which is correct — at this scale an agent can read every rule cheaply, so the
field costs nothing and buys nothing yet. A new scope value is born when a real cluster
appears (six rules that only matter for tables), never from imagining one. Adding a scope
value needs human approval, like adding a Rule: without that gate the vocabulary fragments
into `form` / `forms` / `form-controls` within weeks.

### `## Why` is not optional

The rationale is the most valuable content in the file. A rule without it cannot be applied
to a case its examples do not cover, cannot be argued with, and cannot be retired, because
nobody remembers what it was defending against. As the rule set grows, the accumulated `Why`
sections are what let an agent generalise the taste rather than pattern-match the examples.

### `## Good` and `## Bad`

Both required. The **Bad** example especially: compliance with a prohibition is markedly more
reliable when the prohibited thing is shown concretely rather than described.

Keep both minimal. A snippet, not a component.

## No `enforcement` field

Enforcement tier is **derived, never declared**. A Filter declares which Rules it covers; a
rule covered by a Filter is mechanically enforced, one the review skill checks is
agent-reviewed, and one covered by neither costs human attention by definition.

A rule that declared its own tier would be asserting that a Filter exists elsewhere, with
nothing to keep the claim true — the same silent-staleness failure as a hand-maintained index.

## The human gate

Agents draft into `rules/proposed/`. **Only a human promotes**, by `git mv` into `rules/`.
`INDEX.md` is generated from `rules/` alone, so proposals are invisible to building agents
until promoted: the gate is structural, not honour-system.

Drafts are written **in the moment**, before the objection is acted on, so the rule derives
from what was actually objected to rather than being reverse-engineered from the fix.

## INDEX.md

Generated, never hand-written. Agents read it to see every rule cheaply, then open only the
files that apply. See wayfinder ticket 010.
