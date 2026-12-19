---
name: atelier
description: Recreate a web page from a screenshot, design image or Figma link as production-ready, responsive code that fits the user's project. Use when asked to build, clone, recreate or implement a page, landing page or section from an image, mockup or Figma frame.
---

# Atelier: image or Figma → responsive page

Build what the reference shows, at its proportions, inside the user's project, then prove it at every screen size with Playwright. One input is enough: an image or a Figma link. Everything else (tokens, states, mobile layouts, copy the image can't show) you work out with the rules here.

## Budget rules (read first)

Images are the expensive part. Keep every look deliberate:
- Look at the full reference once, via `overview.png`. Open a `band-NN.png` only while building that band.
- Each loop, read `report.md` first, then `contact.png`. Open a full-size shot only for a size the report flags.
- Load a reference file only when its step says so. Don't re-read files you've already read this session.
- Iterate with `--set quick`; run `--set core` once at the end. Stop after 5 loops and report what is left.

## Workflow

Copy this checklist and keep it updated:

```
- [ ] 1 Context    read the project (stack, tokens, components, fonts)
- [ ] 2 Intake     ref.mjs on the image (or Figma screenshot); write page.plan.md
- [ ] 3 Tokens     tokens from ref.json + plan, snapped to the scale
- [ ] 4 Build      section by section, desktop first, every breakpoint
- [ ] 5 Verify     verify.mjs loop until PASS and it looks right
- [ ] 6 Report     what was built, what was inferred, what to check
```

**1 Context.** Read [references/context.md](references/context.md). Find the stack, the existing tokens and components, and reuse them. No project → standalone static HTML/CSS/JS using `assets/`.

**2 Intake.** Run, from the skill folder or with absolute paths:

```
node scripts/ref.mjs <image> --out .atelier/ref
```

It prints the size, palette, accent and section bands, and writes `overview.png` (numbered bands) and `band-NN.png` crops. For a Figma link, follow the Figma path in [references/intake.md](references/intake.md) first. Then write `.atelier/page.plan.md` as described in [references/intake.md](references/intake.md): one line per section with its layout, components and its mobile pattern. The plan is the contract; the rest of the work follows it.

**3 Tokens.** Read [references/tokens.md](references/tokens.md). Fill `tokens.css` (or the project's theme) from the measured values. Every colour, font, radius, shadow, duration in the build comes from a token.

**4 Build.** Read [references/breakpoints.md](references/breakpoints.md) and [references/patterns.md](references/patterns.md) before the first section; [references/components.md](references/components.md) and [references/motion.md](references/motion.md) when a section needs them. Build at 1920 wide first, matching the reference's proportions, then step down through the breakpoints. Where the reference is silent (hover, focus, mobile, unreadable text, missing states), follow [references/gaps.md](references/gaps.md): fill it in, don't leave it blank or ask.

**5 Verify.** Serve the page (or use the file path) and loop:

```
node scripts/verify.mjs --page <url|file> --ref .atelier/ref/ref.png --set quick
```

Fix every FAIL. Fix or justify every warn. Look at `contact.png` (all sizes) and `compare.png` (reference | build) each loop and fix what looks wrong even if the report passes: the checks catch mechanics, not taste. Finish with `--set core`. Details and what to look for: [references/verify.md](references/verify.md).

**6 Report.** Short: sections built, tokens chosen, everything inferred (copy, states, images, mobile layouts), anything snapped more than 15% from the reference, verify result and the remaining warnings.

## Non-negotiables

- Fit the project: its framework, styling system, components and naming win over `assets/`.
- Breakpoints `1600 / 1440 / 1280 / 1024 / 768 / 480 / 360`, `max-width`, desktop first. Above 1920 the page scales; no wider layouts.
- Sizes in `rem`. Raw values live only in tokens. One section padding, one gutter, one size per heading level, two button sizes.
- Every row of 3+ cards becomes a swipe row at ≤768: snap, next card peeks, first and last cards on the gutters, dots 0.5rem apart.
- Real HTML: one `h1`, landmarks, buttons are `<button>`, links are `<a>`, images have `alt`, width and height.
- Keyboard and `:focus-visible` on everything interactive; 4.5:1 text contrast; `prefers-reduced-motion` honoured.
- Never ship pixels cropped from the reference as final assets. Use placeholders that match tone and ratio, and list them.
- Done means `verify.mjs` PASS at `--set core` and you have looked at the images.
