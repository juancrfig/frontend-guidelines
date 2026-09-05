# Workbench

The blueprint for building web interfaces to Juanes' taste.

An agent asked to build an interface reads this repo first. It is not a component library and
not a starter template — it is the accumulated record of what "good" means here, plus the
checks that catch when output misses it.

## Reading order for an agent

1. **[CONTEXT.md](CONTEXT.md)** — the glossary. Terms here are used precisely; `Registry`,
   `Rule`, `Upstream`, and `Filter` all mean specific things.
2. **[rules/INDEX.md](rules/)** — every Rule at one line each. Read this, then open only the
   Rules whose `scope` matches the situation you are in. *(Not yet generated — see wayfinder
   ticket 010.)*
3. **[docs/adr/](docs/adr/)** — decisions that would otherwise look like mistakes.

## The stack

Default: **Vite + React + TypeScript + Tailwind 4 + Base UI**, managed with **pnpm**.

Escalate to **Next.js** only when the project needs public indexable pages, or server-side
secrets and database access without a separate backend. **Authentication is not the test** —
an internal dashboard behind a login is a Vite project; a digital store is Next, because
product pages must be indexable and payments need server-side secrets.

Versions are pinned in this repo and applied at project creation. "Latest stable" means latest
stable *at project start*, not a moving target for existing projects.

See [ADR 0001](docs/adr/0001-vite-react-default-over-nextjs.md) for why Vite rather than the
more obvious Next.

## Layout

| Path | What it holds |
|---|---|
| `rules/` | Rules — atomic taste constraints. Format in [rules/README.md](rules/README.md). |
| `rules/proposed/` | Agent-drafted Rules awaiting human approval. Promoted by `git mv`. |
| `docs/adr/` | Architecture decision records. |
| `wayfinder/` | The planning map for building this repo. Not read when building interfaces. |

## Rules for agents working here

- **Never add a file to `rules/`.** Draft into `rules/proposed/` and say so. Only a human
  promotes a Rule.
- **Never invent a `scope` value.** Reuse an existing one or propose a new one for approval.
- **Rules are framework-agnostic.** Anything naming a library belongs in a Registry Entry.
- **Write the Rule before applying the fix**, so it captures the objection rather than the patch.

## Status

Early. The Rule format is settled and the Rule set is empty — deliberately. Taste here accretes
from real builds; a rule set that existed before any interface was built would be aspiration
rather than taste. See [wayfinder/MAP.md](wayfinder/MAP.md) for what is decided and what is not.
