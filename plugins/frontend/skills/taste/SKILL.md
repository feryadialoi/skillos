---
name: taste
description: Check a UI with taste before showing it to anyone, by using it and answering three questions (is it buggy, is it good UX, is it confusing), against concrete rules for spacing, labels, cards, words over symbols and cut-off text. Use before demoing, screenshotting or reporting any UI work as done, for web pages and terminal UIs alike, and when asked to review how a UI looks or feels.
---

# frontend:taste

Every demo is a test of the work, not a show. Before showing or reporting anything, use it yourself and answer honestly:

1. **Is it buggy?**
2. **Is it good UX?**
3. **Is it confusing?**

If any answer is wrong, fix it and taste again. Never report "it works" for something you would not want to use.

## How to taste

- Use it for real: the real app, real data, the real screen size, then a small one.
- Capture it and look at the capture. What you saw in your own capture counts: a truncated row you saw and still reported as fine is a failure.
- Go through the rules below one by one.

## Rules

**Layout**
- One spacing rule across the screen. Uneven gaps read as broken.
- Group with bordered cards, the title set into the top border. A collapsed card stays a full frame with a one-line summary.
- No solid colored bars at the left edge of rows.
- No cut-off text: paths, names and labels fit, wrap, or shorten from the middle with the full value one step away.

**Words**
- Words, not symbols the user must decode. A key hint says what it does in a word.
- Sentence case labels. No ALL CAPS.
- No footer full of key hints. Show a key where it is used, or in a help view that lists first what applies where the user is.
- A key or control means the same thing everywhere; it never changes meaning by row.

**Feel**
- The view never hides what the user was working on.
- Hover fills with the accent color instead of drawing an outline; inputs keep normal height; follow the existing theme keys instead of raw colors.
- Errors show next to what failed, in plain words, with a way to retry.
- Empty states say what is empty and what to do.

## Output

Fix what fails. Then report in one line what was tasted and on what (screen size, data), and anything still rough that was not fixed, with why.

## Adjacent

- `frontend:code`: load it when a taste failure is a behavior bug (rebuilds, missing loading or error states).
- `proof:screenshot`: load it after tasting, when the work needs screenshots.
