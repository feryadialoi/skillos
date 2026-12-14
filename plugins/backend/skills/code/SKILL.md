---
name: code
description: Write and change backend code (HTTP handlers, services, workers, daemons) so it is correct under real use, with permission on every handler, validation at the boundary, honest status codes, events before polling, written-down side effects, and checks that a step really succeeded. Use when building or changing an API, a service, a background job, a daemon or any server code.
---

# backend:code

## Before writing

- Read the code the change touches and its neighbors, and match them.
- Use the language server to find callers and impact before changing a function (CodeOS `context`, `refs`, `impact` when available), and edit with symbol-aware tools, not text replacement.
- Write down the decision when there is a real choice, in the project's decision record.

## Rules

1. **Permission on every handler.** Page guards and hidden buttons are for the user experience only. Every API handler checks permission itself. Anything shipped to the browser, mock data files included, is public.
2. **Validate at the boundary**: HTTP input, files, CLI arguments, third-party responses. Trust internal code after that.
3. **Status codes say what happened**: 409 when a request races another (a read racing a finish), 202 when the work is accepted and still running, 413 past a size limit, 403 for a missing permission. Cap per-user resources (open streams, uploads) and say what the cap is.
4. **Writes are safe to repeat** where a retry is possible.
5. **Events before polling.** Find what already reports the change (a callback, a webhook, a file watcher, a change stream, a process exit) and use it, with a slow reconcile loop as a backstop. A timer that checks for changes is the last option, and the reason it is the only option is written down.
6. **Side effects are written down.** If an endpoint logs in, sends, charges or kicks a session, say so next to it. A status endpoint that logged in with force once kicked another service's session off.
7. **Check that a step worked, not that it exited 0.** A child process can exit 0 and produce nothing (ffmpeg reading an mp4 with its index at the end from a pipe). Check the output; write input to a temp file when the tool needs to seek.
8. **State in process memory means one process.** If the code tracks running work in memory, say it relies on a single process, or move the state out.
9. **Streams through proxies**: send the headers that stop buffering for server-sent events, and test through the real proxy.
10. **Behind a proxy**, server-side calls back to the app use the internal address, not `request.url`, which may be the wrong scheme and lose cookies on redirect.
11. **Listen on loopback by default.** Opening to the network is an explicit setting.
12. **Read-only operations stay read-only**, for example `git --no-optional-locks status`, so a read never rewrites shared state.
13. **The UI shows the rule the server enforces.** When the server refuses an action in a known state, give the UI what it needs to disable the action with the reason.
14. **The correct design, never a workaround.** Recommend the best-practice design and build it. Never call it overkill, never ship a hack or a fixed-interval timer to save time. If the fast version must ship first, call it phase 1 honestly and name the correct design as the next step.
15. **Concurrent writes**: read-modify-write on a shared row is serialized on that row (a row lock or an atomic update). In async code, `total += await part()` loses updates that land in between.
16. **Durable background work**: claim jobs with a lease the holder renews, wake on LISTEN/NOTIFY (or the queue's own signal) with a slow poll only as fallback, and resume from what is already stored after a restart.
17. **Limit by what costs**: bound media by duration, not bytes (2 MiB of opus is 40 minutes). Pass the request's abort signal to upstream calls. Rate-limit per user, both requests in flight and a token bucket.
18. **Never trust the client's MIME type or file name.** Detect the type from the content and serve user files with a safe type and `Content-Disposition`. An `.html` file uploaded as `image/png` was once served as a page.
19. **File proxies** use signed tokens bound to the user and to one purpose (`<purpose>:v1`), so a token for one endpoint never works on another, and an allow-list of upstream hosts.
20. **Deploy paths**: when the app can run under a sub-path, every raw `/api/` URL goes through the base-path helper, or it works locally and 404s in production. The auth origin must match the port the app is served on.
21. **Behind a reverse proxy**, set the proxy trust setting, or the rate limiter sees every client as one address.
22. Smallest correct change. No refactor, no reorder, no clean-up of code nobody asked to touch. The same logic twice in a straight line is a bug or dead code.

## Before calling it done

- Run the real test command and lint, and the end-to-end path for what changed.
- Review the finished diff in a fresh context (a separate review agent or a fresh session). One such review found an SSRF hole and unbounded upload memory that the author missed.
- Done means the outcome works, not that the error message changed.

## Adjacent

- `db:design`: load it when the change touches the schema, migrations, soft delete or history.
- `qa:plan`: load it when the change creates, edits, lists or deletes records, for the checks it must pass.
- `qa:e2e`: load it when testing against real services.
- `codeos:codeos-review-handoff`: load it when the work is finished, to hand it over for review hunk by hunk.
