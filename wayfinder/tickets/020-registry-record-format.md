---
id: 020
title: Registry Entry record format
labels: [wayfinder:prototype]
status: closed
assignee: juanes
blocked_by: []
---

## Direction settled

Keep the copy-in model. Beyond that, deliberately smaller than the shadcn-shaped proposal
in ticket 016:

- **Registry Entries are markdown with frontmatter**, the same shape as Rule files, so the
  whole Blueprint reads one way. The Rule format is now settled (`rules/README.md`), so its
  conventions are inherited rather than re-decided: slug filename as identity, no `id` field,
  no declared enforcement tier, prose sections under machine fields. JSON exists in shadcn's format because a CLI parses it; we
  are not building that CLI, and the highest-value field — rationale — is prose, which JSON
  holds badly.
- **Borrow shadcn field names where they fit** (`files`, `dependencies`), for one reason only:
  agents already recognise them and guess right more often. Recognition, not interop.
- **Drop subset-compatibility with `registry-item.json`.** "Stay compatible so we could publish
  later" is speculative generality — a constraint paid today for a future not yet wanted.
  Converting later is a mechanical transform.
- **No resolver or copier script** until copying by hand actually hurts. The Registry is empty
  for months under the two-use rule, and building tooling for zero entries is exactly the
  failure that killed the previous `design-system/` folder.
- **Entries reference Rules; they never restate them.** An Entry records *which* component and
  its code. A Rule records *how anything* should look or behave. Both encode taste, so without
  this line they drift and age at different rates. The only styling belonging in an Entry is
  what is specific to that component and genuinely inexpressible as a general Rule — and a
  build-up of such styling is a signal that a Rule is waiting to be written.

## Question

The concrete shape, which still needs to be judged against real Entries rather than settled
in the abstract.

Open sub-questions: whether the Blueprint needs a resolver/copier script at all or whether
an agent reading files is sufficient; whether staying subset-compatible with
`registry-item.json` is worth real constraint today for optional interop later; and how a
Registry Entry relates to the Rules that govern it, since both encode taste and duplicating
between them would rot.

Sized to be judged against two or three invented Entries rather than in the abstract.

## Resolution

Settled against a real Entry (`registry/loader/`) rather than invented ones, as this ticket
asked. Spec: [registry/README.md](../../registry/README.md). Template:
[registry/TEMPLATE.md](../../registry/TEMPLATE.md).

**Shape.** Markdown with frontmatter, one directory per Entry, directory name is the identity.
Frontmatter is `job`, `tags`, `upstream`, `upstream_url`, `upstream_ref`, `license`,
`dependencies`, `files`, `variants`. Prose sections are `## Why this one` (mandatory),
`## Variants`, `## Styling notes`, `## Rules it follows`.

**`job` is the index key** — the phrase completing "I need a ___". It names the problem, never
the implementation, and two Entries may share one. That is the point: choosing between them is
the decision the Registry exists to support. This field is what makes the Registry navigable at
design time, and it was not anticipated by this ticket's direction.

**Answers to the open sub-questions:**

- *Resolver or copier script?* Not needed, as suspected. The `files` field is an explicit
  copy-in manifest and the catalog offers copy-to-clipboard per file. Copying by hand has not
  hurt yet; revisit when it does.
- *Subset-compatibility with `registry-item.json`?* Dropped, as directed. Confirmed cheap to
  reverse — `entry.md` frontmatter is a mechanical transform away from a registry item, and
  ingesting *from* a shadcn registry turned out to need nothing but `curl`.
- *Relationship to Rules?* Entries reference, never restate. Written into the spec.

**Additions the direction did not anticipate:**

- **`license` is mandatory and must be verified from upstream source, not a marketing page.**
  beUI's own site does not state a licence on the component page; MIT was confirmed only from
  `LICENSE` in the source repo. Vendoring copies someone's work into this repo, so `NOTICE.md`
  carries the attribution and travels with the code.
- **`upstream_ref` records the exact artefact and date fetched**, so a re-vendor can be diffed
  against what was actually taken rather than against whatever upstream looks like now.
