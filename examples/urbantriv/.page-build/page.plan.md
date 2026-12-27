page: Urbantriv, streetwear fashion landing page (Dribbble shot 22647564 by Sultan Adi, concept brand, name kept). Poster layout, black and mint bands, giant condensed type.
design width: 1440 (2160px shot, x0.667, page 5781px tall)
fonts: Anton (display, for a paid ultra-condensed grotesk), Figtree 400/500 (body). Brand name set as text.
motion: crisp. No scroll animations (Josh): no data-reveal, data-load, scrub or count. Hover colours only, plus the two behaviours below.
copy: verbatim from the design, lorem ipsum included.
sections (design px, owner agent):
01 hero        0-924     A  black. tag, h1 4 staggered lines + TM, nav 3 links, blurb, meta list, square Get started button over photo, footer strip  ≤768 stacked
            behaviour: none
02 products    924-1824  A  green. photo top-left, 4 giant product links with small heavy labels, giant faint "UR" behind, meta, paragraph, small photo  ≤768 stacked
            behaviour: none (hover colour on the product links)
03 slider      1824-2724 B  black. full-bleed photo left 640, copy middle, next photo peeking right, round prev/next buttons
            behaviour: arrows + a peeking next photo → 3-photo slider, prev/next loop forever (small script, .slide*)
04 dress       2724-3624 B  green. 6 staggered giant lines cut by the band's edges, photo over line 3, heavy label, meta
            behaviour: none (poster crop)
05 thread      3624-4524 C  black. paragraph, photo over the first giant line, second giant line over another photo, meta
            behaviour: words cut by both edges → two data-loop marquees, data-offset set so frame one is the reference
06 newsletter  4524-5424 C  green. heavy label, 2 photos, giant NEWSLETTER, blurb, email pill form
            behaviour: none
07 footer      5424-5781 C  black. 4 link columns, hairline with ring ends, legal row   ≤768 2 columns
            behaviour: none
notes: "UR" (02) and CRAFTING FASHION (04) are poster crops in the design, marked data-art so verify reads the cut as intended. verify still flags the cut photo in 03:
       it is the slider's next photo, moved by its own prev/next buttons, which verify doesn't recognise (it only knows behaviours.js rows).
