# Brief for section agents (Urbantriv recreation, image-to-website skill)

You are one of 3 agents rebuilding one landing page from a design image. Repo /home/user/atelier, skill skills/image-to-website/SKILL.md (read it, then
references/breakpoints.md and principles.md; behaviours.md only if your section has one). Work in /home/user/atelier/examples/urbantriv.

- Reference: .page-build/ref/ref.png (2160 wide = 1.5x design px). Crops at 1440 design px, 1000px tall each: /tmp/ut/c0.png (y 0-1000) … /tmp/ut/c5.png. Plan: .page-build/page.plan.md.
- Shared, DO NOT EDIT: tokens.css, base.css, behaviours.js, fonts/, img/ (photos are ready, with -1x halves for srcset), sections/00-shared.css, .page-build/*. Read tokens.css
  and 00-shared.css first: .band/.bandDark/.bandGreen, .mega (160px lines), .heavy (32px labels), .megaLine, .meta (the 2022 list), .tag (italic URBANTRIV), .photo, and --u.
- You own ONLY sections/NN-name.html + .css for your numbers. Fragments go in <body> in order. 01 opens with <header> (tag + nav; it overlays the hero), then `<main id="main">`;
  06 closes `</main>`; 07 is the <footer>. Everything else is one <section class="band …" aria-labelledby>. Prefix your classes: .hero .prod .slide .dress .thread .news .foot.
- Fidelity: exact at 1440 wide: every line of type, photo, label and button within ~4px of the reference, section heights exactly 900px (hero 924, footer 357). Read positions off the
  reference with measure.mjs and by pixel, not by eye. It is an overlapping poster: position: absolute (or grid) in calc(N * var(--u)) inside a section with a fixed height in --u is
  right above 768px. Small text stays rem (never below 12px). Between 769 and 1440 everything placed in --u shrinks together; check small text doesn't collide at 1024.
  Above 1440 html font-size scales, so nothing else is needed. Avoid 100vw and total widths of 90u (scrollbar): anchor right-hand things to the right edge or use %.
- ≤ 768: normal flow, stacked, gutters var(--gutter), type stays huge (.mega is 16.5vw there: check the longest line fits; override per section), photos full width or full bleed. Check 390 and 360 too.
- Copy verbatim from the design, lorem ipsum and spelling included. Colours, sizes: sample the reference; section-local custom properties if a shared token is off (and tell me).
- NO scroll animations of any kind, no data-reveal, no data-load. Only hover/focus colour changes and the behaviours in the plan. Real links/buttons, alt, width/height, focus states,
  loading="lazy" except the hero. Spacing on the 4px scale for normal gaps; measured poster offsets may be exact.
- Preview: `sh .page-build/assemble.sh` builds index.html + page.css from all fragments (safe any time; other agents' parts may be missing). To work undisturbed, build your own preview file in
  /tmp/ut/<letter>/ if needed. Screenshot with Playwright (require('playwright'), works from any dir) at 1440, reducedMotion 'reduce', and diff against the reference crop. Iterate until it lines up.
  Then check 1920, 1024, 768, 390, 360: no horizontal overflow, no collisions.
- No git, no network, nothing outside your files and /tmp/ut/<letter>/. Don't spawn agents.
- Reply briefly: files, section heights at 1440 vs reference, anything that couldn't match or any shared value that should change.
