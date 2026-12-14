#!/usr/bin/env node
// Checks what is staged before a commit. Run inside the repo after `git add`.
// Usage: node check-staged.mjs
// Fails on: committing to main, master or dev; nothing staged; a file emptied or mostly deleted;
// logs, env files, keys or dumps staged; untracked files staged by accident are listed for review.
// Exit 0 when clean, 1 with one line per problem.

import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", ["--no-optional-locks", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

const PROTECTED = new Set(["main", "master", "dev"]);
const MOSTLY_DELETED = 0.8;
const MIN_LINES_FOR_RATIO = 20;
const NEVER_COMMIT = [
  /\.log$/,
  /(^|\/)\.env(\.(?!example$)[^/]+)?$/,
  /\.(pem|key|p12|pfx)$/,
  /(^|\/)id_(rsa|ed25519)$/,
  /\.(dump|sql\.gz|bak)$/,
  /(^|\/)(credentials|secrets?)\.(json|ya?ml)$/,
];

const problems = [];
const branch = git("branch", "--show-current");
if (PROTECTED.has(branch)) problems.push(`on ${branch}: commit on a work branch, or get explicit approval for ${branch}`);

const staged = git("diff", "--cached", "--numstat")
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [added, removed, path] = line.split("\t");
    return { path, added: Number(added) || 0, removed: Number(removed) || 0 };
  });
if (staged.length === 0) problems.push("nothing staged");

const status = new Map(
  git("diff", "--cached", "--name-status")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [code, ...rest] = line.split("\t");
      return [rest.at(-1), code];
    }),
);

for (const file of staged) {
  if (NEVER_COMMIT.some((p) => p.test(file.path))) problems.push(`${file.path}: logs, env files, keys and dumps are never committed`);
  if (status.get(file.path) === "D") continue;
  if (file.removed > 0 && file.added === 0) {
    let size = 1;
    try {
      size = Number(git("cat-file", "-s", `:${file.path}`));
    } catch {
      size = 1;
    }
    if (size === 0) {
      problems.push(`${file.path}: staged as an empty file (${file.removed} lines removed). Was that meant?`);
      continue;
    }
  }
  if (file.removed >= MIN_LINES_FOR_RATIO && file.removed / (file.removed + file.added) >= MOSTLY_DELETED) {
    problems.push(`${file.path}: ${file.removed} lines removed, ${file.added} added. Check it is not an accidental wipe`);
  }
}

const added = [...status].filter(([, code]) => code === "A").map(([path]) => path);
if (added.length) console.log(`new files staged (each must belong to this change):\n  ${added.join("\n  ")}`);

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log(`ok: ${staged.length} file(s) staged on ${branch}`);
