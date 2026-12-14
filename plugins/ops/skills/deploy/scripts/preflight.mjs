#!/usr/bin/env node
// What a deploy from <deployed> to <target> needs, read from git. Run inside the repo.
// Usage: node preflight.mjs <deployed-commit> [target]   (target defaults to HEAD)
// Get <deployed-commit> from the server itself (git rev-parse HEAD there, or the running binary's version).
// Prints JSON: commits, migrations to apply, env keys added to example env files, dependency changes,
// and whether the local tree is clean. Exit 1 when the tree is dirty or <deployed> is not an ancestor of target.

import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", ["--no-optional-locks", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

const [deployed, target = "HEAD"] = process.argv.slice(2);
if (!deployed) {
  console.error("usage: preflight.mjs <deployed-commit> [target]");
  process.exit(2);
}

const MIGRATION = [/(^|\/)migrations?\//, /\.sql$/];
const ENV_EXAMPLE = /(^|\/)\.env[^/]*example[^/]*$|(^|\/)[^/]*\.example\.ya?ml$/;
const DEPENDENCIES = /(^|\/)(package\.json|pnpm-lock\.yaml|package-lock\.json|yarn\.lock|go\.mod|go\.sum|Cargo\.lock|requirements[^/]*\.txt|poetry\.lock|uv\.lock)$/;
const SCHEMA = /(^|\/)schema\.prisma$/;

const problems = [];
const targetCommit = git("rev-parse", "--short", target);
const deployedCommit = git("rev-parse", "--short", deployed);
let isAncestor = true;
try {
  git("merge-base", "--is-ancestor", deployed, target);
} catch {
  isAncestor = false;
  problems.push(`${deployedCommit} is not an ancestor of ${targetCommit}: the server runs code that is not in the target`);
}
const dirty = git("status", "--porcelain").split("\n").filter(Boolean);
if (dirty.length) problems.push(`local tree has ${dirty.length} uncommitted file(s): build only from a clean, pinned commit`);

const files = git("diff", "--name-only", `${deployed}..${target}`).split("\n").filter(Boolean);
const envAdded = [];
for (const file of files.filter((f) => ENV_EXAMPLE.test(f))) {
  const diff = git("diff", `${deployed}..${target}`, "--", file);
  for (const line of diff.split("\n")) {
    const key = line.match(/^\+\s*([A-Z][A-Z0-9_]*)\s*[=:]/);
    if (key) envAdded.push(`${key[1]} (${file})`);
  }
}

const report = {
  deployed: deployedCommit,
  target: targetCommit,
  ancestor: isAncestor,
  cleanTree: dirty.length === 0,
  commits: git("log", "--format=%h %s", `${deployed}..${target}`).split("\n").filter(Boolean),
  migrations: files.filter((f) => MIGRATION.some((p) => p.test(f))),
  schemaChanged: files.some((f) => SCHEMA.test(f)),
  envKeysAdded: envAdded,
  dependenciesChanged: files.filter((f) => DEPENDENCIES.test(f)),
};
console.log(JSON.stringify(report, null, 2));
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
