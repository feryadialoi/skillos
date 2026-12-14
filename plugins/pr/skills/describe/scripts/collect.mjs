#!/usr/bin/env node
// Facts for a PR description, read from git, as JSON on stdout.
// Usage: node collect.mjs [base]   (run inside the repo; base defaults to origin/HEAD's branch, else main)
// Lists commits and changed files of base...HEAD, and sorts files into the groups a PR body must cover.

import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", ["--no-optional-locks", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

function defaultBase() {
  try {
    return git("symbolic-ref", "--short", "refs/remotes/origin/HEAD");
  } catch {
    return "main";
  }
}

const base = process.argv[2] ?? defaultBase();
const head = git("rev-parse", "--abbrev-ref", "HEAD");
const range = `${base}...HEAD`;

const GROUPS = {
  migration: [/(^|\/)migrations?\//, /\.sql$/, /(^|\/)schema\.prisma$/],
  // Page routes (src/routes/index.tsx) are UI, so plain routes/ is not an API marker.
  api: [/(^|\/)(api|handlers?|controllers?|endpoints?)\//, /\.proto$/, /(^|\/)openapi\.(ya?ml|json)$/],
  ui: [/\.(tsx|jsx|vue|svelte|css|scss|html)$/],
  test: [/(^|\/)(tests?|__tests__|e2e|integration-test)\//, /\.(test|spec)\.[a-z]+$/, /_test\.go$/],
  docs: [/\.md$/, /(^|\/)docs\//],
  config: [/(^|\/)\.env/, /(^|\/)config\//],
};

const commits = git("log", "--format=%h%x09%s", `${base}..HEAD`)
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [hash, subject] = line.split("\t");
    return { hash, subject };
  });

const files = git("diff", "--numstat", range)
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [added, removed, path] = line.split("\t");
    const groups = Object.entries(GROUPS)
      .filter(([, patterns]) => patterns.some((p) => p.test(path)))
      .map(([name]) => name);
    return { path, added: Number(added) || 0, removed: Number(removed) || 0, groups };
  });

const byGroup = Object.fromEntries(Object.keys(GROUPS).map((name) => [name, files.filter((f) => f.groups.includes(name)).map((f) => f.path)]));

let pushed = false;
try {
  pushed = git("rev-parse", "HEAD") === git("rev-parse", `origin/${head}`);
} catch {
  pushed = false;
}

console.log(
  JSON.stringify(
    {
      base,
      head,
      pushed,
      commits,
      files,
      byGroup,
      needs: {
        screenshots: byGroup.ui.length > 0,
        apiSpec: byGroup.api.length > 0,
        databaseSection: byGroup.migration.length > 0,
        configNote: byGroup.config.length > 0,
      },
    },
    null,
    2,
  ),
);
