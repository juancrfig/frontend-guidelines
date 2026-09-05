---
job: theme toggle
tags: [theme, motion, view-transitions]
upstream: beui
upstream_url: https://beui.dev/components/motion/theme-toggle
upstream_ref: r/theme-toggle.json, fetched 2026-09-05
license: MIT
dependencies: [clsx, lucide-react, motion, next-themes, tailwind-merge]
files: [theme-toggle/theme-toggle.tsx, theme-toggle/action-swap.tsx, lib/ease.ts, lib/utils.ts]
variants: [rectangle, circle, circle-blur, blinds]
---

## Why this one

The transition is done in CSS through the View Transition API rather than by animating a React
tree, so the *whole page* repaints as one image — sidebar, content, borders, everything —
instead of each themed element racing its own transition and arriving at a slightly different
time. That staggered arrival is what makes most theme toggles feel cheap, and no amount of
tuning per-element `transition-colors` fixes it. This component sidesteps the problem by never
having it.

Chosen against writing the same thing from a Rule. A hand-rolled version is a `startViewTransition`
call and a keyframe, so it looks like a fifteen-minute job; the parts that are not fifteen
minutes are the ones this file already handles. The style block is injected once, keyed by id,
so it survives multiple toggles on a page. `startViewTransition` is feature-detected rather than
assumed. The cleanup runs on `vt.finished.finally`, so an interrupted transition does not leave
a `data-beui-vt` attribute stuck on `<html>` and poison the next one. And it does not render its
icon until mounted, which is the standard `next-themes` hydration fix.

Chosen against the various single-file gists doing the circle reveal: those hard-code one
variant and one origin, and the `blinds` variant here is the one worth having and the one nobody
writes twice. Its comment explains the non-obvious `mask-size` pin — the reason the slat edge
does not feather wider than its tile — which is exactly the sort of knowledge that gets lost
when this is rewritten from scratch.

The honest cost: **it hard-wires `next-themes`.** `useThemeToggle` calls `useTheme()` directly,
so a project storing theme some other way cannot use this without editing the file, which means
maintaining it. That is a real constraint on adoption, not a footnote — accepted because
`next-themes` is the default answer in this stack anyway, and because the hook/component split
means the interesting half (`useThemeToggle`) is reusable behind whatever button a project
already has.

Second cost: it pulls in `action-swap.tsx`, a ~10KB module, purely for the icon crossfade
between sun and moon. Vendoring verbatim means taking it. A project that does not want the
dependency can swap the `<ActionSwapIcon>` block for two icons and a CSS fade — but that is an
edit, and an edited file is a maintained file.

## Variants

`rectangle` is the default and the right one for most products: a straight edge crosses the
screen and the theme is changed. It does not ask to be noticed.

`circle` and `circle-blur` expand the new theme from a point. Use them when the toggle sits in a
corner and `start` can be pointed at it, so the reveal appears to come from the button the user
just pressed. `circle-blur` softens the leading edge; on a dense page it reads better, on a
sparse one it reads as a smudge.

`blinds` is the expressive one — 72px slats opening across the viewport. It is a deliberate
moment and it costs 700ms of the user's attention, so it suits a settings screen or a portfolio,
not an app the user is trying to get through.

`start` names the origin: a corner, `center`, or `bottom-up`. It sets the clip-path inset for
`rectangle` and the circle origin for the two circle variants. **`blinds` ignores it entirely.**

## Styling notes

The button ships with no appearance of its own beyond `flex items-center justify-center` — size,
shape, border and background all come from `className`. `iconClassName` reaches the icon
separately, and it is the only way to size it; the Lucide icons take their own dimensions.

Colour is inherited: the icons draw in `currentColor` and the view-transition CSS never names
one, so there is nothing to restyle per theme.

The injected stylesheet is global and its keyframes are prefixed `beui-`. Two different
instances on one page share it, which is intended — but it also means the durations (400ms
rectangle, 700ms circle and blinds) are not props and cannot be varied per instance without
editing the file.

`useThemeToggle` is exported separately from `ThemeToggle`. Prefer it when a project already has
a button it likes; take the component only when it does not.

## Rules it follows

None yet — `rules/` is still empty. Two observations here look like Rule material once a real
build has tested them: that a theme change should repaint as one frame rather than as many
racing transitions, and that reduced motion should mean *instant*, not *slower*. Recorded as
properties of this component rather than promoted into general constraints on no evidence.
