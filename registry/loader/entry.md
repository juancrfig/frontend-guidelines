---
job: loading indicator
tags: [feedback, async, motion]
upstream: beui
upstream_url: https://beui.dev/components/motion/loader
upstream_ref: r/loader.json, fetched 2026-09-05
license: MIT
dependencies: [clsx, motion, tailwind-merge]
files: [loader/loader.tsx, lib/ease.ts, lib/utils.ts]
variants: [spinner, dots, bars, dot-matrix, dither, ascii, ascii-line, ascii-braille, ascii-blocks, ascii-bounce, morph, comet, scramble, metaballs, newton, helix, percent]
---

## Why this one

Seventeen looks behind one prop, with no colour of its own. Every variant draws in
`currentColor` — verified: the file contains zero hex literals, `rgb()`, or `hsl()` — so it
takes the colour of whatever it is placed in and needs no restyling to match a project's
tokens. That is the property that makes it worth vendoring rather than the animation quality:
it passes the token-allowlist Filter (wayfinder ticket 011) by construction, and it cannot
drift from a palette it never names.

Reduced motion is handled at the source rather than bolted on. `useReducedMotion()` is threaded
into every variant, which swaps transforms for a calm opacity pulse instead of freezing or
disappearing. Accessibility is likewise real and not decorative: `role="status"`, an
`aria-label`, and an `sr-only` text node, so it announces itself without extra wiring.

Chosen against hand-rolling a spinner from Rules alone, which is the obvious alternative and
was the previous default. A hand-rolled spinner is ten minutes of work and then a permanent
maintenance surface — and in practice it gets written slightly differently each time, so
"loading" ends up looking like three different things in one product. Also chosen against
pulling a spinner package: this is one file with no runtime beyond `motion`, which was already
in the stack.

One caveat recorded honestly: the file is ~18KB and defines all seventeen variants in one
module, so a project using only `spinner` still carries the rest unless the bundler tree-shakes
the unused sub-components. For app-shaped software behind a login — the default genre here —
that has not been worth splitting.

## Variants

Reach for them in roughly this order.

**`spinner`, `dots`, `bars`** — the defaults. Unremarkable on purpose, which is what you want
for a wait the user did not ask to think about. `spinner` for indeterminate work in place,
`dots` inline in text or buttons, `bars` where a horizontal footprint fits better.

**`percent`** — the only variant that carries information. Use it when progress is genuinely
known; a fake percentage is worse than a spinner.

**`morph`, `comet`, `metaballs`, `newton`, `helix`, `dither`, `dot-matrix`** — expressive.
Appropriate for a full-page or first-load wait where the loader is the only thing on screen and
has room to be a small pleasure. Actively wrong in a button.

**`ascii`, `ascii-line`, `ascii-braille`, `ascii-blocks`, `ascii-bounce`** — terminal register.
These read as "a machine is working" and suit developer tooling, logs, and agent output. The
frame sets are the ones CLI tools actually cycle through, so they look native in a monospace
context and out of place outside one.

Long waits deserve a change of state, not a faster spinner — if a variant is still going after
a few seconds, the fix is usually copy explaining what is happening, not a different animation.

## Styling notes

Colour comes from the inherited text colour. Set it on a parent (`text-muted-foreground`) or on
the loader's own `className`; there is no colour prop and there should not be one.

`size` is a number in px and everything scales from it, so overriding width or height through
`className` fights the component. Pass `size`. `speed` is seconds per cycle, so *larger is
slower* — the one prop in this component whose direction is easy to get backwards.

## Rules it follows

None yet — `rules/` is deliberately empty. The two properties leaned on above, colour by
inheritance and honest reduced-motion handling, are the kind of thing that should become Rules
once a real build has shown what breaks without them. Recorded here as an observation about
this component, not promoted into a general constraint on no evidence.
