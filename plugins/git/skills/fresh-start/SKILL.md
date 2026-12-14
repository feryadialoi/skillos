---
name: fresh-start
description: Bring every repo of a workspace, and every sibling agent session working in it, back to a known clean baseline (the default branch, fetched, no leftover edits) before new work or after repeated failures. Use when the user says fresh start, start clean, reset to main or dev, or before experimenting again after several failed attempts.
---

# git:fresh-start

"Fresh start" means **every** repo in the workspace and **every** sibling session, not only the one you are in. "Why your sibling not back to main? I told you already start fresh" came up three times in one day.

## Steps

1. See the state of all repos:

   ```sh
   sh <this skill folder>/scripts/repos-status.sh <workspace folder>
   ```

   It prints branch, uncommitted files, unpushed commits and whether each repo is on its default branch. Read-only.
2. For each repo not clean and on its default branch, list what would be lost: uncommitted files and unpushed commits. **Never discard work silently.** Show the list and ask once which to keep (commit to a branch, or discard).
3. Then, per repo: `git fetch origin`, switch to the default branch (or the base the user named, such as `dev`), fast-forward to `origin/<base>`.
4. Tell every sibling session or worker to do the same, through FleetOS, and check their state afterwards rather than trusting the reply.
5. When the user asks to close open PRs before experimenting, list them first (`gh pr list --author @me`) and close only those.
6. Run `repos-status.sh` again and show the table. Done is every row on its base with 0 dirty and 0 ahead.

Never move uncommitted changes across branches with stash, checkout and pop. Ask how to carry them instead.

## Adjacent

- `agent:delegate`: load it to reach sibling sessions and workers.
- `git:commit`: load it when kept work must be committed to a branch first.
