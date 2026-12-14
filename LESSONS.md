# Lessons

Where each rule came from. Add a line when a rule is added; a rule with no source is a guess.

| Rule | Skill | Source |
|---|---|---|
| Soft delete reaches every reader; references carry `deletedAt` | `db:design`, `qa:plan` | Praja, Database Peraturan test report, 2026-12-14 (B1, N5) |
| One shared active-row filter on every read | `db:design` | Praja `docs/adr/subjek-soft-delete.md`; paged list missed it, PR #72 merge note |
| Versioned rows close `valid_to` and insert; imports only add | `db:design` | Praja `docs/process/handoff.md` |
| Audit tables: revoke UPDATE and DELETE, test 42501 | `db:design` | MemoryOS commit 697e682 |
| Purge or supersede creates no duplicates | `db:design` | MemoryOS commits 7df3ab3, 5d310bc |
| Validate fixed vector width | `db:design` | MemoryOS ADR 0003 |
| Regenerate the client after a schema change | `db:design` | Praja staging deploy, stale Prisma client |
| Permission on every handler; client bundles are public | `backend:code` | Praja `docs/adr/panel-client-guards.md` |
| Events before polling, reconcile as backstop | `backend:code` | Praja live stream item 4 to 7 (5 s polling replaced); CodeOS Source Control watcher |
| Write down side effects of endpoints | `backend:code`, `qa:e2e` | Praja, sdkserver status force-login kicks the stream bridge |
| Exit 0 is not success; check output | `backend:code` | Praja `docs/adr/ht-evidence-selection.md`, commit 9f57cd8 |
| 409 for races, 202 for running work, per-user caps | `backend:code` | Praja commits 3686986, beb5ae1 |
| In-memory state means one process | `backend:code` | Praja PR #63 review |
| SSE through proxies needs no-buffer headers | `backend:code` | Praja commit 5fd042f |
| Server-side fetch to `request.url` behind a proxy loses cookies | `backend:code` | Praja `docs/adr/panel-client-guards.md` |
| Listen on loopback by default | `backend:code` | MemoryOS commit 697e682 |
| `git --no-optional-locks` for reads | `backend:code` | CodeOS commit bc3e044 |
| Review the finished diff in a fresh context | `backend:code` | Praja `docs/adr/laporan-evidence-submission.md` (SSRF, unbounded memory) |
| Done means the outcome works, not a changed error | `backend:code` | Release 1.1014.1 shipped after `WithEndpointURL` changed only the error |
| Live views update in place | `frontend:code` | FleetOS web console, 2026-12-10 |
| Unchanged query key sends no request | `frontend:code` | Praja `docs/adr/laporan-evidence-submission.md` |
| Failure shown next to the button | `frontend:code` | Praja Kartu Kuning download, commit 0da86ba |
| Pager stays on screen; filter resets to page 1 | `frontend:code`, `qa:plan` | Praja commit e2c94e8; Database Peraturan U9b, U15c |
| Server-only modules out of the client graph | `frontend:code` | Praja `CLAUDE.md` |
| Taste: three questions before showing | `frontend:taste` | CodeOS Attention pane demo, 2026-12-13 |
| Cards, spacing, no ALL CAPS, words over symbols, no footer hints | `frontend:taste` | AgentOS TUI reviews, claude-mod card style |
| Hover fills, inputs keep normal height | `frontend:taste` | MemoryOS commits d13fa90, 673f1c9 |
| UI disables what the server refuses, on every sibling page | `qa:plan` | Praja Database Peraturan B2 |
| Role grants exist before access tests | `qa:plan`, `qa:e2e` | Praja Database Peraturan (member role had 0 permissions) |
| Check the deployed commit first | `qa:e2e` | Praja staging praja-mobile-be 3 merges behind main, 2026-12-07 |
| Never create undeletable data on shared staging | `qa:e2e` | Praja watchlist detection left on staging, 2026-12-07 |
| `_test` database names, no reset commands | `qa:e2e` | Praja `CLAUDE.md` |
| Empty model keys in the test env | `qa:e2e` | Praja `CLAUDE.md` |
| Wait for `networkidle` before typing | `qa:e2e` | Praja `CLAUDE.md` |
| Reset clears every table | `qa:e2e` | Praja commit c355ca1 |
| Planner tests need seeded rows | `qa:e2e` | Praja commit 7a0b4fc |
| Parallel slots with own DB, production build | `qa:e2e` | Praja commit 9b8e7e1 (8.1 min to 1.6 min) |
| Bind port 0 | `qa:e2e` | FleetOS commit 8c6e373 |
| Stop by PID only, never `pkill -f` | `qa:e2e` | FleetOS `CLAUDE.md` (real daemon killed) |
| Stop test daemons from a drop guard | `qa:e2e` | FleetOS commit dfea7f1 |
| A test round ends with every finding fixed | `qa:round` | Praja Database Peraturan, 2026-12-14 (stopped after the report) |
| PR body from the diff, four sections, RFC 7230 API spec | `pr:describe` | Praja `pr` skill |
| Annotated screenshots from a real run, looked at | `proof:screenshot` | Praja `pr` skill; commit 8c42292 |
| Keep base screenshots for untouched screens | `proof:screenshot` | Praja commit 3ab681d |
| Test-scenario doc shape with "Not covered" | `proof:screenshot` | Praja `docs/test-scenario/praja-lapor-stream-recording.md` |
| One video per role | `proof:video` | Praja Database Peraturan videos |
| Labels must not cover page text or other boxes | `proof:screenshot` | SkillOS first test of `annotate.mjs`, 2026-12-14 |
| No version in plugin.json | repo | CodeOS skills as a marketplace; claude-mod needed a bump per change |

## From 168 user corrections in Praja sessions (2026-11-12 to 2026-12-14)

Counts are approximate; corrections were grouped by hand.

| Rule | Skill | Times | Example |
|---|---|---|---|
| Do it after approval, do not ask again | `dev:develop` | ~12 | "dont keep asking", "why keep me babysit you?" |
| Plan holds every detail already given; no A or B | `dev:develop` | ~8 | "you keep losing the detail", "why you give me a or b?" |
| Short reports, one diagram per item | `dev:report` | ~8 | "stop just throwing bunch of long text", "not story, but the topology" |
| Correct design, never "overkill", never a workaround | `backend:code`, `dev:develop` | ~7 | "no hacky hacky", "dont say WebRTC overkill" |
| Claims checked now, otherwise unverified | `dev:report` | ~6 | "no you lie", "check github?" |
| Live demo at human speed | `proof:demo` | ~5 | "show it in front of my eyes", "visible to me, in human speed" |
| Change only what was asked | `dev:develop` | ~4 | "i tell you to pull dev, why suddenly you do many code changes?" |
| Panes in the project's session, one at a time | `agent:delegate` | ~4 | pane opened in the wrong Rex session, 2026-11-30 |
| Restore screenshot churn in untouched features | `git:commit`, `proof:screenshot` | ~4 | workers told 4 times, 2026-11-29 and 30 |
| No mocks when real services are provided | `qa:e2e`, `proof:demo` | 3 | "no mocking please, i've provided all the local server" |
| Fresh start covers every repo and sibling session | `git:fresh-start` | 3 | "why your sibling not back to main?" |
| Workers wait for their own test runs | `agent:delegate` | 3 | workers w3, w15, w6, 2026-11-30 |
| Read the orchestration skill, pick tiers with a reason | `agent:delegate` | 2 | "so ignoring skill?" |
| Worker scratch in the worktree, not /tmp | `agent:delegate` | 2 | 2026-11-29 and 30 |
| Pickers are one modal on master data | `frontend:code`, `db:design` | 1+ | "you done this multiple times, boss dont like it" |
| Slow e2e is a defect | `qa:e2e` | 1 | "7 to 8 minutes, why so long? improve it" |
| Read secrets on the server, never into context | `ops:deploy` | 1 | 2026-11-27 |
| Test repo CI runs for a reason | `qa:e2e` | 1 | "this is the automation repo not the main repo" |
| Close open PRs before experimenting again | `git:fresh-start` | 1 | 2026-11-12 |

## From Praja docs and git history (second pass)

| Rule | Skill | Source |
|---|---|---|
| Partial unique index breaks upsert (42P10) | `db:design` | praja-ai `docs/wiki/database-peraturan.md:201` |
| Generator drops HNSW indexes; read migrations | `db:design` | `database-peraturan.md:200` |
| Content-hash keys go stale on other fields | `db:design` | `database-peraturan.md:208` |
| Future-dated version is live on approval | `db:design` | `docs/wiki/crud-peraturan.md:98` |
| Escape LIKE wildcards | `db:design` | `docs/adr/shared-form-components.md` #8 |
| Restart dev server after client regenerate | `db:design` | praja-ai `CLAUDE.md:71` |
| Row locks for read-modify-write; `+= await` loses updates | `backend:code` | commits 3243ec9, 92a9850 |
| Worker leases, LISTEN/NOTIFY, resume after restart | `backend:code` | `docs/adr/praja-lapor-long-media.md` |
| Limit media by duration; abort signals; per-user limits | `backend:code` | praja-lapor-live-transcript ADR #6; 174fdca |
| Purpose-bound signed tokens for proxies | `backend:code` | praja-ai `CLAUDE.md:49` |
| Base path for raw `/api/` URLs | `backend:code` | `docs/wiki/base-path.md:48` |
| Proxy trust for rate limiters | `backend:code` | praja-automation-test `README.md:107` |
| Never trust client MIME type | `backend:code` | praja-wiki `reports/2026-11-11-SUMMARY.md:38` |
| Stop work on leaving a screen; drop stale answers | `frontend:code` | commits 19e85fa, ede1e76, bb5a29d |
| Send only what the server needs (WAF 403) | `frontend:code`, `integrate:llm` | commit 2efe8f2 |
| Browser codecs, corrupt frames, playbackRate catch-up | `frontend:code` | 307d1fb; praja-wiki `reports/2026-11-12-t1-stream-drops.md` |
| `capture` ignored on desktop | `frontend:code` | `task/06-pelacakan-wajah-camera.md` |
| Portal popups outside dialogs | `qa:e2e` | `docs/wiki/shared-form-components.md:58` |
| Cleanup per scenario, rate limit, masked secrets | `qa:e2e` | praja-automation-test `README.md:27` |
| Presigned URLs expire | `qa:e2e`, `integrate:external` | `docs/wiki/ambil-laporan-petugas.md:71` |
| A "wip" commit emptied a file; logs held tokens | `git:commit` | praja-stream-bridge d16b3dc |
| API meaning from live responses (200 on failure, WIB as UTC) | `integrate:external` | praja-ai `CLAUDE.md:49`; `task/07` |
| One login per account; cooldown; generations | `integrate:external` | 4326cef, 8fd7e24; `task/04`, `task/05` |
| Fail fast on unknown codes | `integrate:external` | 753cb06 |
| Use the node the server returns | `integrate:external` | c20dc6a, c5278a2 |
| WebRTC public IP and MTU | `integrate:external` | 27bf084, 0995347, 7e1b372 |
| Probe after model change; lower reasoning on timeout | `integrate:llm` | praja-ai `CLAUDE.md:74` |
| Calibrate thresholds on the real model | `integrate:llm` | `docs/wiki/praja-hukum-retrieval.md:79` |
| Prompt wording leaks into output | `integrate:llm` | `task/07-nms-media-pipeline-research.md:79` |
| Collapse ASR echoes in silence | `integrate:llm` | fb3282e |
| Clean pinned build (dirty binary ran behind main) | `ops:deploy` | praja-wiki `wiki/deployment.md:165` |
| pm2 keeps old Node; delete and start | `ops:deploy` | praja-ai `docs/deployment.md:170` |
| Env, nginx limits, migrations, env backup per deploy | `ops:deploy` | `task/01` |
| Pre-deploy dump named by commit | `ops:deploy` | staging deploy of a85d7c2, 2026-12-02 |
| One fresh worker per slice | `agent:delegate` | ComOS night 2026-11-30 ($15.32 of $25.92 in one session) |
