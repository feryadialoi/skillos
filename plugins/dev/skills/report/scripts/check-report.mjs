#!/usr/bin/env node
// Checks a report to the user before it is sent.
// Usage: node check-report.mjs <file|-> [--max-lines N]   (default 8 non-empty lines, tables and code blocks not counted)
// Fails on: too many prose lines, em or en dash, dramatic wording, hedging stacks, and guess words in a sentence
// that is not marked unverified. Exit 0 when clean, 1 with one line per problem.

import { readFileSync } from "node:fs";

const DEFAULT_MAX_LINES = 8;
const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
const DRAMATIC = /\b(smoking gun|the evidence proves|case closed|verdict|the culprit|exhibit a|beyond doubt|the plot thickens|nailed it|this explains everything|definitive proof|blast radius|load-bearing)\b/i;
const HEDGE_STACK = /\b(possibly|maybe|might|could|perhaps|likely)\b[^.]{0,30}\b(possibly|maybe|might|could|perhaps|likely)\b/i;
const GUESS = /\b(probably|i think|should be|seems to|i believe|presumably)\b/i;
const MARKED = /\b(unverified|not verified|hypothesis|unconfirmed|not checked|guess)\b/i;

const args = process.argv.slice(2);
const file = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--max-lines");
if (!file) {
  console.error("usage: check-report.mjs <file|-> [--max-lines N]");
  process.exit(2);
}
const flag = args.indexOf("--max-lines");
const maxLines = flag > -1 ? Number(args[flag + 1]) : DEFAULT_MAX_LINES;
const text = readFileSync(file === "-" ? 0 : file, "utf8");

const problems = [];
let inCode = false;
let prose = 0;
text.split("\n").forEach((line, i) => {
  if (line.trim().startsWith("```")) {
    inCode = !inCode;
    return;
  }
  if (inCode) return;
  const n = i + 1;
  if (DASH.test(line)) problems.push(`line ${n}: em or en dash`);
  if (DRAMATIC.test(line)) problems.push(`line ${n}: dramatic wording "${line.match(DRAMATIC)[0]}"`);
  if (HEDGE_STACK.test(line)) problems.push(`line ${n}: hedging stack, pick confirmed or a marked guess`);
  if (GUESS.test(line) && !MARKED.test(line)) problems.push(`line ${n}: guess word "${line.match(GUESS)[0]}" without "unverified" or "hypothesis"`);
  const isTable = line.trim().startsWith("|");
  if (line.trim() && !isTable) prose++;
});
if (prose > maxLines) problems.push(`${prose} prose lines, keep it to ${maxLines}: cut what does not change a decision`);

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log("ok");
