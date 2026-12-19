# Marketplace listing (Agensi, SkillHQ)

Paste these fields into each marketplace's listing form. Price: $7 one-time ($5 launch price for the first 100 buyers).

## Title

Atelier: screenshot to production page, pixel-faithful

## One-liner (≤ 120 characters)

One image or Figma link in, the same page out: responsive, real assets, checked by Playwright at 8 screen sizes.

## Description

Most agents "redesign" your reference: generic fonts, gradient blobs where photos should be, made-up logos, headings two sizes too small, and a page that scrolls sideways on a phone. Atelier builds **exactly what it's given**.

- **Measures, doesn't guess.** It reads the image's palette, section heights, gaps and column widths, and sizes type from real line widths, all on a 4px spacing scale.
- **Real assets only.** It finds real photos (Pexels, Unsplash, Wikimedia), real customer logos and real fonts, compresses them to WebP with srcset, and credits every one. With no logo, it sets the brand name as text, never an invented mark.
- **Responsive by design.** It uses fixed breakpoints from 2560 to 360, swipe rows with dots on phones, drag and arrows on desktop, full-screen statement sections, a menu, accordions and tabs.
- **Proven before hand-off.** A Playwright loop at 8 screen sizes fails on sideways scroll, broken images, missing fonts, unusable rows and tiny tap targets. It also writes a side-by-side comparison with your reference.
- **Fits your project.** It reads your stack, tokens and components first. With no project, you get clean HTML/CSS/JS.

## What you get

The skill (SKILL.md plus 11 reference guides), 4 Playwright scripts (ref, measure, assets, verify), a base CSS and JS kit, and a page template. Its only dependency is Playwright.

## Requirements

Claude Code, Claude.ai (with code execution), or any agent that reads SKILL.md · Node 18+ · Playwright with Chromium · optional free Pexels or Unsplash key.

## Media to upload

1. A before/after video: the reference image, then a build without Atelier, then a build with it (1440 and phone, about 40 seconds).
2. The contact sheet of all 8 sizes (`examples/institute-of-health/.atelier/verify/contact.png`).
3. The comparison image (`compare.png`).

## Tags

web design, landing page, frontend, Figma to code, screenshot to code, responsive, Playwright, HTML CSS
