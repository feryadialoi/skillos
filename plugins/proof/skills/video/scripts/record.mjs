// One video per role for Playwright runs. Import it from your own test script:
//
//   import { chromium } from "@playwright/test";            // from the project under test
//   import { openRole, closeRole } from "<this skill folder>/scripts/record.mjs";
//   const browser = await chromium.launch();
//   const admin = await openRole(browser, { dir: "videos", order: 1, role: "admin", flow: "soft-delete" });
//   await signIn(admin.page, "qa_admin");                    // your own sign-in steps
//   ...
//   const file = await closeRole(admin);                    // videos/01-admin-soft-delete.webm
//
// The video is only written when the context closes, so always call closeRole, also when a step fails.

import { mkdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

const DEFAULT_VIEWPORT = { width: 1440, height: 900 };

export async function openRole(browser, { dir, order, role, flow, viewport = DEFAULT_VIEWPORT, contextOptions = {} }) {
  if (!dir || !role || !flow) throw new Error("openRole: dir, role and flow are required");
  const name = `${order ? String(order).padStart(2, "0") + "-" : ""}${role}-${flow}`;
  const scratch = join(dir, `.recording-${name}`);
  mkdirSync(scratch, { recursive: true });
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: scratch, size: viewport },
    ...contextOptions,
  });
  const page = await context.newPage();
  return { context, page, scratch, file: join(dir, `${name}.webm`) };
}

export async function closeRole(session) {
  const video = session.page.video();
  await session.context.close();
  if (!video) throw new Error("closeRole: this context recorded no video");
  renameSync(await video.path(), session.file);
  rmSync(session.scratch, { recursive: true, force: true });
  return session.file;
}
