---
name: round
description: Run a full test round that ends with every finding fixed, not only reported: findings with evidence, a fix and a failing-first test for each, the updated report, and the checklist updated with any new kind of miss. Use when asked for a manual test, a test round, an end-to-end test of a feature, a QA pass or a test report.
---

# qa:round

A report alone is not a finished test round. A round hands back all four parts below, in one task, without waiting to be asked again.

## Steps

1. Make the report folder: `sh <this skill folder>/scripts/new-round.sh <folder> "<feature>"`. It writes `REPORT.md` from `references/report.md` and makes `screenshots/` and `videos/`. Keep the test scripts in the same folder so the run can be repeated.
2. Plan the checks with `qa:plan`. Run them with `qa:e2e`, with evidence from `proof:screenshot` and `proof:video`.
3. **Findings.** Each with steps, what was seen, what was expected, evidence, and the cause when it was read in code (say when it was not). Sort into bugs, not aligned with the guide or the feature, and guide errors.
4. **Fixes.** One `fix/` branch for the round. Each finding gets a fix and a test that fails before the fix: an integration test for a server rule, a browser test for UI. A guide error is fixed in the guide, not in the code.
5. **Report updated** with what was fixed, where (commit), and the test results after the fixes.
6. **Checklist updated.** Any finding that is a new kind of miss becomes a line in the project's checklist (or in `qa:plan` when it applies to every project), so the next feature does not repeat it.

## Adjacent

- `qa:plan`: load it at step 2 and step 6, for the checklist to test against and to extend.
- `qa:e2e`: load it at step 2, to run safely against real services.
- `proof:screenshot` and `proof:video`: load them at step 2, for evidence of each finding.
- `backend:code` and `frontend:code`: load them at step 4, for the rules the fixes follow.
