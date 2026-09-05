---
statement: Always style scrollbars to the site's palette, with scrollbar-color/scrollbar-width, never ::-webkit-scrollbar.
scope: [always]
---

## Why

The browser default scrollbar is a chrome-grey system widget — it belongs to the OS theme,
not to the site. Left unstyled, it is the one element on the page that never picked up the
palette, and it reads as a seam where the design stops. Every page gets its scrollbar
recoloured to the site's own accent; there is no "leave it default" option.

A scrollbar is chrome, not content, though: it should read as a thin trace of the accent
colour floating over the page, not a boxed widget with its own background and arrow buttons.

`::-webkit-scrollbar` and its siblings (`-thumb`, `-track`, `-button`) are not part of any
standard — they are a WebKit-only pseudo-element tree, unsupported in Firefox, and their
rendering has drifted across Chromium versions (the properties needed to fully suppress the
arrow buttons and track background have changed more than once). A rule built on them either
silently fails on other engines or needs periodic re-tuning as the vendor implementation
shifts — exactly the "obscure trick" cost this rule exists to avoid.

`scrollbar-color` and `scrollbar-width` are the standardised replacement, shipped across
Firefox, Chrome, and Safari. Setting the track to `transparent` and the thumb to the accent
colour is enough: current engines already draw this as a flat thumb with no arrow buttons, so
nothing extra needs to be suppressed, and nothing needs a vendor prefix.

## Good
```css
:root {
  scrollbar-width: thin;
  scrollbar-color: var(--accent-color) transparent;
}
```

## Bad
```css
::-webkit-scrollbar {
  width: 8px;
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--accent-color);
}
::-webkit-scrollbar-button {
  display: none;
}
```
