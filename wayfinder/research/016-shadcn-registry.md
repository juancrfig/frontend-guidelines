# 016 — shadcn/ui Registry: Schema, Private Hosting, Base UI, and Multi-Source Aggregation

Research date: 2026-09-05. Sources are shadcn/ui's own docs (primary) plus web search results synthesized by a fetch model — flagged inline where a claim is inference rather than a verbatim quote.

## 1. Current registry.json / registry-item.json schema

Two related schemas, both versioned under `ui.shadcn.com/docs/registry/`:

**`registry.json`** (the registry's own manifest — https://ui.shadcn.com/docs/registry/registry-json):

| Field | Type | Purpose |
|---|---|---|
| `$schema` | string | JSON schema URL for validation |
| `name` | string | Registry identifier (required only at the root file) |
| `homepage` | string | Registry's canonical location, used in metadata |
| `include` | array | Composes a registry out of multiple `registry.json` files |
| `items` | array | The registry's items, each conforming to `registry-item.json` |

Root file must define at least one of `items`/`include`; item names must be globally unique across everything the root resolves; included files may omit `name`/`homepage` and resolve their file paths relative to themselves.

**`registry-item.json`** (one component's manifest — https://ui.shadcn.com/docs/registry/registry-item-json):

| Field | Type | Purpose |
|---|---|---|
| `$schema` | string | Schema URL |
| `name` | string | Unique id |
| `title` | string | Human-readable short name |
| `description` | string | Free-text description |
| `type` | string | `registry:block`, `registry:component`, `registry:hook`, `registry:lib`, `registry:page`, `registry:file`, `registry:ui`, etc. |
| `author` | string | Attribution, optionally with email |
| `dependencies` | array | npm runtime deps |
| `devDependencies` | array | npm dev deps |
| `registryDependencies` | array | References to other registry items (own or cross-registry) |
| `files` | array | `{path, type, target?}` — `target` required for `registry:page`/`registry:file` |
| `tailwind` | object | **Deprecated** — superseded by `cssVars` |
| `cssVars` | object | CSS custom properties, keyed by theme (light/dark) |
| `css` | object | Raw CSS to inject (layers, utilities, keyframes) |
| `envVars` | object | Env vars needed for dev/examples |
| `font` | object | Font config (required when `type` is a font item) |
| `docs` | string | Free-text install/usage note shown to the consumer |
| `categories` | array | Tags for browsing/organization |
| `meta` | object | Arbitrary extra key/value metadata |

No visible "last updated" stamp on the doc pages themselves.

## 2. Private / self-hosted registries with the shadcn CLI

Yes — this is a first-party, documented feature, not a workaround. Confirmed via https://ui.shadcn.com/docs/registry/authentication and https://ui.shadcn.com/docs/registry/namespace.

- Registries are declared in the consuming project's `components.json` under a `registries` map, keyed by an `@namespace`:
  ```json
  {
    "registries": {
      "@private": {
        "url": "https://registry.company.com/{name}.json",
        "headers": { "Authorization": "Bearer ${REGISTRY_TOKEN}" }
      }
    }
  }
  ```
- Auth methods supported: bearer token header, custom header (e.g. `X-API-Key`), and query-param tokens (`params: { token: "${ACCESS_TOKEN}" }`). Env-var interpolation (`${VAR}`, resolved from `.env.local`) is built in so secrets aren't committed.
- The registry server itself is expected to enforce auth (401/403) — the CLI just attaches whatever headers/params you configured and surfaces server error messages.
- Installation: `npx shadcn@latest add @private/button`.
- Limitations: the docs don't spell out hard limits (rate limits, payload size, etc.); this looks like a thin, generic HTTP-fetch layer rather than a full registry protocol with e.g. version pinning or content negotiation beyond what you build into your own server.

## 3. Base UI support in shadcn

As of a **January 2026** changelog (https://ui.shadcn.com/docs/changelog/2026-01-base-ui), shadcn/ui does have **official, first-party** Base UI support:

- The choice between Radix and Base UI as the underlying primitive library was introduced with `npx shadcn create` (per the changelog, launched "in December" — i.e. Dec 2025).
- The January 2026 changelog itself is about *documentation* completeness (full per-component docs, rebuilt examples, side-by-side Radix vs. Base UI comparisons) rather than announcing the capability for the first time.
- Selection appears to happen at project-init time via `npx shadcn create`, with the stated goal of "a consistent API regardless of which primitive library you choose." The fetch could not confirm the exact `components.json` key that stores this choice — treat that mechanism as *inferred, not verified*; worth a direct look at a freshly-scaffolded `components.json` before relying on it.
- Beyond shadcn's own first-party Base UI docs, there's a growing community ecosystem building Base UI components in the shadcn registry format specifically: **baseui-cn** (https://www.baseui-cn.com/, "shadcn-style Registry" for Base UI) and **Ruixen UI** (https://ruixen.com/base-ui-shadcn, installs via the standard shadcn CLI pointed at a `/r/baseui/` registry path). This confirms the registry *format* is primitive-agnostic in practice, independent of the official Base UI docs work.

**Conclusion for Q3:** Yes, both officially (shadcn/ui itself now ships Base UI as a first-class primitive option) and via community registries using the same distribution format. This significantly changes the calculus versus "shadcn is Radix-only" — that's no longer true as of this research date.

## 4. What the registry format does NOT express

Based on the full `registry-item.json` field list above:

- **No rationale field.** Nothing captures "why this component was chosen for job X" or "why we picked this variant over that one." `description` and `docs` are free text and *could* be abused to carry this, but there's no structured field for design rationale, decision trees, or "when to use vs. not use."
- **No structured styling-decision metadata.** `cssVars`/`css`/`tailwind` capture the *output* of a styling decision (the actual CSS), not the reasoning. There's nothing like "we use `rounded-md` here because X."
- **No per-project variant modeling.** The schema describes one canonical version of a component per registry item. Variants would have to be modeled as *separate registry items* (e.g. `button-primary`, `button-compact`) — there's no first-class "this component has variants A/B/C, pick one" concept in the schema itself.
- `meta` is the escape hatch — arbitrary key/value data — but it's untyped and not surfaced anywhere in the CLI UX; it's a place to stash data, not a mechanism the CLI or an agent would automatically read and act on.

This matters directly for your use case: registry-item.json can transport code + one canonical styling, but the "for job X use Y styled thus, because Z" reasoning your Blueprint wants to teach agents has no home in the schema. You'd be layering that on top (e.g. your own markdown/YAML sidecar per component) rather than expressing it in registry.json itself.

## 5. Can one registry aggregate multiple upstream sources?

Yes, two independent mechanisms confirmed via docs:

- **`include`** in `registry.json` composes one registry out of multiple `registry.json` files (docs: https://ui.shadcn.com/docs/registry/registry-json).
- **Namespaces** in the *consumer's* `components.json` let a single project pull from several distinct registries at once, each under its own `@name` prefix and URL template — including mixing public registries (`@shadcn`, `@v0`), third-party registries (`@acme`), and authenticated private ones (`@private`) in the same install command:
  ```
  pnpm dlx shadcn@latest add @v0/dashboard @acme/button @shadcn/card
  ```
  (https://ui.shadcn.com/docs/registry/namespace)

So aggregation is supported at both ends: a registry can be composed from multiple JSON files, and a consuming project can pull from multiple independent registries side by side. Nothing in the docs suggests a registry can transparently *re-host/proxy* another registry's items under unified metadata — namespacing keeps sources visibly distinct (you always know which `@namespace` an item came from), it doesn't merge them into one flattened catalog with unified categorization. If your Blueprint's Registry wants "one flat curated list regardless of upstream," you'd build that flattening/curation layer yourselves on top of namespacing, not get it for free.

## 6. vgpu.sh

**This is not a component/animation distribution site.** It is **Vercel Labs' WebGPU library** (https://github.com/vercel-labs/vgpu, live docs at https://vgpu.sh/), described as "the WebGPU library, designed for agents" — a small, composable API for WebGPU shaders, 3D scenes, GPU tensors, and math visualization, built to run headless in Node/CI so coding agents can render and verify shaders without a browser or GPU.

- **Distributes:** a WebGPU/WGSL runtime library + CLI (docs, shader-check, doctor, Dawn/software-renderer setup) + WGSL utility modules (math, color, sampling, noise, hash) — not UI components in the shadcn sense, and not "animations" as a curated gallery either (the "animations" that surface in search are example shader demos, e.g. a raymarched Sierpiński tetrahedron, used to showcase the library).
- **License:** MIT (https://github.com/vercel-labs/vgpu/blob/main/LICENSE).
- **Distribution mechanism:** standard npm package (`npm install vgpu` / `npx vgpu`), not the shadcn registry format at all. It has its own MCP server and CLI, unrelated to `registry.json`/`registry-item.json`.

**Flag for the ticket author:** if the intent was to research a component/animation *registry* comparable to shadcn (e.g. an "shadcn-for-animations" style project), vgpu.sh is not that — it's a graphics/compute library. Worth double-checking whether a different URL was intended (possibly confused with an animation-registry project with a similar-sounding name). I did not find any UI-component or shadcn-registry-format connection for vgpu.sh in search results.

## Recommendation

**(c) — something in between.** Borrow the copy-in distribution model and the *shape* of `registry-item.json` (files + deps + cssVars as a transport format), but don't adopt the shadcn CLI or its full registry protocol wholesale, and plan a sidecar for the metadata the schema can't express.

Reasoning:

- **What's genuinely worth taking:** the copy-in philosophy (source vendored, not npm-installed) is exactly shadcn's core insight and it's now a de facto standard — multiple ecosystems (shadcn-svelte, shadcn-vue, baseui-cn, Ruixen) have converged on the same `registry.json`/`registry-item.json` shape. Riding that convention costs little and buys you compatibility with `registry.directory`, the `shadcn` CLI's `add` command, and any tooling (including AI agents, which increasingly know this format) that already understands it. Base UI is no longer excluded — as of Jan 2026 it's a first-class option both officially and in community registries, so there's no compatibility tax on your Base UI choice.
- **What's a poor fit:** the schema has no field for "why this component, why this styling" — the exact thing your Blueprint is trying to teach agents. If you adopt the schema as-is, that reasoning either gets crammed into `description`/`docs` (unstructured, not machine-actionable) or lives in a totally separate file that the shadcn CLI knows nothing about and won't help you keep in sync. You'd be maintaining a parallel system anyway.
- **The CLI itself is a bigger commitment than the format.** Adopting `npx shadcn add` wholesale ties you to shadcn's namespace/auth/URL-template conventions and its release cadence, for a benefit (private-registry hosting, multi-source aggregation) you may not need if the Blueprint is one curated, versioned repo rather than a live multi-tenant registry service. A private HTTP registry with bearer-token auth is real infrastructure to stand up and maintain for what might just be "copy files from this git repo."
- **Concrete proposal:** define your own registry-item-like record (a superset of shadcn's shape — `files`, `dependencies`, `cssVars` — plus your own `rationale`, `usedFor`, `stylingDecisions` fields) as a first-party concept in your Registry, write your own small resolver/copier script instead of depending on the shadcn CLI, but keep your file shape close enough to `registry-item.json` that a straight subset of it *could* be fed to the real CLI or published as an actual namespace later if you ever want interop. That gets you the proven distribution pattern and future-compat without inheriting a schema that structurally can't hold the thing you actually care about (the "taste" rationale).

## Sources

- https://ui.shadcn.com/docs/registry/registry-json
- https://ui.shadcn.com/docs/registry/registry-item-json
- https://ui.shadcn.com/docs/registry/authentication
- https://ui.shadcn.com/docs/registry/namespace
- https://ui.shadcn.com/docs/registry (introduction)
- https://ui.shadcn.com/docs/changelog/2026-01-base-ui
- https://www.baseui-cn.com/
- https://ruixen.com/base-ui-shadcn
- https://github.com/vercel-labs/vgpu
- https://github.com/vercel-labs/vgpu/blob/main/LICENSE
- https://vgpu.sh/
