---
id: 008
title: Default stack and its escalation rule
labels: [wayfinder:grilling]
status: closed
blocked_by: [001]
---

## Question

What is the default technology stack for a web app built from this Blueprint?

## Resolution

**Default: Vite + React + TypeScript + Tailwind 4 + Base UI.**
**Escalate to Next.js when** the project needs public indexable pages, or server-side
secrets/database access without a separate backend.
**Astro** is out of scope until a content-focused genre is charted.

Deliberately a two-question test an agent applies at project start without asking —
a default requiring human judgement every time is not a default.

Reasoning per axis:

- **React**: chosen for ecosystem gravity, not syntax. Densest LLM training corpus, so
  better first drafts; and the only ecosystem where copy-in component registries are
  mature practice, which the Registry model depends on. Svelte/Solid lose on both.
- **Vite over Next as the default**: Next's server/client boundary is a high-frequency
  agent failure mode (`"use client"` misplacement, server code imported into client code,
  caching semantics that changed across versions and are therefore inconsistently
  represented in training data). That tax buys SSR and SEO, which app-shaped software
  behind a login does not need. Failure modes are asymmetric: Vite -> Next later is a
  documented migration; defaulting to Next means every project pays for complexity most
  do not use.
- **Tailwind**: not an aesthetic choice. The token-allowlist Filter is a grep over utility
  classes; under CSS-in-JS it is an AST traversal with dynamic-value holes that cannot be
  closed. **The styling engine and the Filter layer are the same decision.**
- **Base UI**: unstyled primitives give behaviour and accessibility for free while leaving
  100% of visual decisions to Juanes. Anything pre-styled ships someone else's taste.

Non-obvious correction captured here because it will misroute projects otherwise:
**authentication is not the discriminator.** A login screen is never indexed, and auth works
fine in a pure client app talking to a backend. An internal admin dashboard with a login is
a **Vite** project. A digital store is **Next** — not because of its login, but because
product pages must be indexable and payments need server-side secrets.

Accepted cost: routing (TanStack Router) and data (TanStack Query) are supplied manually.
Mild unaddressed pull toward Next: strict server-side session handling (httpOnly cookies,
auth checked before HTML is sent). Per-project judgement, not a default.

See also `docs/adr/0001-vite-react-default-over-nextjs.md`.
