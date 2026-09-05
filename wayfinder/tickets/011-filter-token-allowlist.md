---
id: 011
title: Filter spec - token allowlist
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: []
---

## Question

Specify the token-allowlist Filter: what it checks, what input it needs, what a violation
looks like.

Not blocked by the token scale itself being undefined — the set is a config input, so the
spec is writable now and the scale fills in later.

Open sub-questions: which sources are scanned (JSX class strings, CSS files, inline styles);
how Tailwind arbitrary values (`w-[13px]`) are treated, since they are the primary escape
hatch and therefore the primary leak; whether any escape hatch is permitted at all and how
it would be marked; and how a violation is reported so a harness can act on it uniformly.
