---
name: stack
description: Work with stacked branches and PRs (one branch built on another unmerged one), with explicit bases, rebasing a stack after review fixes, merging in order, and the conflicts that always come back (wiki index, migrations, a query added by a sibling PR). Use when a branch is based on another unmerged branch, when several related PRs must merge in order, or when a merge order must be planned.
---

# git:stack

## Rules

1. **Write the stack down** in the plan and in each PR body: `#60 <- #62 <- #63`, with each PR's base branch set to the branch below it, not to `dev` or `main`.
2. **Review fixes go to the lowest branch that owns the code**, then each branch above is rebased onto it, bottom to top. A worker building on a branch must rebase onto the fixed one before opening its PR.
3. **Merge bottom to top.** After each merge, retarget the next PR's base to the main branch, then check its diff only shows its own commits.
4. **Run the full tests on the final merged tree**, not only per PR.
5. **Known conflict spots**, check them at every merge:
   - Index files every feature appends to (`docs/wiki/INDEX.md`): keep both lines.
   - Migrations: two PRs adding migrations must keep timestamp order and both apply on a fresh database.
   - A new query added by one PR that misses a rule added by another (a paged list without the soft delete filter). Write a merge note in the PR body: "whichever merges second adds the filter to X".
6. Independent PRs that touch the same files still have a merge order. Write it down before anyone merges.

Merging is the user's decision unless they said otherwise.

## Adjacent

- `git:commit`: load it for each commit on the stack.
- `pr:describe`: load it when writing each PR body, to include the stack line and merge notes.
