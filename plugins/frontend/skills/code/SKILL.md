---
name: code
description: Write and change frontend code (web pages, components, live views, terminal UIs) so it behaves under real use, with views that update in place, honest loading and error states, correct pagination, and server-only code kept out of the bundle. Use when building or changing UI code, a page, a component, a form, a list or a live view.
---

# frontend:code

## Rules

1. **A live view updates in place.** Never rebuild the whole page or screen on every event: it wipes text selection, jumps the scroll and drops clicks. Patch only what changed.
2. **Every action shows its state**: a loading label while it runs, the result after, the reason when it fails, next to the control that was used. A failed download with no message on the page is a bug.
3. **A button must send its request.** If the query key does not change (apply filter with the same filters), nothing is sent. Add a click counter to the key, and disable the button with a loading label while the list loads.
4. **Pagination**: a filter, search or tab change goes back to page 1; the pager stays on screen; one pager format across the feature; decide whether the page is in the URL.
5. **Controlled inputs** with an explicit value for "all" (an empty string), so a reset really resets.
6. **The UI shows the rule the server enforces**: disable an action the server will refuse, with the reason, on every page that has the action.
7. **Server-only modules stay out of the client import graph.** A database client in the browser bundle is a leak and a crash.
8. **Permissions** come from the project's permission type, never string literals; hiding a button is not security, the API still checks.
9. Thin route files; data and navigation passed in as props.
10. No magic numbers or strings; named constants.
11. **Leaving a screen stops its work**: recorders, the microphone, timers and streams stop even when the component stays mounted (tabs, hidden panels). A late answer for an old session is dropped: keep a generation counter and ignore results from an older one, pending permission prompts included.
12. **Pickers** are one shared modal component, fed by master data that has its own management page. No inline picker that pushes the layout around, no hardcoded option lists.
13. **Send the server only what it needs.** Resending a whole chat thread on every turn got follow-ups blocked by a gateway firewall (403).
14. **Integration errors** show the reason with a retry button. No silent automatic retry, and no refetch on focus or reconnect for calls that log in or cost money.
15. **Media in browsers**: transcode to a format every target browser plays. Chromium stops a `<video>` on one corrupt H264 frame that ffmpeg tolerates. For live catch-up, raise `playbackRate`; seeking before the first frame loops forever.
16. **Camera and microphone**: desktop browsers ignore the `capture` attribute; use `getUserMedia`, with a fallback that says why it is not available.
17. Smallest correct change, matching the surrounding code.

## Before calling it done

Use it the way a person does: select and copy text, scroll, click while it updates, resize, keyboard only. Fix what breaks. Then run `frontend:taste`.

## Adjacent

- `frontend:taste`: load it before showing or reporting the UI, always.
- `qa:e2e`: load it when writing browser tests for the change.
- `proof:screenshot`: load it when the change goes into a PR, for annotated proof.
- `backend:code`: load it when the UI mirrors a server rule, to see where the rule is enforced.
