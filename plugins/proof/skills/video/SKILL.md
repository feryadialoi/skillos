---
name: video
description: Record one video per role of a real browser run with Playwright, as proof of a flow or of a test round. Use when asked for a video, a screen recording or a demo recording, when a test covers more than one role, or when a reviewer needs to see a flow move.
---

# proof:video

## Rules

1. One video per role per flow, named `NN-<role>-<flow>.webm`, so the reader picks the one they need. One long video of everything is not reviewable.
2. Real run only, against real services, the same run that takes the screenshots.
3. Annotations show in the video too: `annotate` from `proof:screenshot` holds its overlay on screen before it is removed.
4. Always close the role's context, also after a failed step: the video is only written on close. Put `closeRole` in a `finally`.
5. Watch the start, the middle and the end of every video before handing it over. A video that shows a sign-in error or a blank page is not proof.
6. List the videos in the report with the role and what they show.

## Using the script

```js
import { chromium } from "@playwright/test";
import { openRole, closeRole } from "<this skill folder>/scripts/record.mjs";

const browser = await chromium.launch();
const admin = await openRole(browser, { dir: "videos", order: 1, role: "admin", flow: "soft-delete" });
try {
  await signIn(admin.page, "qa_admin");
  // steps
} finally {
  console.log(await closeRole(admin)); // videos/01-admin-soft-delete.webm
}
await browser.close();
```

Playwright comes from the project under test. When the test script lives outside that project, load it with `createRequire("<project>/package.json")("@playwright/test")`.

## Adjacent

- `proof:screenshot`: load it when the run also needs annotated stills.
- `qa:e2e`: load it when setting up roles (accounts, role grants, real services).
