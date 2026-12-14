#!/usr/bin/env node
// Checks a PR title and body before anyone sees them.
// Usage: node check-pr-body.mjs <body.md> [--title "<title>"] [--collect <collect.json>]
// collect.json is the output of pr:describe's scripts/collect.mjs; with it, the check knows
// whether the change touched UI, API or migrations and asks for the matching proof.
// Exit 0 when clean, 1 with one line per problem.

import { readFileSync } from "node:fs";
import { basename } from "node:path";

const SECTIONS = ["Summary", "API spec", "Database changes", "Test result"];
const MAX_TITLE = 72;
// En dash and em dash, built from code points so this file does not contain them.
const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
const SECRET = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /gh[pousr]_[A-Za-z0-9]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /eyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/,
  /(password|secret|api[_-]?key|token)\s*[:=]\s*["']?(?!\{)[A-Za-z0-9!@#$%^&*_+-]{8,}/i,
];
const ATTRIBUTION = /generated with (claude|ai)|co-authored-by:\s*claude|🤖/i;

const args = process.argv.slice(2);
const option = (flag) => {
  const i = args.indexOf(flag);
  return i > -1 ? args[i + 1] : undefined;
};
const bodyPath = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
if (!bodyPath) {
  console.error("usage: check-pr-body.mjs <body.md> [--title <title>] [--collect <collect.json>]");
  process.exit(2);
}
const body = readFileSync(bodyPath, "utf8");
const title = option("--title");
const collectPath = option("--collect");
const facts = collectPath ? JSON.parse(readFileSync(collectPath, "utf8")) : null;

const problems = [];

// Sections, in order, as "## Name".
const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
const positions = SECTIONS.map((name) => headings.indexOf(name));
SECTIONS.forEach((name, i) => {
  if (positions[i] === -1) problems.push(`missing section "## ${name}"`);
});
const found = positions.filter((p) => p > -1);
if (found.some((p, i) => i > 0 && p < found[i - 1])) problems.push(`sections out of order, expected: ${SECTIONS.join(", ")}`);

function section(name) {
  const match = body.match(new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"));
  return match ? match[1].trim() : "";
}

// Text rules.
body.split("\n").forEach((line, i) => {
  if (DASH.test(line)) problems.push(`line ${i + 1}: em or en dash`);
  if (SECRET.some((p) => p.test(line))) problems.push(`line ${i + 1}: looks like a secret`);
  if (ATTRIBUTION.test(line)) problems.push(`line ${i + 1}: tool or AI attribution`);
});
if (title !== undefined) {
  if (DASH.test(title)) problems.push("title: em or en dash");
  if (title.length > MAX_TITLE) problems.push(`title: ${title.length} characters, keep it under ${MAX_TITLE}`);
  if (/\.$/.test(title)) problems.push("title: ends with a period");
}

// Test result: a command, counts and a date. A claim without them cannot be checked.
const tests = section("Test result");
if (tests) {
  if (!/`[^`]+`/.test(tests)) problems.push("Test result: no command in backticks");
  if (!/\d+\s*(passed|pass|failed|fail|tests?)\b/i.test(tests)) problems.push("Test result: no pass or fail counts");
  if (!/\b20\d\d-\d\d-\d\d\b/.test(tests)) problems.push("Test result: no run date (YYYY-MM-DD)");
}

// Proof that matches what the diff touched.
if (facts) {
  const summary = section("Summary");
  if (facts.needs.screenshots && !/!\[[^\]]*\]\([^)]+\)/.test(summary)) {
    problems.push(`Summary: UI files changed (${facts.byGroup.ui.length}) but no screenshot`);
  }
  const api = section("API spec");
  if (facts.needs.apiSpec && !/```http/.test(api)) {
    problems.push(`API spec: API files changed (${facts.byGroup.api.join(", ")}) but no http block`);
  }
  const db = section("Database changes");
  if (facts.needs.databaseSection) {
    if (/^none\.?$/i.test(db)) problems.push("Database changes: says None but migrations changed");
    const named = facts.byGroup.migration.some((path) => db.includes(basename(path)) || db.includes(path.split("/").slice(-2, -1)[0]));
    if (!named) problems.push(`Database changes: does not name the migration (${facts.byGroup.migration.join(", ")})`);
  }
}

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log("ok");
