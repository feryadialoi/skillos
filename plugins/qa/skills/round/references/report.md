# {feature}: test report

Date: {date}. Code: {repo} `{branch}` {commit}. Target: {local URL or staging host}.
Guide: {test guide path}. Users: {test accounts and roles}.

## Result

| Run | Checks | Pass | Fail |
|---|---|---|---|
| API | | | |
| Browser | | | |

Evidence:
- Videos (one per role): `videos/`
- Annotated screenshots: `screenshots/`

## Bugs

### B1. {title} ({severity})
- Steps:
- Seen:
- Expected:
- Cause: {file:line, read in code} or "not traced"
- Evidence:
- Fix: {commit} with test {test name}, fails before, passes after.

## Not aligned with the guide or the feature

| # | Item | Seen | Note | Fix |
|---|---|---|---|---|

## Guide errors

| # | Guide says | Server does | Fixed in guide |
|---|---|---|---|

## Results after fixes

{commands, counts, date}

## Checklist lines added

- {new line, and where it was added}

## Not covered

- {what was not tested, and why}
