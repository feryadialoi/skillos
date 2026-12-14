---
name: develop
description: Take a feature or fix from request to done, where most past mistakes happened, by reading the task again, stating what it means and what done looks like, a plan that holds every detail already given, approval, then doing the work without asking again and changing only what was asked. Keeps a plan, a decision record and a wiki page per feature. Use when asked to build, change or fix something non-trivial, or to plan a task.
---

# dev:develop

The most common failures were not bad code. They were: building the wrong reading of the task, plans that lost details the user had already given, asking again about something already decided, and changes nobody asked for. This skill is the order of work that prevents them.

## 1. Understand

1. Read the task text again, in full, and every source it points to (task file, target design, earlier messages). Read the code it touches and its neighbors. Recall what memory already knows about the area.
2. Write down, in two to five lines:
   - **What it means**: the intent behind the words, checked against the target design when one exists. A test page made to work is not the same as the feature the design sketches.
   - **Done looks like**: what the user will see working, and how it will be checked.
   - **Not in scope**.
3. If a real question is left, ask it once, short, all questions together. Do not ask what the task text, the code or the design already answers.

## 2. Plan

1. Write the plan to `.planning/<feature>.md` from `references/plan.md`.
2. Before showing it, go through the task text line by line and tick each detail in the plan: components, data, pages, rules, every item the user named before. A plan that drops one is not ready. ("You keep losing the detail" came up again and again.)
3. Recommend one design, the correct one. Do not hand back A or B when the instruction is clear. Never call the proper design overkill, and never propose a workaround as the plan.
4. Record each real decision in `docs/adr/<feature>.md` from `references/adr.md`.
5. Show the plan and wait for approval. No code before it.

## 3. Do

1. After approval, carry it out without asking again. Questions that the plan or the instruction already settles are not questions. If you have the access (a pane, a server, a browser), use it; do not tell the user to do it.
2. Change only what was asked. "Pull dev" means pull. A fix does not add a menu item. No refactor or clean-up of code nobody asked to touch.
3. Tick a plan step only after it is done and checked. Add a dated note for each deviation, and an ADR entry for each new decision.
4. Stop only for a real blocker: something destructive or irreversible, missing access, or a safety issue. Then ask once, in one line.

## 4. Finish

1. Tests for every behavior in the plan, run with the project's real commands. Failures reported with the output.
2. Read the diff for duplicated logic, debug leftovers and unasked changes.
3. Show it working live (`proof:demo`), then write the wiki page from `references/wiki.md` so it matches what was built, and add it to `docs/wiki/INDEX.md`.
4. Report with `dev:report`.

`.planning/` is working notes and is not committed. The lasting record is `docs/adr` and `docs/wiki`.

## Adjacent

- `dev:report`: load it for every report to the user, including the plan summary.
- `qa:plan`: load it in step 2 when the feature creates, edits, lists or deletes records, for acceptance criteria.
- `backend:code` and `frontend:code`: load them in step 3 for the code rules.
- `db:design`: load it in step 2 when the feature touches the schema.
- `git:commit`: load it before each commit.
- `proof:demo`: load it in step 4 to show the work live.
- `agent:delegate`: load it when plan steps run in parallel workers.
