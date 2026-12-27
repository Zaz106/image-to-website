page: consulting firm landing (Framer-style), light with black middle band, serif display + grotesk body, accent black, lime send dot
fonts: display Newsreader 400; body Geist 400/500/600. Design width 1440 (ref 586 wide, x2.457), container 1200, gutter 120
01 header   announcement bar 32; sticky header 64: text logo | 5 links (2 with chevrons) | Contact + black pill   ≤1024 menu
            behaviour: chevrons → data-dropdown; sticky → data-header
02 hero     centred pill + h1 2 lines + lead + 2 buttons; card row 468 tall: chat 560 | quote 364 | photo 348, gap 8
            behaviour: cards cut by both screen edges, no arrows, chat card repeats → data-loop drift 26px/s, data-drag, offset 0.145
            behaviour: chat card bubbles + typing dots → data-sequence
03 logos    caption + 5 logos in a ~860 window, left logo faded
            behaviour: logos faded at the end → data-loop marquee (loopFade)
04 problems h2 2 lines + arrows right; 4th card cut at the gutter; image 350x446, label centred, caption 3 lines
            behaviour: cut at the content edge + arrows → data-loop data-snap data-drag, loops both ways; ≤768 dots
05 bring    split: eyebrow, h2 1 line, lead, button, 3 features | chat panel 564x510 on blurred photo
            behaviour: chat bubbles + typing dots → data-sequence data-repeat
06 move     split: ticker panel 564x584 | eyebrow, h2, lead, button, quote + avatar
            behaviour: list clipped top/bottom, one item white → data-ticker start 3
07 industries full-bleed photo, eyebrow + 5 big centred lines (66px)       statement 100svh
            behaviour: stacked lines over photo → data-scrub
08 stats    black; small h2; 4 rows label | number 72px
            behaviour: big numbers with units → data-count
09 clients  black; h2 + white pill; dark cards 466x465 cut by both screen edges; fine print
            behaviour: cut both edges, no arrows → data-loop drift 18px/s, data-drag, offset 0.32
10 testimonials eyebrow; quote cards 840 with left rule, 2nd cut by the right edge; arrows below
            behaviour: cut right + arrows → data-loop data-snap data-drag, window from the gutter
11 insights eyebrow + h2 + All articles; 3 static cards                    ≤768 swipe row (data-swipe)
12 faq      split: eyebrow + h2 | 6 beige accordion rows
13 strip    9 logos full-bleed, cut both edges
            behaviour: cut both edges → data-loop marquee
footer      blurred gold photo; centred newsletter; brand + 3 link columns; legal row
assets:     Pexels photos (CREDITS.md); blurred backdrops are blurred real photos; client logos set as text (fictional brands)
