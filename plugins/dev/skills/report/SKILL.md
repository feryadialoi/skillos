---
name: report
description: Report work, findings or a plan to the user or to a team in a form that can be read once: the answer first, short plain lines, one diagram per item when structure matters, an annotated page when text fails, and every claim checked right now or marked unverified. Use for every status report, finding, plan summary, end-of-task report and team or boss update (Discord, Slack, WhatsApp).
---

# dev:report

Long text was the most repeated complaint after "stop asking": "stop just throwing bunch of long text to human", "not story, but the topology", "show the diagram per item, dont fuse". Second was claims that were not true when written: "no you lie", "check github?".

## Shape

1. **Answer first**, in one sentence.
2. Then only what changes a decision: what changed, where, status. Three or four lines for an end-of-task report.
3. **Structure is drawn, not told.** A flow, a topology or a dependency is a small diagram (ASCII box diagram or a table), one per item. Never fuse several items into one picture or one paragraph.
4. **When text still fails**, make a page with annotated screenshots (`proof:screenshot`) and send the link.
5. Numbers over adjectives: "10 connections, 12 requests", not "some pressure".
6. Plain, literal words. Name the action: add, delete, change, undo.

## Evidence

- Every claim is checked **now**, from the source: `git log` and `gh` for what is merged or pushed, the server for what is deployed, the pane or browser for what is running, the test output for counts.
- What was not checked is written as unverified or as a hypothesis, with what would confirm it. Never a guess in the voice of a fact.
- A finding says what it is based on: "read in `subjek-service.ts:120`", "seen on staging at 14:02".
- Correlation in logs is not a cause.

## Check before sending

```sh
node <this skill folder>/scripts/check-report.mjs report.md --max-lines 8
```

It fails on too many prose lines (tables and code blocks do not count), an em or en dash, dramatic wording ("smoking gun", "verdict", "blast radius"), a hedging stack, and guess words ("probably", "should be") in a sentence not marked unverified.

## Team and boss updates

- One parent message (title and one line), details in the thread or a linked page.
- Say what the reader must do, if anything, in the first line.
- Deploy steps for someone else's server are a numbered list they can follow without asking.

## Adjacent

- `proof:screenshot`: load it when text fails and the report needs an annotated page.
- `dev:develop`: load it when the report is a plan waiting for approval.
