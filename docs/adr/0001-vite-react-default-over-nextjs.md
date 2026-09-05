---
status: accepted
---

# Vite + React is the default stack, not Next.js

Next.js is the obvious default for React work, so a future reader will assume choosing
Vite was an oversight. It was not. Next's server/client boundary is a high-frequency
agent failure mode — misplaced `"use client"`, server code imported into client code,
and caching semantics that changed across versions and are therefore inconsistently
represented in training data. That cost is paid on every build to buy SSR and SEO, which
app-shaped software behind a login does not need. Since the point of this repo is to
spend review attention on taste rather than on framework mechanics, the default is the
stack with the smaller failure surface.

## Consequences

- Routing and data fetching are supplied manually (TanStack Router, TanStack Query) —
  roughly two decisions and a small amount of setup, once per project.
- Escalate to Next.js when a project needs public indexable pages, or server-side secrets
  and database access without a separate backend. **Authentication is not the test**: an
  internal dashboard with a login is a Vite project; a digital store is Next because
  product pages must be indexable and payments need server-side secrets.
- Strict server-side session handling (httpOnly cookies, auth checked before HTML is sent)
  remains a mild, unaddressed pull toward Next in security-sensitive work.
- Reversal is cheap by design: Rules are framework-agnostic, so only the Registry is bound
  to this choice, and the Registry is deliberately near-empty for now.
