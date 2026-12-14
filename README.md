# SkillOS

Agent skills built from lessons in FleetOS, MemoryOS, CodeOS and Praja. Small skills that each do one job, grouped in namespaces, that name the skill to use next and the skills next to them, with scripts where the result must be exact.

| Namespace | Skills |
|---|---|
| `db` | `db:design` |
| `backend` | `backend:code` |
| `frontend` | `frontend:code`, `frontend:taste` |
| `qa` | `qa:plan`, `qa:e2e`, `qa:round` |
| `pr` | `pr:create`, `pr:describe`, `pr:proof` |
| `proof` | `proof:screenshot`, `proof:video`, `proof:demo` |
| `dev` | `dev:develop`, `dev:report` |
| `git` | `git:commit`, `git:fresh-start`, `git:stack` |
| `ops` | `ops:deploy` |
| `integrate` | `integrate:external`, `integrate:llm` |
| `agent` | `agent:delegate` |

## Install

Claude Code, as a plugin marketplace (each namespace is a plugin):

```
/plugin marketplace add feryadialoi/skillos
/plugin install pr@skillos
```

Install the namespaces you want: `db`, `backend`, `frontend`, `qa`, `pr`, `proof`, `dev`, `git`, `ops`, `integrate`, `agent`. The version is the git commit, so `/plugin marketplace update skillos` picks up every change on main.

Other agents (codex, opencode, agy, pi), as flat folders:

```
./install.sh                    # into ~/.agents/skills
./install.sh --dest <folder>
```

`pr:describe` is installed as `pr-describe`, and references inside the skills are renamed to match. Reinstalling replaces only folders SkillOS installed.

## How a skill is built

```
plugins/<namespace>/skills/<skill>/
  SKILL.md        name, description, the rules, and an "## Adjacent" section
  scripts/        exact behavior: run or import by path from the skill folder
  references/     longer material the skill points to
```

- **One job per skill.** A skill names the next one in plain words ("Then run `pr:proof`") instead of copying its rules.
- **Adjacent.** Every skill ends with the skills next to it, each line an instruction: "`backend:code`: load it when a test calls an endpoint, for its contract and side effects." Lint requires the "load it" wording, because a session follows an instruction and only notes a description.
- **Scripts.** Anything that must come out the same every time (checking a PR body, annotating a screenshot) is a script, not a rule to remember. Node with no dependencies; Playwright comes from the project under test.
- **Sources.** Each rule comes from something that happened. `LESSONS.md` says where.

## Checks

```
node scripts/lint.mjs
```

Fails on: a plugin with a version or a name that is not its folder, a skill without name or description, a missing `## Adjacent`, a reference to a skill that does not exist, a script or reference path that does not exist, and any em or en dash.
