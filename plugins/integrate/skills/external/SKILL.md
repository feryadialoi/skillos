---
name: external
description: Integrate with third-party APIs, platforms and devices (dispatch servers, SDK servers, media servers, partner backends) without trusting their documentation, by checking meanings against live responses, parsing with a schema built from those responses, handling single-login accounts, following the addresses the server returns, and failing fast on unknown codes. Use when calling or integrating an external API, SDK, device platform or partner service, or debugging one.
---

# integrate:external

## Learn the API from live responses

1. Call each endpoint for real (a read-only call, with the user's test account) and save the raw response before writing code. Documentation and field names lie:
   - an API answered HTTP 200 for failures, with the error inside the body;
   - a field named `expiresIn` held the issue time;
   - a `captureTime` was local time (WIB) written as if it were UTC;
   - one endpoint's filters were silently ignored.
2. Write a schema (zod or the language's equivalent) from those real shapes, and parse every response through it. A failure body is a typed error, not a crash later.
3. Write each surprise down in the integration's wiki page, with the response that shows it.
4. Fetch fresh data right before handing it on: presigned URLs and tokens expire.

## Sessions and logins

- Many platforms allow **one login per account**. A second login (force) kicks the first client. Before calling anything that logs in, list every service that uses the same account; never let a status check or a test log in as the account a live service uses.
- Do not log out a session the platform already ended. After a kick, wait a cooldown before logging in again, and tag each session with a generation so late events from an old one are ignored.

## Addresses and codes

- Use the node or address the server returns in its login answer, falling back to the configured one. DNS names can move to another server; private and public addresses differ per host (one host could reach only the private SDK address).
- An unknown platform code (an `rsp` the code does not know) fails at once with the code in the message, instead of waiting out a timeout.
- For WebRTC and UDP media: resolve the public hostname to an IP for ICE, and packetize under the path MTU.

## Side effects and safety

- Each call that logs in, sends, records or bills is written next to its client function.
- Credentials live in the server's env; copy them on the server, never through the conversation.
- Integration errors reach the UI as a reason with a retry button.

## Adjacent

- `backend:code`: load it for the server rules around the client (side effects, signed proxies, rate limits).
- `qa:e2e`: load it before testing against the real platform, for the shared-account and staging rules.
- `integrate:llm`: load it when the external service is a model or speech API.
