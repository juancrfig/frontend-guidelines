# Rules

A **Rule** is one atomic, standalone taste constraint. One rule per file. The moment a file
holds two rules they can no longer be enforced or retired independently.

Rules are **framework-agnostic**. They describe how an interface should look and behave, never
which library builds it. Anything naming a framework belongs in a Registry Entry, not here.

## Format

Filename is the identity: `kebab-case-slug.md`. No numeric prefix — numbers carry no meaning,
collide when two sessions add rules at once, and create a second identity that can drift from
the filename. There is no `id` field for the same reason.

````markdown
---
statement: <one line, the rule itself, imperative>
scope: [always]
---

## Why

<the rationale — why this is right, not merely what to do>

## Good
```tsx
<the smallest snippet that shows compliance>
```

## Bad
```tsx
<the smallest snippet that shows the violation>
```
````

### `statement`

One sentence, imperative, standalone. This is what appears in `INDEX.md`, so it is the only
thing an agent reads before deciding whether the rule applies — it must be judgeable on its
own, with no pronoun or "this" that resolves only inside the file, and no reference to the
filename or scope to complete its meaning.

Short by discipline, not by accident: if the constraint needs a clause of justification to
make sense, the justification belongs in `## Why`, not folded into the sentence. A statement
that needs its own rationale to parse is a sign the rule is really two rules, or that the
statement is doing the `Why` section's job. Aim for one clause; a second is a smell, not a
ceiling.

**Don't leave "always vs. conditional" to be inferred.** A statement reads as unconditional
by default — "style scrollbars with X, never Y" is a mandate to always style them, not a
guardrail that only applies once someone else decides to. If the rule is actually
conditional (it only bites once some other choice has already been made), the trigger has to
be in the sentence itself, or an agent will guess wrong in whichever direction it defaults to.
Write the statement to match which one the rule actually is — don't assume the reader will
supply the missing qualifier from the `Why`.

The statement is what the agent checks against; opening the full file is only for the
rule that actually fails — the rationale and examples exist to resolve edge cases at that
point, not to be read up front.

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
