# Atelier

A Claude skill that recreates a web page from **one input** (a screenshot, a design image or a Figma link) as responsive, production-ready code that fits your project, and then proves it with Playwright at every screen size.

```
you:    [drop landing-page.png] build this
agent:  reads your project → measures the image → plans sections → builds → verify loop → report
```

## What it does

1. **Reads your project** first (framework, Tailwind or CSS, tokens, components, fonts) and builds inside it. No project: clean static HTML/CSS/JS.
2. **Measures the reference** with `ref.mjs`: palette, accent, section bands, scale to the design width, readable crops.
3. **Plans** each section with its layout at desktop and its mobile pattern.
4. **Builds** with one token set, fixed breakpoints (`1600 / 1440 / 1280 / 1024 / 768 / 480 / 360`) and modern patterns: 3+ cards become a swipe row on phones (snap, peek, edge cards on the gutters, dots 0.5rem apart), nav becomes a menu, splits stack in reading order.
5. **Fills the gaps** the image can't show: hover and focus states, mobile layouts, menu, form states, copy for unreadable text, placeholders for photos.
6. **Verifies in a loop** with `verify.mjs`: screenshots at 3–16 sizes, checks for overflow, tap targets, text size, card rows, gutters, heading consistency, reduced motion and the mobile menu, a contact sheet of every size and a section-by-section compare with the reference.

## Install

**Claude Code (plugin):**
```
/plugin marketplace add Zaz106/atelier
/plugin install atelier@atelier
```

**Claude Code (manual) or claude.ai:** copy `skills/atelier/` into `~/.claude/skills/` (or `.claude/skills/` in a project), or zip that folder and upload it under Settings > Capabilities > Skills.

**Other agents:** point them at `skills/atelier/SKILL.md`.

The scripts need Node 18+ and Playwright (`npm i -D playwright && npx playwright install chromium`).

## Example

`examples/parloa/` is the test build from a 236px-wide screenshot of a SaaS landing page (brand swapped to "Velora", photos replaced by tone-matched placeholders). `verify.mjs --set core` passes at all 8 sizes; see `.atelier/verify/contact.png` and `report.md`.

```
cd examples/parloa
node ../../skills/atelier/scripts/verify.mjs --page index.html --set core
```

## How it's built

See [docs/architecture.md](docs/architecture.md) for the pipeline, the verify loop and the design decisions. `site-kit/` is the original build kit whose breakpoint and scale rules the skill is built on.

## Layout

| Path | What |
|---|---|
| `skills/atelier/SKILL.md` | The workflow and rules (always loaded, ~1.2k tokens). |
| `skills/atelier/references/` | Loaded per step: context, intake, tokens, breakpoints, patterns, components, motion, gaps, verify. |
| `skills/atelier/scripts/` | `ref.mjs` (read the reference), `verify.mjs` (the check loop), `lib.mjs`. |
| `skills/atelier/assets/`, `templates/` | `base.css`, `tokens.css`, `atelier.js` (swipe dots, menu, reveal), a page skeleton. |
| `examples/` | Test builds. |
| `.claude-plugin/` | Plugin and marketplace manifests. |
