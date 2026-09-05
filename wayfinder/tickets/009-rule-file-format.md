---
id: 009
title: Rule file format spec and template
labels: [wayfinder:prototype]
status: closed
assignee: juanes
blocked_by: []
---

## Question

What exactly does a Rule file look like? Ticket 003 settled the anatomy in principle;
this pins the concrete artifact.

Needs to produce: the exact frontmatter field list and allowed values (especially the
`scope` vocabulary, which the index and Filters both key off), the body section order,
the file naming convention, and a committed `rules/TEMPLATE.md`.

Best resolved by writing two or three plausible Rules against it and seeing where the
format chafes — a format judged in the abstract will be wrong in ways only a real Rule reveals.

This ticket is load-bearing: rule selection, the index generator, the forbidden-patterns
Filter, conflict resolution, and the code-review patch all read this format.

## Resolution

Specified in **`rules/README.md`**, with **`rules/TEMPLATE.md`** as the template and
`rules/proposed/` created as the staging area.

- **Filename is the identity**: `kebab-case-slug.md`, no numeric prefix, no `id` field.
  Numbers carry no meaning, collide when two sessions add rules concurrently, and create a
  second identity that drifts from the filename. Wayfinder tickets keep numbers because they
  reference each other; Rules do not.
- **Frontmatter is `statement` and `scope`.** Nothing else.
- **`scope` describes the situation the agent is in, not the topic of the rule.** This is the
  decision that makes selection work: "confirm destructive actions" is by topic forms *and*
  dialogs *and* motion *and* colour, fragmenting across four buckets and missed from all of
  them; by situation it is one thing the agent knows it is doing.
- **The scope vocabulary accretes rather than being designed.** Early rules say `[always]`.
  A value is born from an observed cluster, never an imagined one, and requires human
  approval like a Rule does — otherwise it fragments into `form` / `forms` / `form-controls`.
- **`## Why` is mandatory and is the most valuable content in the file.** It is what lets an
  agent generalise the taste to cases the examples do not cover, and it is the only thing that
  makes a rule arguable or retireable later. Both `## Good` and `## Bad` are required.
- **No `enforcement` field** — see the amendment on ticket 003. Tier is derived from which
  Filter covers a Rule, never declared by the Rule.

No matcher field for mechanical checks: with no lint Rules and no Filter written, its shape
would be a guess at both. Markdown makes adding a field free later; the forbidden-patterns
Filter ticket will say what it needs.
