# Wayfinder tracker (local markdown)

No issue tracker is configured for this repo, so wayfinder defaults to local markdown.
Run `/setup-matt-pocock-skills` to move to GitHub Issues, which renders the frontier
visually.

- The map is `MAP.md`.
- Tickets are `tickets/NNN-slug.md`, each with frontmatter: `id`, `title`, `labels`,
  `status` (`open` | `closed` | `deferred`), `assignee`, `blocked_by`.
- `deferred` means consciously postponed rather than blocked: its dependencies may all be
  closed, but it should not be picked up until the condition in its body is met. It is kept
  off the frontier deliberately.
- **Claim** a ticket by setting `assignee` before doing any work.
- A ticket is **unblocked** when every id in `blocked_by` names a `closed` ticket.
- The **frontier** is the open, unblocked, unclaimed tickets.

## Queries

```sh
# every open ticket
grep -l 'status: open' tickets/*.md

# the frontier
for f in tickets/*.md; do
  grep -q 'status: open' "$f" || continue
  grep -q '^assignee: *$' "$f" || continue
  deps=$(sed -n 's/^blocked_by: \[\(.*\)\]/\1/p' "$f" | tr -d ' ')
  ok=1
  for d in ${deps//,/ }; do
    grep -q 'status: closed' tickets/${d}-*.md || ok=0
  done
  [ $ok = 1 ] && echo "$f"
done
```
