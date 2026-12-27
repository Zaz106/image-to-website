<p align="center"><img src="brand/media/social-1280x640.png" alt="Atelier: one screenshot in, the same site out" width="100%"></p>

# Atelier

A Claude skill that recreates a web page **exactly as shown** in one input (a screenshot, a design image or a Figma link) as responsive production code that fits your project, with real photos, logos and fonts, and proves it with Playwright at every screen size.

```
you:    [drop landing-page.png] build this
agent:  reads your project → measures the image → finds the real assets → builds → verify loop → report
```

<p align="center"><img src="brand/media/compare-scroll.webp" alt="A health-education page screenshot, Claude without a skill, and Claude with Atelier, scrolling together" width="100%"></p>

## What it does

1. **Reads your project** first (framework, Tailwind or CSS, tokens, components, fonts, existing assets) and builds inside it. No project: clean static HTML/CSS/JS.
2. **Measures the reference** instead of guessing: `ref.mjs` (palette, accent, sections, scale, design width) and `measure.mjs` (the real gaps, edges and column widths, on a 4px scale).
3. **Finds real assets**: `assets.mjs` searches Pexels, Unsplash, Openverse and Wikimedia (or takes your web-search finds), shows a contact sheet to pick from, and saves WebP with srcset and credits. Real logos from Wikimedia, the brand's own site or Simple Icons. Fonts identified and self-hosted. No logo given? The brand name as text, never an invented mark.
4. **Builds** to fixed breakpoints (`1600 / 1440 / 1280 / 1024 / 768 / 480 / 360`) with modern patterns: 3+ cards become a swipe row on phones (snap, peek, edge cards on the gutters, dots 0.5rem apart), rows wider than the screen get mouse drag and arrows on desktop, statement sections fill the screen, text on photos sits on fading scrims.
5. **Builds the behaviour, not just the frame** (v2): a screenshot is one frame of a moving page, so it reads the cues (cards cut by the screen edge, a clipped list with one item lit, typing dots, big stats, chevrons) and builds what they point to: seamless infinite loops and marquees, sliders that never end, vertical tickers, chat sequences, count-ups, scroll-scrubbed text, autoplay tabs, dropdowns (`references/behaviours.md`, all in `atelier.js`).
6. **Verifies in a loop** with `verify.mjs`: 3 to 16 screen sizes with real scrollbars and touch emulation; fails any sideways overflow, stray scrollbar, placeholder image, missing font, unusable overflowing row, tiny tap target or broken menu; fails a cut-off row that doesn't move; runs every loop, ticker, sequence and count-up with motion on to prove it moves, wraps without a gap and stops under reduced motion; warns on spacing off the 4px scale; writes a contact sheet of every size and a section-by-section compare with the reference.
7. **Scores how close it looks** (v2.1): with a reference, every section gets a pixel-level visual match (structural similarity on 16px cells, photos left out, a little slack on giant type), the places it differs most with the element under them, and a size check of every button, input and card against the same box in the reference ("See all team is 190px wide, the reference 271px"), and a look-up of every word so one wrong word shows even in a section that scores well. Close-ups of the weakest sections show reference and build side by side. Section heights and 4px spacing are still checked separately.
8. **Moves like a finished site, not a template** (v2.1): its own motion system (`references/motion.md`): one profile per site read from the reference (calm, crisp or lively), set durations and easings as tokens, one reveal style, a staggered hero load-in, quiet hover states and full reduced-motion support. `verify.mjs` warns when motion is overdone: transitions on `all` or layout properties, anything over 1s, more than one reveal style, cards that lift or grow too much, too many things moving at once.

## Install

Atelier comes in two editions. **Pro** (paid, single-user licence in `LICENSE.md`) is the whole skill: [get it on Agensi](https://www.agensi.io/skills/atelier-screenshot-to-website). **[Lite](https://github.com/Zaz106/atelier-light)** (free, MIT) is the workflow, the references and the verify loop, without the asset finder (`assets.mjs`) and the measuring tools (`measure.mjs`). Each zip has a `README.md` with install steps.

**Build the zips:** `node tools/package.mjs` writes `dist/atelier-pro-v<version>.zip` and `dist/atelier-lite-v<version>.zip` (each one `atelier/` folder with `SKILL.md` at its top, plus a README and licence). The version comes from `.claude-plugin/plugin.json`.

**Use it yourself:** `cp -r skills/atelier ~/.claude/skills/`, or `/plugin marketplace add Zaz106/atelier` while you have access to this repo.

Needs Node 18+ and Playwright (`npm i -D playwright && npx playwright install chromium`). Optional: `PEXELS_API_KEY` or `UNSPLASH_ACCESS_KEY` for the best photo search (both free).

## Examples

Each built from one image, with no other input.

`examples/positivus/` is a Figma test: a marketing-agency home page from a Community file link. Visual match 94% at 1440, the closest build yet.

`examples/calder-legal/` is a phone screenshot of a legal-AI home page (brand renamed "Calder"). The hero sculpture and the seven glass layers are our own Blender renders, the layer list tours itself with a pause bar, and the practice areas are an infinite focus carousel. Visual match 88% at 1440, page height within 1%.

`examples/verra-law/` is a live-URL test: a boutique law firm's Webflow home page, captured with Playwright and the browser (brand renamed "Verra", placeholder address). The pinned hero grows its photo from a centred portrait to full screen as you scroll, text reveals line by line, photos drift in their frames, the team portraits stagger with parallax, the header gets a progressive blur, and the Menu button opens a layered split-screen menu. Literata and Hanken Grotesk stand in for the paid New Spirit and Halyard Display; 8 Pexels photos (CREDITS.md). Page height 6789px vs the reference's 6785px at 1440; `verify.mjs` PASS at 1920, 1024 and 390.

`examples/halden-moore/` is the v2 behaviour test from a 586px-wide screenshot of a consulting-firm landing page (brand renamed "Halden Moore"). Every moving part the still implies is built: the hero cards drift as a seamless loop (drag to throw them), both logo rows are marquees, the problem cards are an infinite slider (arrows never stop, drag, dots on phones), the chat panels play in, the "how we move" list is a vertical ticker, the industries brighten as you scroll, the stats count up, the dark client cards drift, the testimonials slide from the gutter, the nav has dropdowns. `verify.mjs` passes with its Behaviours block all ok; section heights within 3% of the reference at 1440.

<p align="center"><img src="brand/media/responsive.webp" alt="Halden Moore resized live from 1440px down to a phone" width="100%"></p>

`examples/institute-of-health/` is the from-scratch test from a 736px-wide screenshot of a health-education landing page (brand renamed "Institute of Vitality"). 16 Pexels photos, Host Grotesk for a paid Lay Grotesk, type sizes fitted from line widths, a focus carousel, tabs with a thumbnail strip, a bleed-right testimonial row with a progress line, and a no-JS accordion. `verify.mjs --set core` passes at all 8 sizes with 0 warnings.

<p align="center"><img src="brand/media/velora-compare.jpg" alt="A 236px screenshot, Claude without a skill, and Claude with Atelier" width="100%"></p>

`examples/parloa/` is the first test build from a 236px-wide screenshot of a SaaS landing page (brand renamed "Velora"). Real photos from Pexels, real logos from Wikimedia Commons, Newsreader + Geist self-hosted. `verify.mjs --set core` passes at all 8 sizes: see `.atelier/verify/contact.png` and `report.md`, and `img/CREDITS.md` for every asset's source.

```
cd examples/parloa
node ../../skills/atelier/scripts/verify.mjs --page index.html --design-width 1440 --set core
```

## Layout

| Path | What |
|---|---|
| `skills/atelier/SKILL.md` | Workflow and rules (always loaded, ~1.5k tokens). |
| `skills/atelier/references/` | Loaded per step: context, intake, behaviours, assets, tokens, breakpoints, patterns, principles, components, motion, gaps, verify. |
| `skills/atelier/scripts/` | `ref.mjs` read the reference · `measure.mjs` spacing and type sizes (`--fit`) · `assets.mjs` photos, logos, icons, fonts, WebP · `verify.mjs` the check loop · `match.mjs` visual match and box sizes vs the reference · `motion.mjs` motion checks · `lib.mjs`. Only dependency: Playwright. |
| `skills/atelier/assets/`, `templates/` | `base.css`, `tokens.css`, `atelier.js` (swipe dots, drag, arrows, progress, focus carousel, infinite loops and marquees, ticker, sequence, count-up, scrub, autoplay tabs, dropdowns, header states, menu, reveal), a page skeleton. |
| `examples/` | The test builds (their `base.css` and `atelier.js` are copies of the skill's). |
| `tools/package.mjs`, `dist-src/` | Builds the Pro and Lite zips; their READMEs and the Lite licence. |
| `docs/architecture.md` | The pipeline, the loop and the decisions, as Mermaid diagrams. |
| `.claude-plugin/` | Plugin and marketplace manifests. |
