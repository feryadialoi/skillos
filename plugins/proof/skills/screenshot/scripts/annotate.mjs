// Annotated screenshots for Playwright. Import it from your own test script:
//
//   import { annotate } from "<this skill folder>/scripts/annotate.mjs";
//   await annotate(page, {
//     path: "docs/test-scenario/screenshots/kasus-view-only/01-edit-view-only.png",
//     caption: "1 Edit page: Kasus Terkait is view only",
//     ok: true,
//     targets: [
//       { locator: page.getByText("Kasus Terkait"), label: "Kasus Terkait: no checkboxes", kind: "change" },
//       { locator: page.getByRole("button", { name: "Simpan" }), label: "Simpan", kind: "action" },
//     ],
//   });
//
// Each target gets a numbered box. kind picks the color: change (red), action (blue), kept (green).
// A small target tries its label beside it first, a large one above it first. Each label takes the first spot
// that covers no target box, no other label and no page text; failing that, the first that covers no box or label.
// The overlay is removed after the shot. The caption banner is green when ok, red when not.
// It holds the overlay for holdMs so a running video shows it too.

const COLORS = { change: "#dc2626", action: "#2563eb", kept: "#16a34a" };
const BANNER = { ok: "#166534", fail: "#991b1b" };
const SMALL_TARGET_HEIGHT = 48;
const SMALL_TARGET_WIDTH = 320;
const LOCATE_TIMEOUT_MS = 2000;
const OVERLAY_ID = "__skillos_annotate";

export async function annotate(page, { path, caption = "", ok = true, targets = [], holdMs = 700 }) {
  if (!path) throw new Error("annotate: path is required");
  const boxes = [];
  const missing = [];
  for (const [index, target] of targets.entries()) {
    const number = index + 1;
    const color = COLORS[target.kind ?? "change"];
    if (!color) throw new Error(`annotate: unknown kind "${target.kind}", use change, action or kept`);
    try {
      const first = target.locator.first();
      await first.scrollIntoViewIfNeeded({ timeout: LOCATE_TIMEOUT_MS });
      const box = await first.boundingBox({ timeout: LOCATE_TIMEOUT_MS });
      if (box) boxes.push({ ...box, label: `${number} ${target.label}`, color });
      else missing.push(`${number} ${target.label}`);
    } catch {
      missing.push(`${number} ${target.label}`);
    }
  }

  await page.evaluate(
    ({ boxes, caption, bannerColor, id, small }) => {
      const root = document.createElement("div");
      root.id = id;
      root.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:600 13px system-ui,sans-serif";
      if (caption) {
        const banner = document.createElement("div");
        banner.textContent = caption;
        banner.style.cssText = `position:fixed;left:50%;bottom:16px;transform:translateX(-50%);max-width:80%;padding:8px 14px;border-radius:8px;color:#fff;background:${bannerColor};box-shadow:0 4px 16px rgba(0,0,0,.3)`;
        root.appendChild(banner);
      }
      document.body.appendChild(root);

      // Page text the labels should not cover, read before any label exists.
      const textRects = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim() || root.contains(node)) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) if (r.width && r.height) textRects.push(r);
      }
      const GAP = 6;
      const frames = boxes.map((b) => ({ left: b.x - 4, top: b.y - 4, right: b.x + b.width + 4, bottom: b.y + b.height + 4 }));
      const placed = [];
      const overlaps = (a, r) => a.left < r.right && a.right > r.left && a.top < r.bottom && a.bottom > r.top;
      const inView = (a) => a.left >= 0 && a.top >= 0 && a.right <= window.innerWidth && a.bottom <= window.innerHeight;

      boxes.forEach((b, i) => {
        const f = frames[i];
        const frame = document.createElement("div");
        frame.style.cssText = `position:fixed;left:${f.left}px;top:${f.top}px;width:${f.right - f.left}px;height:${f.bottom - f.top}px;border:3px solid ${b.color};border-radius:6px;box-sizing:border-box`;
        root.appendChild(frame);

        const tag = document.createElement("div");
        tag.textContent = b.label;
        tag.style.cssText = `position:fixed;white-space:nowrap;padding:2px 6px;border-radius:4px;color:#fff;background:${b.color}`;
        root.appendChild(tag);
        const w = tag.offsetWidth;
        const h = tag.offsetHeight;
        const at = (left, top) => ({ left, top, right: left + w, bottom: top + h });
        const right = at(f.right + GAP, f.top);
        const left = at(f.left - GAP - w, f.top);
        const above = at(f.left, f.top - GAP - h);
        const below = at(f.left, f.bottom + GAP);
        const isSmall = b.height <= small.height && b.width <= small.width;
        const candidates = (isSmall ? [right, left, above, below] : [above, below, right, left]).filter(inView);

        // First choice: covers no target, no other label and no page text. Then: covers no target or label.
        const hard = (c) => frames.some((r) => overlaps(c, r)) || placed.some((r) => overlaps(c, r));
        const soft = (c) => textRects.some((r) => overlaps(c, r));
        const pick = candidates.find((c) => !hard(c) && !soft(c)) ?? candidates.find((c) => !hard(c)) ?? candidates[0] ?? above;
        tag.style.left = `${pick.left}px`;
        tag.style.top = `${pick.top}px`;
        placed.push(pick);
      });
    },
    {
      boxes,
      caption,
      bannerColor: ok ? BANNER.ok : BANNER.fail,
      id: OVERLAY_ID,
      small: { height: SMALL_TARGET_HEIGHT, width: SMALL_TARGET_WIDTH },
    },
  );
  try {
    if (holdMs > 0) await page.waitForTimeout(holdMs);
    await page.screenshot({ path });
  } finally {
    await page.evaluate((id) => document.getElementById(id)?.remove(), OVERLAY_ID);
  }
  // A target that was not found is reported, never silently dropped: the image would claim less than the caption.
  return { path, missing };
}
