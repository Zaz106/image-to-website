# Brief for section agents (Nura recreation, Atelier skill)

You are one of 4 agents rebuilding a landing page from one screenshot with the Atelier skill
(repo /home/user/atelier, skill at skills/atelier/SKILL.md: read it first, then the references its steps name:
breakpoints.md, patterns.md, principles.md, behaviours.md, motion.md, assets.md, gaps.md as needed).

Working dir: /home/user/atelier/examples/nura
- Reference: .atelier/source-cropped.png (867x7820, low-res phone capture of a 1440 desktop page; x1.661 to design px).
  Design-scaled ref for scripts: .atelier/ref/ref.png (+ ref.json, bands). Crops of the source per 1000px: /tmp/nura-0..7.png.
- Plan: .atelier/page.plan.md (your sections, src y ranges, behaviours). Read it.
- Shared, DO NOT EDIT: tokens.css, base.css, atelier.js, fonts/, sections/00-shared.css, .atelier/shell.html, other agents' files.
  If you need a shared token changed, use a section-local custom property instead and mention it in your report.
- You own ONLY: sections/NN-name.html + sections/NN-name.css for your section numbers, images img/NN-*.webp (prefix with your
  section number), and img/CREDITS-<letter>.md. Each section file is a fragment that goes inside <body>, in order:
  01 holds the <header> and the hero <section>; the shell has no <main>, so agent A's 01 file opens `<main id="main">` after the header and agent D's 14 file closes `</main>`
  before the <footer>. Every other file is just <section class="panel ..."> blocks.
- Prefix every class you write with your section's short name (e.g. .hero*, .ov*, .logos*, .perf*, .plan*, .focus*, .ml*,
  .prod*, .price*, .testi*, .asst*, .faq*, .cta*, .foot*) so CSS never collides. Use .panel/.panelDark/.chip from 00-shared.css,
  .container/.btn/.btnPrimary/.btnSmall/.lead/.h2 from base.css, and atelier.js data-* behaviours.
- Preview the whole page: `sh .atelier/assemble.sh` (regenerates index.html + page.css from all fragments; safe to run any time),
  then screenshot with Playwright (require('playwright'), chromium.launch()) at 1440 wide and compare your bands with the reference
  crop scaled to 1440. Also check 1024, 768, 390 and 360: no horizontal scroll, sensible stacking, swipe rows on mobile per the skill.
  Measure with skills/atelier/scripts/measure.mjs (ref bands, --page --selector, --fit for type sizes against line widths).
  You may run verify.mjs on the whole page but only fix your own sections.
- Images: real photos only (no gradient stand-ins). Pexels images by id work keyless: https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=2000
  (find ids with WebSearch). Use skills/atelier/scripts/assets.mjs (`image`, `webp`, `logo`, `icon`) to download and convert to WebP.
  Node needs `export NODE_USE_ENV_PROXY=1` for network. The abstract colourful "gradient" backdrops in the reference are photos/renders:
  find real abstract photos (silk, light leaks, colour-smoke, aurora/mountain abstract) on Pexels that match the colours.
  UI mock-ups (checklists, calendars, phone screens) are built in HTML/CSS, not images. Brand "Nura" is the template's fictional brand: keep it.
  The NURA wordmark is set as text (letter-spaced bold wide sans; no invented mark). Unreadable text: write fitting copy, mark data-copy="draft".
- Match the reference at 1440: section heights (design px = src px x 1.661), gutters (content starts 64px from viewport edge),
  type sizes, card sizes, radii, colours. Spacing on the 4px scale. Fonts: Geist 400/500, Instrument Serif italic (hero only).
- Do NOT git commit or push. Do not touch the repo outside examples/nura.
- When done, reply with: files you wrote, behaviours built, images + sources, anything you could not match, and the
  heights of your sections at 1440 vs the reference.
