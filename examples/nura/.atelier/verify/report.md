# verify index.html
PASS: 0 fail, 18 warn across 3 sizes. Look at contact.png and compare.png.
Visual match 85%: 7 section(s)/box(es) below the bar, see "Compare" below and match-NN.png.

## 1440x900 (12889px tall)
- warn text under 12px: span "Today, Mon" 11px, b "Mon" 11px, span "8 Apr" 11px, span.planEventLen 11px (+50)
- warn 103 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): div.perfList marginTop 62.7px, li.isDone rowGap 10px, li.isDone columnGap 10px, li.isNow rowGap 10px
- warn 3 font families in use (Geist, Instrument Serif, Hiragino Sans): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (48px): h2#perf-title.h2.perfTitle @64, h2#ml-title.mlTitle @64, h2#price-title.h2.priceTitle @112
- warn h2 in 4 sizes: 28px, 41.0048px, 34px, 44px
- warn h3 in 4 sizes: 24px, 30px, 19px, 32px

## 768x1024 (12291px tall)
- warn text under 12px: span "Today, Mon" 11px, b "Mon" 11px, span "8 Apr" 11px, span.planEventLen 11px (+50)
- warn 10 cards stacked (11207px tall): use the swipe row unless the reference stacks them: main#main
- warn 3 font families in use (Geist, Instrument Serif, Hiragino Sans): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (36px): h2#ov-title.ovTitle @32, h2#perf-title.h2.perfTitle @32, h2#ml-title.mlTitle @32
- warn h2 in 4 sizes: 24px, 32px, 34px, 28px
- warn h3 in 3 sizes: 24px, 19px, 32px

## 390x844 (11376px tall)
- warn text under 12px: span "Today, Mon" 11px, b "Mon" 11px, span "8 Apr" 11px, span.planEventLen 11px (+50)
- warn timid type: largest h2 28px on a phone (want >= 32px)
- warn 10 cards stacked (10373px tall): use the swipe row unless the reference stacks them: main#main
- warn 3 font families in use (Geist, Instrument Serif, Hiragino Sans): keep to 1-2 (a .logo wordmark may add one)
- warn h2 in 3 sizes: 20px, 28px, 26px
- warn h3 in 3 sizes: 24px, 19px, 32px


## Behaviours (motion on, widest size)
- ok   loop .ovStatus drifts (24px in 0.9s)
- ok   loop .ovStatus has no gap at the ends
- ok   loop .logosLoop drifts (32px in 0.9s)
- ok   loop .logosLoop has no gap at the ends
- ok   loop .prodLoop drifts (3167px in 0.9s)
- ok   loop .prodLoop has no gap at the ends
- ok   loop .footMark drifts (41px in 0.9s)
- ok   loop .footMark has no gap at the ends
- ok   1 count-ups end on their HTML value
- ok   sequence 1 plays to its last frame (the reference)
- ok   plan names data-menu: on the page
- ok   plan names data-load: on the page
- ok   plan names data-loop: on the page
- ok   plan names data-count: on the page
- ok   plan names data-sequence: on the page

## Motion (motion on, widest size)
- profile: calm; 23 reveal(s), 1 load-in, 5 self-moving
- hover probed on 9 element kind(s)

Draft copy: 11 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x0.99 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | match | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.panel | 876 | 649 | 1.35 ⚠ | photo | 21 |
| 2 | overview | 1143 | 1138 | 1.00 | 83% | 17 |
| 3 | section.logos | 152 | 169 | 0.90 ⚠ | 59% ⚠ | 3 |
| 4 | performance | 1006 | 1015 | 0.99 | 80% | 9 |
| 5 | section.panel | 956 | 540 | 1.77 ⚠ | photo | 37 |
| 6 | section.panel | 1388 | 1384 | 1.00 | 96% | 4 |
| 7 | section.panel | 1046 | 1036 | 1.01 | 92% | 7 |
| 8 | section.prod | 488 | 492 | 0.99 | 75% | 6 |
| 9 | pricing | 1053 | 1088 | 0.97 | 94% | 11 |
| 10 | section.panel | 874 | 872 | 1.00 | 80% | 4 |
| 11 | section.panel | 1485 | 1480 | 1.00 | 85% | 20 |
| 12 | faq | 582 | 585 | 0.99 | 77% | 0 |
| 13 | section.panel | 864 | 433 | 2.00 ⚠ | photo | 3 |
| 14 | footer.panel | 802 | 802 | 1.00 | 71% | 2 |


Visual match: 85% for the page; the bar is 70% per section (lowered: the reference is low-res, so text is mush in it). Match is pixel structure (SSIM on 16px cells, each may slide 2px, so height drift counts in the ratio column, not here). Photos are left out (stand-ins can't match); "photo" = too little else to score.
- section.logos 59%: differs most at li.logosCard "Eightball" (x 718, y 53 in the section, 133x53); li.logosCard "Interlock" (x 1036, y 53 in the section, 106x53); li.logosCard "Capsule" (x 1355, y 53 in the section, 106x53)
Close-ups of the 3 weakest section(s): match-01.png… (reference | build, differing cells tinted, off-size boxes outlined). Open them before changing code.

### Boxes vs reference (10 found in both, 6 off by more than 8%; approximate, low-res reference)
Each box's edges found in the reference by the same scan as in the build. Size the box to the reference (padding, min-height), not the font.
| box | section | build | ref | x |
|---|---|---|---|---|
| span.focusAdd "Add new" | section.panel | 83x27 | 78x33 | w x1.06, h x0.82, -3px across |
| div.mlEvent "プレゼン準備9:00 – 10:00" | section.panel | 229x56 | ?x45 | h x1.24 |
| a.btn.btnPrimary "Get started" | pricing | 138x58 | 143x83 | w x0.97, h x0.70, +3px across |
| a.btn.btnPrimary "Plan your day" | section.panel | 149x56 | 163x58 | w x0.91, h x0.97, +5px across |
| span.chip "Assistant" | section.panel | 83x38 | 73x? | w x1.14, -8px across |
| li "Smart Routines" | section.panel | 131x40 | ?x53 | h x0.75 |