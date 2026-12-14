---
name: deploy
description: Deploy an app to a server safely, from a clean pinned commit, with a database and env backup first, migrations, client regeneration, a process restart that really loads the new code, and a smoke test, plus deploy steps someone else can follow. Use when asked to deploy, update staging or production, restart a service with new code, or write deploy steps for another person's server.
---

# ops:deploy

## Before

1. Read what the server runs now, on the server: `git rev-parse HEAD` in its checkout, or the running binary's version. Never assume it matches main. A staging host once ran three merges behind.
2. Run the preflight in a clean local checkout of the target:

   ```sh
   node <this skill folder>/scripts/preflight.mjs <deployed-commit> <target>
   ```

   It lists the commits, migrations to apply, schema change, env keys added to example files and dependency changes, and fails on a dirty tree or a server commit that is not in the target.
3. Build from a clean, pinned commit only. One binary once ran a dirty tree (`vcs.modified=true`) that was behind main.
4. Back up first, on the server: a database dump named with the commit it was taken before (`~/backups/<app>-before-<commit>.dump`), and a copy of the env file (`.env.production.bak-<date>`).
5. New env keys: set them before the restart. Secrets are read or copied on the server, never pasted into the conversation or printed into the agent's context.
6. Check proxy limits the change needs (nginx `client_max_body_size` for uploads, timeouts and buffering for streams).

## Deploy

1. Fetch and check out the target commit. Install with the frozen lockfile.
2. Apply migrations with the deploy command, then regenerate the database client. A build does not regenerate it, and skipping it leaves a stale client.
3. Build.
4. Restart so the new code is loaded. pm2 keeps the old Node binary through `restart`: use `pm2 delete` then `pm2 start` when Node changed, and `--update-env` when env changed. In a non-interactive SSH shell, load nvm first.
5. Temporary config changes get a backup and a written undo line ("undo: delete the SDKSERVER_* lines and restart").

## After

1. Smoke test the changed paths for real: the endpoints with their status codes, the pages with no console errors, a migration's new columns in use.
2. Check the logs for new errors for a few minutes.
3. Report: from and to commit, migrations applied, backup path, smoke test result, anything left behind.

## Deploy steps for someone else

When another person deploys (a boss's production box), write numbered steps they can run without asking: commit, env keys with what each does (no values), migrations, build, restart, how to check it works, how to roll back.

## Adjacent

- `db:design`: load it when the deploy applies migrations, for the rollback note.
- `qa:e2e`: load it for the smoke test against the deployed host.
- `dev:report`: load it for the deploy report.
