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

## Exception: arrow buttons

`scrollbar-color`/`scrollbar-width` do not reliably suppress the classic up/down
arrow buttons on every engine — Chromium still paints them. Worse, `::-webkit-scrollbar-*`
cannot simply be added *alongside* the standard properties on the same element:
Chromium treats the two as mutually exclusive scrollbar-styling systems, so once
`scrollbar-color` is set, it ignores every `::-webkit-scrollbar-*` rule on that
element outright — including a bare `::-webkit-scrollbar-button{display:none}`.

There is no standard property to kill the buttons, so the exception has to
feature-gate the two systems apart with `@supports selector(...)`, never letting
both apply to the same element at once:

```css
@supports not selector(::-webkit-scrollbar) {
  :root { scrollbar-width: thin; scrollbar-color: var(--accent-color) transparent; }
}
@supports selector(::-webkit-scrollbar) {
  ::-webkit-scrollbar { width: 10px; background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--accent-color); border-radius: 8px; }
  ::-webkit-scrollbar-button { display: none; }
}
```

Accepted tradeoff (2026-09-05, confirmed on Chrome): this switches that scrollbar
off Chromium's GPU-composited overlay layer onto the legacy classic-scrollbar
paint path, which can knock scrolling off the compositor thread and make it feel
heavier alongside other animation on the page. No-arrows was chosen over
maximally smooth scrolling — revisit if that tradeoff stops being worth it.
Comment it in place as a deliberate exception so it doesn't get "corrected" back
to the partial, non-functional version.
