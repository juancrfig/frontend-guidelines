---
statement: Never hardcode a color value; reference a design-system token, or a variable if none exists.
scope: [always]
---

## Why

A hardcoded color is a value that only happens to be right under the conditions that were
on screen when it was written. The moment those conditions change — a dark-mode toggle, a
theme switch, a rebrand — nothing routes through the hardcoded value to update it, so it
silently drifts out of sync with everything that does. The failure is not a crash; it is an
element that keeps rendering, in a color the current theme never chose, because nothing was
watching it.

This is the concrete shape that failure took: an icon button styled `color:#1f1b16` — dark
ink, correct against the light theme's paper background — kept that literal value when
`data-theme="dark"` flipped the page's background to the same `#1f1b16`. The button never
errored. It just became invisible, because its color was never a function of the theme to
begin with.

A design-system token is preferred over a bare variable when one exists, because the token
carries the *role* ("foreground", "accent") that the system already reasons about, not just
a value. Where no token exists yet, a local CSS custom property is the fallback — but it
must still be re-declared per theme (e.g. under `:root[data-theme="dark"]`), not just
factored out and left constant.

## Good
```css
:root { --fg: #1f1b16; }
:root[data-theme="dark"] { --fg: #f5f0e6; }
.icon-button { color: var(--fg); }
```

## Bad
```css
.icon-button { color: #1f1b16; }
```
