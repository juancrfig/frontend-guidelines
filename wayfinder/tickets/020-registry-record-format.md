---
id: 020
title: Registry Entry record format
labels: [wayfinder:prototype]
status: open
assignee:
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
