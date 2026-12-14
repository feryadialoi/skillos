---
name: e2e
description: Run end-to-end and integration tests against real services, safely: check what is deployed, isolate test data, never touch real processes or real models, and keep the runs repeatable and fast. Use when writing or running end-to-end tests, Playwright tests, integration tests, or a manual test against local or staging.
---

# qa:e2e

## Before the run

1. Check the target runs the code you think it does: the commit on the server against the branch head. A staging host three merges behind main once made a test suite fail for reasons that were not in the code.
2. Check the test accounts and role grants exist in the target database.
3. Test databases must have a name ending in `_test`; the test setup refuses anything else. Apply schema with the deploy command (`migrate deploy`), never a reset command, which also wipes data an agent has no right to wipe.
4. Model and paid API keys are set to empty in the test env file on purpose, so a test never falls back to the real key and calls the real model.
5. On a shared environment (staging), never call routes that create data the API cannot delete. Test those only with requests the server refuses. Data that can be deleted gets a cleanup registered in the same scenario. List any data a run leaves behind. A backfill or test that writes to a shared registry changes what other people see. Keep the suite under the server's rate limit, and mask secrets in reports.
6. Know each endpoint's side effects before calling it. A status endpoint that logs in with force can kick another service's session off.

## Writing the tests

- Real services, real browser. Mocks belong in unit tests, not here. When the user has provided local services, a demo or integration check never runs with a fake response or a fake model; if a real dependency is missing, say so instead of faking it.
- Popups (selects, menus, date pickers) render in a portal outside the dialog. Query them from the page, not from inside the dialog.
- Before handing data to a third party, fetch it fresh: presigned URLs expire (often after 1 h).
- Wait for the page to settle (`networkidle`) before typing: text typed before hydration is wiped.
- Reset clears every table the tests write to, so an earlier run cannot leak rows into this one.
- A test about the query planner needs seeded rows and fresh statistics. On an empty table every index costs the same.
- A server under test binds port 0 and reports the port it got. Picking a free port and binding later races.
- Parallel slots each get their own database, bucket and fake services, against a production build. That took one suite from 8.1 min to 1.6 min; parallel dev servers made each test slower.

## Running and stopping

- Start long runs in a pane the user can watch.
- Stop only processes you started, by the PID you recorded. Never `pkill -f` by name: one did, and killed the user's real daemon along with the test one.
- Use a temporary home or data folder for any daemon under test, and stop it from a guard that also runs when the test panics.
- Report failures with the output. A flaky test is named as flaky, with how often it failed, not hidden behind a rerun.
- A slow suite is a defect to fix, not a number to report.
- A test repo's CI runs when there is a reason (its own changes, a schedule, a deploy of the app it tests), not on every push to an unrelated main.
- Tests that need hardware or a live device (a radio switched on, a camera) are tagged and run on purpose, never as part of the default run.

## Adjacent

- `qa:plan`: load it before the run when there is no checklist yet, for what to check.
- `qa:round`: load it when the run is a test round, for what to hand back.
- `backend:code`: load it when a test calls an endpoint, for its contract and side effects.
- `frontend:code`: load it when a browser step depends on UI behavior (loading states, pagination).
- `proof:screenshot` and `proof:video`: load them when the run needs evidence.
