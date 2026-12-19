#!/usr/bin/env node
// Build the paid zip: dist/atelier-v<version>.zip
//   one folder, atelier/, with SKILL.md at its top (what Claude.ai's "Upload skill" and the
//   marketplaces expect), plus README.md (buyer install) and LICENSE.md inside it.
// Usage: node tools/package.mjs   (needs the `zip` command)
import { readFileSync, rmSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const { version } = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
const stage = join(root, "dist/stage"), out = join(root, `dist/atelier-v${version}.zip`);
rmSync(join(root, "dist"), { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
cpSync(join(root, "skills/atelier"), join(stage, "atelier"), {
  recursive: true,
  filter: (p) => !/(^|\/)(node_modules|\.atelier|\.DS_Store)(\/|$)/.test(p),
});
cpSync(join(root, "dist-src/README.md"), join(stage, "atelier/README.md"));
cpSync(join(root, "LICENSE.md"), join(stage, "atelier/LICENSE.md"));
if (!existsSync(join(stage, "atelier/SKILL.md"))) throw new Error("SKILL.md missing");
execFileSync("zip", ["-qr", "-X", out, "atelier"], { cwd: stage });
rmSync(stage, { recursive: true, force: true });
console.log(`${out}`);
