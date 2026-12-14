#!/usr/bin/env node
// Copies every skill to a flat skills folder for agents without plugin namespaces
// (codex, opencode, agy, pi). plugins/pr/skills/describe becomes <dest>/pr-describe.
// The copy's `name:` becomes pr-describe and every `ns:skill` reference becomes `ns-skill`.
// Usage: node scripts/install.mjs [--dest <dir>]   (default ~/.agents/skills)

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const MARKER = ".skillos";
const root = new URL("..", import.meta.url).pathname;
const destFlag = process.argv.indexOf("--dest");
const dest = destFlag > -1 ? process.argv[destFlag + 1] : join(homedir(), ".agents", "skills");
if (!dest) {
  console.error("--dest needs a folder");
  process.exit(2);
}

const dirs = (dir) => (existsSync(dir) ? readdirSync(dir).filter((n) => statSync(join(dir, n)).isDirectory()) : []);
const pluginsDir = join(root, "plugins");
const namespaces = dirs(pluginsDir);
// Only real skill names are renamed, quoted or not, so text like "pr: fix" is left alone.
const skillIds = namespaces.flatMap((ns) => dirs(join(pluginsDir, ns, "skills")).map((skill) => `${ns}:${skill}`));
const skillRef = new RegExp(`\\b(${namespaces.join("|")}):(${[...new Set(skillIds.map((id) => id.split(":")[1]))].join("|")})\\b`, "g");
const known = new Set(skillIds);

mkdirSync(dest, { recursive: true });

// Remove copies this script made before, so a deleted skill does not linger. Folders without the marker are left alone.
for (const name of dirs(dest)) {
  if (existsSync(join(dest, name, MARKER))) rmSync(join(dest, name), { recursive: true });
}

let count = 0;
for (const ns of namespaces) {
  for (const skill of dirs(join(pluginsDir, ns, "skills"))) {
    const flat = `${ns}-${skill}`;
    const target = join(dest, flat);
    if (existsSync(target)) {
      console.error(`skip ${flat}: ${target} exists and was not installed by SkillOS`);
      continue;
    }
    cpSync(join(pluginsDir, ns, "skills", skill), target, { recursive: true });
    const file = join(target, "SKILL.md");
    const text = readFileSync(file, "utf8")
      .replace(/^name:\s*.*$/m, `name: ${flat}`)
      .replace(skillRef, (ref, ns, name) => (known.has(ref) ? `${ns}-${name}` : ref));
    writeFileSync(file, text);
    writeFileSync(join(target, MARKER), "Installed by SkillOS scripts/install.mjs. Reinstalling replaces this folder.\n");
    count++;
  }
}
console.log(`installed ${count} skill(s) into ${dest}`);
