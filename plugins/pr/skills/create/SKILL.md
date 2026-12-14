---
name: create
description: Open a pull request, only when the user explicitly says to create or open one. Checks the branch, base and push state, has the title and body written and proofread, shows them, then opens the PR with gh. Use when the user says "create a PR", "open a PR" or "raise a PR".
---

# pr:create

## When

Only when the user explicitly says to create or open a PR. Never as a helpful next step after a commit or push. Drafting the text alone is `pr:describe`, and that can happen any time.

## Steps

1. `git branch --show-current`. The head must be a work branch, never `main`, `master` or `dev`.
2. Base branch: the one the user named, else the one the repo's history merges into (`git log --merges --oneline -10`). Ask in one line if it is still not clear.
3. Is the branch pushed and up to date (`collect.mjs` reports `pushed`)? If not, ask before pushing. One push is one decision; never push other branches or repos along with it.
4. Write the title and body with `pr:describe`, which runs `pr:proof`.
5. Show the title and body and wait for approval.
6. Open it: `gh pr create --base <base> --head <branch> --title "<title>" --body-file <file>`.
7. Return the PR URL.

Do not add reviewers or labels, and never merge, unless the user asks.

## Adjacent

- `pr:describe`: load it at step 4, to write the title and body.
- `pr:proof`: load it when the text was edited after `pr:describe` ran it.
