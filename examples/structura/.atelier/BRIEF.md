# Brief for section agents (Structura recreation, Atelier skill)

You are one of 3 agents rebuilding one landing page from a screenshot with the Atelier skill (/home/user/atelier/skills/atelier/SKILL.md; read it, then breakpoints.md, patterns.md, principles.md, assets.md as needed).

Working dir: /home/user/atelier/examples/structura
- Reference at design scale: .atelier/ref/ref1440.png (1440x4962). Crop your part and look at it. Sharp original: /tmp/st/page.png (2000 wide). The numbers in .atelier/page.plan.md are measured: build to them.
- Shared, DO NOT EDIT: tokens.css, base.css, atelier.js, fonts/, sections/00-shared.css, .atelier/*, other agents' files. Need something changed? Use a section-local custom property and say so in your report.
- You own ONLY sections/NN-name.html + .css for your numbers, img/NN-*.webp, and img/CREDITS-<letter>.md. Fragments go in <body> in order. Agent A's first file holds <header> then opens `<main id="main">`; agent C's 07 file closes `</main>` before `<footer>`. Others are just <section>.
- Prefix classes with the section's short name (hero, about, serv, proj, cta, foot; header: head). Reuse .container .btn .btnPrimary .label .logo .arrowLink, <svg><use href="#mark"/></svg>, <use href="#arrow"/>.
- HARD RULE from the owner: NO scroll animations. No data-reveal, data-load, data-scrub, data-loop, data-autoplay, sticky or parallax. Only quiet hovers (colour, data-hover="zoom" on photos, arrow nudge).
- Photos: real stock photos that closely match the reference's subject, light and crop. Never crop photos out of the reference. No drawn stand-ins or gradients. Pexels by id works keyless: https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=2000. Find ids with web search ("<description> site:pexels.com"; WebSearch or mcp__Parallel_Search__web_search / image_search via ToolSearch), then `assets.mjs sheet pexels:<id> ...` to see candidates and `assets.mjs pick` (run it from a private temp dir or pass --out there so agents don't overwrite each other's candidates). Look at many candidates; the photo match matters most on this page. Every image: WebP, 2x of its slot, width/height, alt, lazy below the hero. `export NODE_USE_ENV_PROXY=1` for node network.
- Rem units, spacing on the 4px scale (measured odd sizes like 443x740 photo boxes are fine as sizes). Text is 4.5:1.
- Preview: `sh .atelier/assemble.sh`, but other agents run it too, so for your own shots assemble into a private temp dir copy or tolerate missing sections. Screenshot with Playwright (require('playwright'); chromium.launch()) at 1440x900, compare with the reference crop, then 1920, 1024, 768, 390, 360: no sideways scroll, sensible stacking, tap targets ≥ 44px.
- Keep scripts quick (under a minute). Do NOT git commit or push. Touch nothing outside examples/structura (temp files in /tmp/st/<letter>).
- Reply with: files, images + sources, section heights at 1440 vs the reference, anything not matched. Be brief.
