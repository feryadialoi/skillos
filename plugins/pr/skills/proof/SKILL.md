---
name: proof
description: Proofread a pull request title and body before anyone sees it, first with a script (sections, dashes, secrets, missing screenshots, API spec or migration note for what the diff touched, test result with command, counts and date), then claim by claim against the diff and the test output. Use after writing or editing a PR description, before opening or updating a PR, or when asked to check, review or proofread a PR description.
---

# pr:proof

A PR body is read as fact. Every sentence in it must hold against the diff and the test run.

## Steps

1. Save the title and body. Collect facts for the branch if `pr:describe` did not already: run `collect.mjs` from the `pr:describe` folder: `node <that folder>/scripts/collect.mjs <base> > /tmp/pr-facts.json`.
2. Run the script:

   ```sh
   node <this skill folder>/scripts/check-pr-body.mjs /tmp/pr-body.md --title "<title>" --collect /tmp/pr-facts.json
   ```

   It fails on: a missing or out-of-order section, an em or en dash, a secret-looking string, tool or AI attribution, a Test result with no command, counts or date, UI files changed with no screenshot, API files changed with no `http` block, migrations changed with the Database section saying None or not naming the migration.
3. Fix every line it prints and run it again until it says `ok`.
4. Read the body claim by claim. For each, find what backs it:
   - "adds X", "removes Y": the line in the diff.
   - a status code or response shape: the handler code.
   - a test count: the test output from this branch, today.
   - a screenshot: open the image and check it shows what the caption says.
5. A claim with nothing behind it is cut, or marked unverified. Do not soften it into something vaguer that still cannot be checked.
6. Report what was changed in the text, in one or two lines.

## Adjacent

- `pr:describe`: load it when a section must be rewritten; it owns `collect.mjs`, which makes the facts file.
- `proof:screenshot`: load it when a screenshot does not match its caption, to retake it.
