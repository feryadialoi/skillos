---
name: commit
description: Make a safe commit, with the branch check first, the repo's own ticket and message convention, only the files that belong to the change, and a script that stops an emptied file, a mass deletion, logs, env files or keys from being committed. Use whenever creating a branch, staging files or committing.
---

# git:commit

## Steps

1. `git branch --show-current`. On `main`, `master` or `dev`, make a work branch first (`feature/<slug>` or `fix/<slug>`, from the fresh remote base: `git fetch origin` then branch from `origin/<base>`). Committing to the protected branch itself needs the user's explicit approval each time.
2. `git log --oneline -10` in this repo, to copy its message convention and ticket pattern. Never carry a ticket number over from another repo or from the conversation.
3. Stage only files that belong to the change, by name. Never `git add -A` or `git add .`. Never stage an untracked file nobody asked for.
4. Run the check:

   ```sh
   node <this skill folder>/scripts/check-staged.mjs
   ```

   It fails on: a protected branch, nothing staged, a file staged empty, a file mostly deleted, logs, env files, keys or dumps. It lists every new file so you confirm each belongs. A "wip" commit once emptied a source file; logs once held login tokens.
5. Read `git diff --cached` yourself. Screenshots or generated files changed in features this change does not touch are restored, not committed.
6. Commit with one line in the repo's convention (`type: message` when the history uses it). No AI attribution unless the repo's history has it.

Pushing is a separate decision: only when told, one branch and one repo per instruction.

## Adjacent

- `git:stack`: load it when the branch is stacked on another unmerged branch.
- `pr:create`: load it only when the user says to open a PR.
