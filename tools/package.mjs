#!/usr/bin/env node
// Build the two editions:
//   dist/atelier-pro-v<version>.zip   the whole skill (paid, LICENSE.md)
//   dist/atelier-lite-v<version>.zip  without assets.mjs and measure.mjs (free, MIT)
// Each zip is one folder, atelier/, with SKILL.md at its top (what Claude.ai's "Upload skill"
// and the marketplaces expect), plus README.md and LICENSE.md inside it.
// Usage: node tools/package.mjs   (needs the `zip` command)
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const { version } = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
const PRO_ONLY = ["scripts/assets.mjs", "scripts/measure.mjs"];

// Lite: tell the agent up front which tools it doesn't have and what to do instead.
const LITE_NOTE = `> **Atelier Lite.** \`scripts/assets.mjs\` and \`scripts/measure.mjs\` are in Atelier Pro only.
> Where this skill runs them, do this instead:
> - **Measure** (intake, tokens, build): read gaps, edges and column widths off \`ref.png\` at the design
>   width, snap them to the 4px scale, and size type so each heading breaks where the reference's does.
> - **Assets**: use the files the user gave. For photos, web search \`<subject, setting, light> site:pexels.com\`
>   and download the image yourself, then save it as WebP with width/height set. Logos: the brand's own
>   file, or the name as text. Fonts: Google Fonts, self-hosted.
> Everything else, the \`verify.mjs\` loop included, works as written.
`;

rmSync(join(root, "dist"), { recursive: true, force: true });
for (const edition of ["pro", "lite"]) {
  const stage = join(root, `dist/stage-${edition}`), skill = join(stage, "atelier");
  const out = join(root, `dist/atelier-${edition}-v${version}.zip`);
  mkdirSync(stage, { recursive: true });
  cpSync(join(root, "skills/atelier"), skill, {
    recursive: true,
    filter: (p) => !/(^|\/)(node_modules|\.atelier|\.DS_Store)(\/|$)/.test(p)
      && !(edition === "lite" && PRO_ONLY.some((f) => p.endsWith(f))),
  });
  if (!existsSync(join(skill, "SKILL.md"))) throw new Error("SKILL.md missing");
  if (edition === "pro") {
    cpSync(join(root, "dist-src/README.md"), join(skill, "README.md"));
    cpSync(join(root, "LICENSE.md"), join(skill, "LICENSE.md"));
  } else {
    // The note goes right after the front matter, so the description the agent matches on is unchanged.
    const md = readFileSync(join(skill, "SKILL.md"), "utf8");
    const end = md.indexOf("\n---", 3) + 4;
    writeFileSync(join(skill, "SKILL.md"), md.slice(0, end) + "\n\n" + LITE_NOTE + md.slice(end));
    cpSync(join(root, "dist-src/LITE-README.md"), join(skill, "README.md"));
    cpSync(join(root, "dist-src/LITE-LICENSE.md"), join(skill, "LICENSE.md"));
  }
  execFileSync("zip", ["-qr", "-X", out, "atelier"], { cwd: stage });
  rmSync(stage, { recursive: true, force: true });
  console.log(out);
}
