---
name: delegate
description: Hand work to other agents or workers (FleetOS, sub-agents, worktree workers) so it comes back done, checked and affordable, with the right model tier per worker, a fresh worker per slice, a self-contained prompt, workers that wait for their own test runs, panes in the project's session, and results checked instead of trusted. Use when splitting work across workers or agents, spawning or dispatching a worker, or supervising parallel work.
---

# agent:delegate

## Before spawning

1. Read the orchestration tool's own skill first (FleetOS). Pick each worker's model tier from its table and say why: the strongest model for design and review, a standard one for implementation, a fast one for test runs and log reads.
2. **One fresh worker per slice.** One worker that carried two slices in one growing session cost $15.32 of a $25.92 night.
3. Split only steps that touch different files and do not need each other's output. Never two workers on one file.

## The prompt

A worker knows only its prompt. Each prompt has:
- the goal and what done looks like, with the check that proves it;
- the branch, worktree and files it owns, and what it must not touch;
- the conventions (link the repo's CLAUDE.md and the relevant SkillOS skills by name);
- where panes go: the exact Rex session and anchor block of the project (`rex split -s <session> -b <block> --focus=false --keep-open`). A bare split lands in whatever session has focus. Never rename a Rex session;
- scratch files inside the worktree (`.planning/spikes/`), not `/tmp`, so every command does not need approval;
- **wait in the foreground for any test run it starts, and report the final result.** A worker that ends its turn while its tests run reports nothing true;
- commit early on its branch, so a usage limit does not lose the work;
- what to report: commit, test command and counts, anything unverified, and a `NOT DONE: <why>` line when it is not done.

## While they run

- Messages to workers go through FleetOS (`fleetos_send`, `fleetos_ask`), not the host's own message tool.
- Panes: one per task, closed after its result is read. Exited panes left open flood the screen. Look for panes the user already opened before asking for access.

## When they finish

- Check each result yourself: read the diff, run the tests once on the merged result, open the screenshots. A worker's "done" is a claim.
- Review fixes go back to the branch that owns the code; stacked branches are rebased bottom to top.
- Finished work goes to the user for review (CodeOS review handoff), not merged by a worker.

## Adjacent

- `git:stack`: load it when worker branches stack on each other.
- `git:fresh-start`: load it to bring every worker back to a clean base.
- `dev:report`: load it for the summary of what the workers did.
- `codeos:codeos-review-handoff`: load it to hand the finished work over for review.
