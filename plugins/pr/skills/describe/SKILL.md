---
name: describe
description: Write a pull request title and body from the actual diff, with Summary (annotated screenshots for UI changes), API spec in RFC 7230 form, Database changes and Test result. Use when asked to write, draft or update a PR description or PR title, and from pr:create before a PR is opened.
---

# pr:describe

Write from what changed, not from the plan or from memory. The diff and the test output are the only sources.

## Steps

1. Collect the facts: `node <this skill folder>/scripts/collect.mjs <base> > /tmp/pr-facts.json` inside the repo. Base is the branch the PR goes into (ask if it is not clear; never guess `main` for a repo that merges into `dev`).
2. Read the whole diff (`git diff <base>...HEAD`) and the commit list. The facts file says which sections need proof (`needs`); the diff says what to write.
3. Write the title: one line, under 72 characters, no period, says what the change does (`Show kasus as view only on Subjek Pantauan`). No ticket prefix unless the repo's history uses one.
4. Write the body with the four sections below, in this order, each as `## <name>`.
5. Run `pr:proof` on the title and body. Fix what it reports before showing anything.
6. Show the title and body to the user.

## Body

### `## Summary`

One short paragraph: what it is, why it is needed, the approach. No file-by-file list.

When `needs.screenshots` is true, add annotated screenshots under the paragraph, one per step of the flow, each with its numbered caption. Take them with `proof:screenshot`. A plain screenshot does not count.

### `## API spec`

Every endpoint added or changed, in the form in `references/api-spec-rfc7230.md`, with every response it can return. Otherwise `No API changes`.

### `## Database changes`

Tables, columns, indexes and constraints added or changed, and the migration file name. Say whether it is destructive, whether it needs a backfill, and how to roll back. Otherwise `None`.

### `## Test result`

What was run and what happened: the command in backticks, pass and fail counts, the date from `date`. Name every failed or skipped test with the reason, and say what was not tested. Never write a result you did not see; run the tests or quote the run you just did.

## Rules

- Facts only. Anything not checked is written as unverified.
- No em or en dash, no secrets, no tool or AI attribution.

## Adjacent

- `pr:proof`: load it when the title and body are written, always, before showing them.
- `proof:screenshot`: load it when UI files changed, for the Summary screenshots.
- `db:design`: load it when migrations changed, for what the Database changes section must state.
