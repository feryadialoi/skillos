---
name: llm
description: Build features on language models and speech recognition (chat, extraction, tool calling, retrieval, transcription) that hold up with the real model, by probing after every model change, calibrating thresholds on real data, keeping prompts from leaking into outputs, handling ASR loops in silence, and keeping tests off the paid model. Use when adding or changing an LLM or ASR feature, switching models or providers, tuning prompts or retrieval thresholds, or debugging model output.
---

# integrate:llm

## Probe after every change

After a model, provider or URL change, run a probe against the real endpoint for each capability the app uses, and save the result:
- structured output (does it return valid JSON for the schema?),
- tool calling (does it call the tool with valid arguments?),
- transcription (language, timestamps, latency per window),
- reasoning settings: lower the reasoning effort when the default runs past the timeout.

A probe that cannot run (expired key, no access) leaves the feature marked unverified, not working.

## Calibrate on the real model

- Similarity thresholds, confidence cut-offs and chunk sizes are measured on real data with the real model, and the measurement is written down. A threshold set while the key was expired stays marked provisional.
- Latency is measured too, with its spread: one ASR window took 1 s, another 44 s. Timeouts and the UI are designed for the slow end.

## Prompts

- Wording in the prompt leaks into the output: 8 of 28 scene descriptions invented an officer because the prompt mentioned one. Keep examples and role words out of the prompt unless they must appear in the answer, and read a batch of real outputs, not one.
- Send only the context the turn needs; whole threads cost more and can trip gateway firewalls.
- Tool calls the model makes go through the same permission checks as the user who asked.

## Speech recognition

- ASR invents text in silence (repeated words, another language). Trim silence before sending, and collapse repeated echoes in the result.
- Show partial results as partial; the final transcript replaces them.

## Tests

- Unit and end-to-end tests never call the paid model: model keys are empty in the test env. Real-model checks are a separate, named run.

## Adjacent

- `integrate:external`: load it for the provider's API quirks and rate limits.
- `qa:e2e`: load it to keep model calls out of the default test run.
- `backend:code`: load it for abort signals, per-user rate limits and duration limits on media.
