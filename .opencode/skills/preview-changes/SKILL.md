---
name: Preview Changes
description: Preview proposed code changes inline in chat and implement nothing until the user explicitly approves. Use when the user asks to see changes before they are written, requests a preview or dry run of edits, or wants approval gating before files are modified.
---

# Preview Changes

Present the complete proposed change set **inside the chat** and stop. Do not write,
edit, delete, move, or generate any project file until the user explicitly approves
that preview.

## When this skill applies

- The user asks to "preview", "show me the changes first", "dry run", "propose",
  or "don't write anything yet".
- The user wants to review a diff or file content before it lands on disk.
- A previous step was previewed and the user is approving, rejecting, or revising it.

If the user explicitly says to apply changes directly or skip the preview, this
skill does not apply — do the work normally.

## Preview phase (no writes)

Investigate as much as needed, but stay read-only:

Allowed:
- Read files, search the codebase, inspect git history and diffs.
- Run read-only commands (`git status`, `git diff`, `git log`, type checks or
  tests that do not modify tracked files).

Forbidden while previewing:
- `edit` / `write` / file deletion / renames / moves.
- Applying patches, installs, code generation, migrations, or formatters that
  touch files.
- `git add`, `commit`, `checkout`, `stash`, or any state-changing git command.
- Scratch or temporary files — the preview lives in the chat, nowhere else.

If a command might write to disk, do not run it during the preview.

## What the preview must contain

Render a review that is complete enough to approve without guessing:

1. **Summary** — one line on what the change does, then a table of files with
   `added` / `modified` / `deleted` and a short reason each.
2. **Per-file changes** — one fenced block per file, with the relative path and
   language as the fence info. Use unified diff for edits:
   ```diff
   --- a/src/app/page.tsx
   +++ b/src/app/page.tsx
   @@ ...
   ```
   Show enough context that the change can be judged, including surrounding lines.
3. **New files** — the complete file content, not an outline or "as discussed".
4. **Deleted or renamed files** — call these out explicitly and state what replaces
   them.
5. **Follow-up steps** — commands to run after approval (build, lint, migrations,
   installs) and how the result will be verified.
6. **Risks and assumptions** — anything uncertain, plus questions that affect the
   implementation.

Never hide part of the change behind "the rest stays the same" unless it genuinely
does; if the preview would be enormous, split it into logical batches (one file or
one component per batch) and ask for approval batch by batch.

## Approval gate

Stop after the preview and ask for a decision. When the question tool is available,
use it with clear options:

- **Approve** — implement exactly what was previewed.
- **Request changes** — revise the preview.
- **Cancel** — stop with no writes.

Approval rules:
- Only explicit approval counts: "approved", "yes, apply", "go ahead", selecting
  Approve. A vague "looks good" or "ok" gets one short confirmation question.
- Approval covers **only** the displayed preview. Any new scope, extra file, or
  different approach needs a new preview and a new approval.
- If the user requests changes, show the revised diff (or just the changed sections
  plus a note that the rest is unchanged) and ask again.
- On cancel, make no changes and summarize the current state.

## Implementation phase (after approval)

- Apply exactly the approved change set with the normal file tools.
- If the code no longer matches the preview, or an approved step cannot be applied
  as shown, stop and re-preview that piece instead of improvising.
- Run the follow-up verification that was listed in the preview.
- Report what changed, any deviation from the preview, and the verification results.

## Example preview skeleton

````markdown
### Summary
Adds an empty-state message to the dashboard table.

| File | Change | Why |
| --- | --- | --- |
| `src/app/dashboard/page.tsx` | modified | Render a message when there are no rows |
| `src/components/empty-state.tsx` | added | Reusable empty state |

### `src/app/dashboard/page.tsx`
```diff
@@ -18,6 +18,10 @@ export default function Page() {
-  return <Table rows={rows} />
+  if (rows.length === 0) {
+    return <EmptyState title="No records yet" />
+  }
+  return <Table rows={rows} />
 }
```

### `src/components/empty-state.tsx` (new)
```tsx
export function EmptyState({ title }: { title: string }) {
  ...
}
```

### After approval
`npm run lint && npm run build`

### Risks
None — the new component is not used elsewhere yet.
````
