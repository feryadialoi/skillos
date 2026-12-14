---
name: plan
description: Turn a feature into test acceptance criteria with the data feature checklist (soft delete reaching every reader, the UI showing the rule the server enforces, validation across fields, pagination, menu and access per role). Use when planning tests or acceptance criteria for a feature that creates, edits, lists or deletes records, before a manual or end-to-end test, and when asked what to test.
---

# qa:plan

Every line below names a bug that already reached manual testing in a real project. Copy the checklist into the feature's plan as acceptance criteria. A line that does not apply is marked `n/a` with a reason. A line is never skipped silently.

## Data feature checklist

**Soft delete reaches every reader, not only the list.**
- [ ] Every place that shows or links to the entity hides deleted rows or marks them deleted: lists, detail pages, relation lists in both directions, pickers, and other features that reference it.
- [ ] A response that carries a reference to another entity also carries that entity's `deletedAt`, so the UI can mark it.
- [ ] A link to a deleted record opens a page that says it is deleted (and offers restore, or nothing), never a normal live page.
- [ ] Pickers never offer deleted or inactive rows. Saving an old record whose reference was deleted afterwards still works, or says why not.
- [ ] Delete blockers and restore blockers are tested in both directions.

**The UI shows the same rule the server enforces.**
- [ ] If the server refuses an action in a known state (delete with children), the button is disabled with the reason, on every page that has the action. Compare sibling pages: one entity blocked and its sibling not is the bug.
- [ ] Status text matches the state: a closed or repealed item never shows an "empty, not filled yet" message.

**Validation covers relations between fields.**
- [ ] Date pairs (start and end, valid_from and valid_to) have an order rule, or the decision record says why not.
- [ ] Normalization the server does (uppercase, strip parentheses) is written in the docs and test guide, so a tester does not expect a refusal the server never gives.

**Pagination.**
- [ ] Page past the end, page 0, page size above the max (say whether it clamps to the max or falls back to the default), and a walk of every page with no duplicate or missing id.
- [ ] Changing a filter, a search or a tab goes back to page 1.
- [ ] Child tables on detail pages: client or server paging is decided and the size limit written down.
- [ ] One pager format across the feature.

**Menu and access, per role.**
- [ ] For each role: sidebar items, direct URL to each page (a forbidden page, not a crash), buttons on detail pages, and the API refusing what the UI hides.
- [ ] Only one menu item is active on nested routes.
- [ ] The test database has the role grants the test assumes. Check before testing: an empty role makes every access test meaningless.

## Output

The checklist in the plan, each line with how it will be checked (API call, browser step, integration test) and by which role.

## Adjacent

- `db:design`: load it when the feature has soft delete, history or a migration; its rules are the source of those checklist lines.
- `backend:code`: load it when a check is a server rule, for how the server must enforce it.
- `qa:e2e`: load it to run the checks.
- `qa:round`: load it when the plan is for a test round, for what the round must hand back.
