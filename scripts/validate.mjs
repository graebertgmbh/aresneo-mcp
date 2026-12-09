// Checks skills, plugin manifests and relative links. Run by `npm test` and CI.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const errors = [];
const read = (p) => readFileSync(p, "utf8").replaceAll("\r", "");
const json = (p) => { try { return JSON.parse(read(p)); } catch (e) { errors.push(`${p}: ${e.message}`); return {}; } };

// Manifests (the Graebert marketplace in graebertgmbh/ares-mcp lists plugins/<name>)
const plugins = readdirSync("plugins").filter((p) => statSync(join("plugins", p)).isDirectory());
for (const name of plugins) {
  const dir = `plugins/${name}`;
  const manifest = json(join(dir, ".claude-plugin/plugin.json"));
  json(join(dir, ".mcp.json"));
  if (manifest.name !== name) errors.push(`${dir}: plugin.json name "${manifest.name}" must equal the folder name`);
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) errors.push(`${dir}: plugin.json needs a semver version`);
}

// Skills
const skillRoots = readdirSync("plugins").map((p) => `plugins/${p}/skills`).filter(existsSync);
const skillNames = skillRoots.flatMap((r) => readdirSync(r));
for (const root of skillRoots) for (const dir of readdirSync(root)) {
  const file = join(root, dir, "SKILL.md");
  if (!existsSync(file)) { errors.push(`${root}/${dir}: missing SKILL.md`); continue; }
  const text = read(file);
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { errors.push(`${file}: missing frontmatter`); continue; }
  const fm = Object.fromEntries(m[1].split("\n").filter(Boolean).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
  if (fm.name !== dir) errors.push(`${file}: name "${fm.name}" must equal the folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name ?? "") || fm.name.length > 64) errors.push(`${file}: name must be lowercase-hyphenated, at most 64 chars`);
  if (!fm.description || fm.description.length > 1024) errors.push(`${file}: description missing or longer than 1024 chars`);
  else if (!/^Use (when|in|after)\b/.test(fm.description)) errors.push(`${file}: description should start with "Use when"`);
  for (const [, ref] of text.matchAll(/\*\*(neo-[a-z0-9-]+)\*\*/g)) if (!skillNames.includes(ref)) errors.push(`${file}: references unknown skill ${ref}`);
}

// Relative Markdown links
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  if (["node_modules", ".git", "dist"].includes(f)) return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
});
for (const file of walk(".")) {
  for (const [, target] of read(file).matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/i.test(target)) continue;
    if (!existsSync(join(dirname(file), target))) errors.push(`${file}: broken link ${target}`);
  }
}

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join("\n")); process.exit(1); }
console.log(`✓ ${skillNames.length} skills, ${plugins.length} plugin(s), links OK`);
