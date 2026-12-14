---
name: demo
description: Show finished work running live in front of the user, in a visible browser or terminal at human speed against real services, before calling it done. Use before reporting any feature or fix as done, when asked to demo, show, prove or walk through something, and at the end of a test round.
---

# proof:demo

Tests passing and saved screenshots are not the demo. "Do demo proof, show it in front of my eyes." The user watches the real thing work.

## Steps

1. Run the app against real services (the ones the user provided), not mocks. If a real dependency is missing, say which one before starting.
2. Open a visible browser (headed Playwright, or the user's own browser) or a visible terminal pane in the project's session.
3. Walk the flow at human speed: a pause after each step long enough to read the screen (`slowMo` around 500 ms, plus a wait after each result). A flash of screens nobody can follow is not a demo.
4. Narrate in one short line per step what is about to happen and what to look at.
5. Taste it as you go (`frontend:taste`). Anything buggy, ugly or confusing stops the demo: fix it, then demo again from the start.
6. Record it with `proof:video` when the user is not watching live, and say so.
7. End with one line: what was shown, on what (local or staging, commit), and what was not shown.

## Adjacent

- `frontend:taste`: load it during the walk, for the three questions.
- `proof:video`: load it when the demo is recorded instead of watched live.
- `qa:e2e`: load it to start the app against real services.
