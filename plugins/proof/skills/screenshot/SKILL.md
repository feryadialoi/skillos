---
name: screenshot
description: Take annotated screenshots from a real run of the app as proof that a change or a test works, and write the test-scenario report that holds them. Use when a PR changes the UI, when a test round needs evidence, or when asked for screenshots, annotated screenshots, visual proof or a test-scenario document.
---

# proof:screenshot

A plain screenshot is not proof. The reader must see at once what changed and what was checked, so every shot is annotated, taken from a real run, and looked at before it is used.

## Rules

1. Real run only: the app running against real services (local or staging), driven by Playwright. Never a mockup, never an edited image.
2. One shot per step of the flow: the changed screen, what a click opens, the state after save.
3. Every shot has a numbered caption and numbered boxes from `scripts/annotate.mjs`:
   - `change` (red): what this change made different.
   - `action` (blue): a link or button the reader should notice.
   - `kept` (green): a result that was saved or behavior that stayed the same.
4. The script puts a label beside a small target and above a large one. Still open every image and check that no label covers the text it points at, that nothing is cut off, and that the boxes sit on the right element. A shot you did not look at is not evidence.
5. `annotate` returns `missing`: targets it could not find. A missing target is a failed check, not a smaller picture. Fix the locator or report it.
6. Wait for the page to settle (`networkidle`) before the shot, so a loading state is not passed off as the result.
7. After the shots, show the flow live to the user in a headed browser before saying it is done.

## Using the script

```js
import { annotate } from "<this skill folder>/scripts/annotate.mjs";

const { missing } = await annotate(page, {
  path: "docs/test-scenario/screenshots/kasus-view-only/01-edit-view-only.png",
  caption: "1 Edit page: Kasus Terkait is view only",
  ok: true,
  targets: [
    { locator: page.getByText("Kasus Terkait"), label: "view only, no checkboxes", kind: "change" },
    { locator: page.getByRole("button", { name: "Simpan" }), label: "Simpan", kind: "action" },
  ],
});
```

Playwright comes from the project under test; the script takes the `page` and needs nothing else.

## Where files go

- Screenshots: `docs/test-scenario/screenshots/<feature>/NN-name.png`, numbered in flow order.
- Report: `docs/test-scenario/<feature>.md`, in the shape of `references/test-scenario.md`.
- When a change does not touch a screen, keep the base branch's screenshot of it instead of taking a new one.
- In a PR body, link an image as `https://github.com/<owner>/<repo>/blob/<branch>/<path>?raw=true`.

## Adjacent

- `proof:video`: load it when the flow has more than one role, or the reviewer needs to see it move.
- `qa:e2e`: load it when setting up the run, for how to run the app and the browser against real services.
- `pr:describe`: load it when the shots go into a PR Summary.
