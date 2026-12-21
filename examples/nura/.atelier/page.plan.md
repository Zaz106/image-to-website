page: Nura, AI day-planner app landing (Framer template, brand kept: fictional template brand). Light, white page with
      rounded panels inset 12px (dark + photo panels between light ones). Neo-grotesk sans everywhere, one serif italic phrase.
design width: 1440 (ref 867px, x1.661, page ~13000px tall)
fonts: Geist 400/500 (closest free match to the reference grotesk), Instrument Serif italic (hero "better plan"). Wordmark NURA set as text.
motion: calm (lifestyle photography, soft gradients); hero data-load; data-reveal rise; cards data-hover="lift"
shared: tokens.css (do not edit), sections/00-shared.css (.panel .panelDark .chip). Content gutter 64px from viewport.
sections (src y in the 867px image; owner agent):
01 header+hero      0-578    A  photo panel 100svh, NURA top-left, square menu button top-right (data-menu panel), centred h1 2 lines w/ serif italic "better plan", sub, white small button. behaviour: menu
            behaviour: menu button → data-menu; data-load entrance
02 overview         585-1270 A  light panel: chip "Overview" + statement (dark 2 lines + muted 3 lines) offset right of centre; wide photo (woman with straw hat, sunlight); ticker row of 4 status phrases with ✦. behaviour: status row drifts as a loop (data-loop)
            behaviour: status row → data-loop
03 logos            1280-1375 A light cards row (CoreOS, Lightbox, Eightball, Interlock, Capsule…) cut by right edge → data-loop drift
            behaviour: cut by right edge → data-loop
04 performance      1375-1950 A no panel: chip + h2 2 lines; 4 cards: photo w/ NURA overlay, plan card w/ checklist, dark 58% stat (data-count), testimonial w/ 3 photos. ≤768 swipe row
            behaviour: 58% → data-count
05 planning         1990-2580 B photo panel of colourful abstract gradient (real photo), centred white glass card: chip, h2, phone checklist UI
            behaviour: checklist ticks in one by one → data-sequence
06 focus            2590-3425 B dark panel: chip + statement like 02; gradient image panel with dark dashboard UI (sidebar, calendar w/ 9 lit, todo list, my day)
            behaviour: none (static UI)
07 multi-language   3430-4060 B light panel: chip + h2; white card with gradient image + translation UI (left) and 3 feature texts (right). Japanese text in UI.
            behaviour: none
08 productivity     4100-4290 C no panel: huge word marquee "Productivity" with photo pills, cut at both edges → data-loop drift (words + photos alternate)
            behaviour: text marquee → data-loop
09 pricing          4360-4995 C light panel: gradient banner card w/ h2, sub, Monthly/Yearly toggle (switches prices); 3 plan cards with features list
            behaviour: Monthly/Yearly switch (CSS :has)
10 testimonials     5000-5530 C light panel: left chip, photo, h2, button; right quote card + video card w/ play button (opens/plays)
            behaviour: play button → popover (no free video reachable)
11 assistant        5537-6430 D dark panel: chip + statement; gradient image panel with phone mockup UI
            behaviour: none
12 faq              6440-6790 D light panel: chip, h2, "Ask a question →"; 3 accordion items (+ icon) right. behaviour: accordion
            behaviour: accordion (details name=faq)
13 cta              6800-7320 D photo panel (woman among flowers, dark): NURA, h2 3 lines, 4 tag chips, text + white button right
            behaviour: none
14 footer           7325-7810 D light panel: blurb + 4 socials; 3 link columns; giant NURA ✦ wordmark row cut at right → data-loop; legal row
            behaviour: wordmark → data-loop
