#!/usr/bin/env node
// Checks every skill in plugins/<ns>/skills/<skill>/SKILL.md.
// Usage: node scripts/lint.mjs [repo-root]
// Exit 0 when clean, 1 with one line per problem otherwise.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] ?? new URL("..", import.meta.url).pathname;
const pluginsDir = join(root, "plugins");
const MAX_DESCRIPTION = 1024;
// En dash and em dash, built from code points so this file does not contain them.
const BANNED_DASHES = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
const TEXT_FILE = /\.(md|mjs|js|sh|json|txt|ya?ml)$/;

const problems = [];
const report = (file, message) => problems.push(`${relative(root, file)}: ${message}`);

function listDirs(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((name) => statSync(join(dir, name)).isDirectory());
}

function walkFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walkFiles(path, out);
    else out.push(path);
  }
  return out;
}

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([a-z-]+):\s*(.*)$/);
    if (pair) fields[pair[1]] = pair[2].trim();
  }
  return fields;
}

// Every skill, as "ns:skill".
const namespaces = listDirs(pluginsDir);
const skills = new Map();
for (const ns of namespaces) {
  const manifest = join(pluginsDir, ns, ".claude-plugin", "plugin.json");
  if (!existsSync(manifest)) report(manifest, "missing plugin.json");
  else {
    const plugin = JSON.parse(readFileSync(manifest, "utf8"));
    if (plugin.name !== ns) report(manifest, `name "${plugin.name}" is not the folder name "${ns}"`);
    if ("version" in plugin) report(manifest, "has a version; the git commit is the version");
  }
  for (const skill of listDirs(join(pluginsDir, ns, "skills"))) {
    skills.set(`${ns}:${skill}`, join(pluginsDir, ns, "skills", skill));
  }
}

// Only names in our own namespaces are checked; `codeos:...` and others are outside this repo.
const skillRef = new RegExp("`((?:" + namespaces.join("|") + "):[a-z0-9-]+)`", "g");

for (const [id, dir] of skills) {
  const file = join(dir, "SKILL.md");
  if (!existsSync(file)) {
    report(dir, "missing SKILL.md");
    continue;
  }
  const text = readFileSync(file, "utf8");
  const fields = frontmatter(text);
  const folder = id.split(":")[1];
  if (!fields) report(file, "no frontmatter");
  else {
    if (fields.name !== folder) report(file, `name "${fields.name}" is not the folder name "${folder}"`);
    if (!fields.description) report(file, "no description");
    else if (fields.description.length > MAX_DESCRIPTION) report(file, `description over ${MAX_DESCRIPTION} characters`);
  }

  const adjacent = text.match(/\n## Adjacent\n([\s\S]*?)(?=\n## |$)/);
  if (!adjacent) report(file, "no ## Adjacent section");
  else if (!/^- `/m.test(adjacent[1])) report(file, "## Adjacent lists no skill");
  else {
    // Each line is an instruction ("load it when ..."), not a description: an agent follows the first, not the second.
    for (const line of adjacent[1].split("\n").filter((l) => l.startsWith("- "))) {
      if (!/\bload (it|them)\b/.test(line)) report(file, `Adjacent line does not say when to load it: ${line.slice(0, 60)}`);
    }
  }

  for (const [, ref] of text.matchAll(skillRef)) {
    if (ref === id) report(file, `names itself (${ref})`);
    else if (!skills.has(ref)) report(file, `names unknown skill ${ref}`);
  }

  // A path that follows "/" belongs to another folder (`<that folder>/scripts/x`), so only bare paths are this skill's.
  for (const [, path] of text.matchAll(/(?<![\w>\/.-])((?:scripts|references|assets)\/[A-Za-z0-9._\/-]*[A-Za-z0-9_])/g)) {
    if (!existsSync(join(dir, path))) report(file, `names ${path}, which does not exist`);
  }
}

for (const file of walkFiles(root)) {
  if (!TEXT_FILE.test(file)) continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (BANNED_DASHES.test(line)) report(file, `line ${i + 1}: em or en dash`);
  });
}

if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`\n${problems.length} problem(s) in ${skills.size} skill(s).`);
  process.exit(1);
}
console.log(`ok: ${skills.size} skill(s) in ${namespaces.length} plugin(s).`);
