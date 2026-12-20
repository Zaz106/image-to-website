# Atelier Pro

One image or Figma link in, the same page out: responsive, production-ready HTML/CSS built in the
context of your site, with real photos, real logos and real fonts, and checked with Playwright at
8 screen sizes before it's handed over.

## Install

**Claude Code**: unzip into your skills folder:

```
mkdir -p ~/.claude/skills && unzip atelier-pro-v2.0.0.zip -d ~/.claude/skills/
```

(or `.claude/skills/` inside one project). Restart Claude Code; it loads the skill when you ask it to
build a page from an image.

**Claude.ai / Claude desktop**: Settings > Capabilities > Skills > Upload skill, and choose the zip.
Running the scripts needs code execution turned on.

**Other agents** (Cursor, Codex, Gemini CLI): put the folder in the agent's skills directory, or point
the agent at `atelier/SKILL.md`.

## Needs

- Node 18+ and Playwright: `npm i -D playwright && npx playwright install chromium`
- Optional, for the best photo search: a free `PEXELS_API_KEY` or `UNSPLASH_ACCESS_KEY`
- Behind a corporate proxy on Node 22+: `NODE_USE_ENV_PROXY=1`

## Use

Give the agent one image (a screenshot, a Dribbble shot, a Figma export or link) and say what it is:

> Build this as our new landing page. Brand: Northfield. Fonts and logo are in /brand.

It reads the reference, finds real assets, sets tokens on a 4px scale, builds every section with
mobile patterns (swipe rows with dots, menus, accordions) and the behaviour the still implies
(infinite carousels and marquees, tickers, chat sequences, count-ups, dropdowns), then loops `verify.mjs` until all 8 sizes
pass. You get `index.html`, the CSS and JS, WebP images with credits, and a report of what it filled in.

Give it your fonts, logo and photos when you have them: it uses what you give it first.

## Support

Updates and questions: through the marketplace you bought it from.

Licence: see LICENSE.md. Single user; pages you build are yours.
