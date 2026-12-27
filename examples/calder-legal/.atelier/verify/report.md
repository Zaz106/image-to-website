# verify examples/calder-legal/index.html
FAIL: 3 fail, 24 warn across 8 sizes. Look at contact.png and compare.png.
Visual match 87%: 23 section(s)/box(es)/word(s) off, see "Compare" below and match-NN.png.

## 2560x1310 (15350px tall)
- warn text under 12px: sup "™" 11.004px
- warn timid type: h1 85.15px is 3.06x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 62.225px is 2.24x body (want >= 2.75x at desktop)
- warn h2 not on the gutter (39px): h2#products-title.h2 @133, h2#demo-title.h3 @437

## 1920x950 (11131px tall)
- warn text under 12px: sup "™" 7.98px, sup "™" 9.69px, p.uiTitle 10.6874px, p.uiAdd 10.4499px (+3)
- warn timid type: h1 61.75px is 3.06x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 45.125px is 2.24x body (want >= 2.75x at desktop)
- warn h2 not on the gutter (29px): h2#products-title.h2 @126, h2#demo-title.h3 @347

## 1440x800 (9369px tall)
- warn text under 12px: li.isCaps 11px, sup "™" 6.72px, sup "™" 8.16px, p.uiTitle 10.3784px (+6)
- warn timid type: h1 52px is 3.06x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 38px is 2.24x body (want >= 2.75x at desktop)
- warn 105 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): ul "ProductSolutionsSe" rowGap 30px, ul "ProductSolutionsSe" columnGap 30px, div.headSide rowGap 30px, div.headSide columnGap 30px
- warn h2 not on the gutter (24px): h2#demo-title.h3 @203

## 1280x720 (9079px tall)
- warn text under 12px: li.isCaps 11px, sup "™" 6.72px, sup "™" 8.16px, p.uiTitle 9.08212px (+8)
- warn 106 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): ul "ProductSolutionsSe" rowGap 30px, ul "ProductSolutionsSe" columnGap 30px, div.headSide rowGap 30px, div.headSide columnGap 30px
- warn h2 not on the gutter (24px): h2#demo-title.h3 @123

## 1024x768 (11676px tall)
- warn text under 12px: li.isCaps 11px, sup "™" 7.68px, sup "™" 8.16px, sup "™" 6.72px (+2)
- warn tap targets under 40x40: button "Show M&A" 8x8, button "Show Litigation" 8x8, button "Show Banking" 8x8, button "Show Tax" 22x8 (+11)

## 768x1024 (12082px tall)
- FAIL 5 cards in a row but not a swipe row: div.teamsView
- warn text under 12px: li.isCaps 11px, sup "™" 7.68px, sup "™" 9.6px, sup "™" 8.16px
- warn tap targets under 40x40: button "Show M&A" 8x8, button "Show Litigation" 8x8, button "Show Banking" 8x8, button "Show Tax" 22x8 (+11)

## 390x844 (10628px tall)
- FAIL 5 cards in a row but not a swipe row: div.teamsView
- warn text under 12px: li.isCaps 11px, sup "™" 7.68px, sup "™" 9.6px, p.uiTitle 9.64114px (+9)
- warn tap targets under 40x40: button "Show M&A" 8x8, button "Show Litigation" 8x8, button "Show Banking" 8x8, button "Show Tax" 22x8 (+11)

## 360x740 (10452px tall)
- FAIL 5 cards in a row but not a swipe row: div.teamsView
- warn text under 12px: li.isCaps 11px, sup "™" 7.68px, sup "™" 9.6px, p.uiTitle 9.03503px (+9)
- warn tap targets under 40x40: button "Show M&A" 8x8, button "Show Litigation" 8x8, button "Show Banking" 8x8, button "Show Tax" 22x8 (+11)


## Behaviours (motion on, widest size)
- ok   loop .logosLoop drifts (32px in 0.9s)
- ok   loop .logosLoop has no gap at the ends
- ok   plan names data-loop: on the page
- ok   plan names data-speed: on the page

## Motion (motion on, widest size)
- profile: crisp; 0 reveal(s), 0 load-in, 1 self-moving
- hover probed on 13 element kind(s)

Draft copy: 12 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x0.98 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | match | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 756 | 734 | 1.03 | photo | 11 |
| 2 | section.logos | 150 | 143 | 1.05 | 86% | 2 |
| 3 | section.aos | 1332 | 1292 | 1.03 | photo | 6 |
| 4 | products | 1127 | 1151 | 0.98 | 87% | 1 |
| 5 | teams | 1213 | 1234 | 0.98 | 95% | 4 |
| 6 | report | 1539 | 1636 | 0.94 | 90% | 16 |
| 7 | vision | 850 | 852 | 1.00 | 95% | 4 |
| 8 | security | 749 | 748 | 1.00 | 90% | 4 |
| 9 | demo | 772 | 764 | 1.01 | 66% ⚠ | 20 |
| 10 | footer | 841 | 821 | 1.02 | 81% ⚠ | 1 |


Visual match: 87% for the page; the bar is 85% per section. Match is pixel structure (SSIM on 16px cells, each may slide 2px, up to 8px on big type, so height drift counts in the ratio column, not here). Photos are left out (stand-ins can't match); "photo" = too little else to score.
- demo 66%: differs most at img "An 1840s courtroom carto" (x 730, y 154 in the section, 499x499)
- footer 81%: differs most at li "Blog" (x 499, y 19 in the section, 115x134); li "Litigation" (x 250, y 19 in the section, 77x134); a.footWord "Calder, back to top" (x 595, y 672 in the section, 154x58)
Moving rows lined up with the reference's frame before scoring: div.loop.logosLoop "Bird & BirdGoodwinCleary" (section.logos) slid -11px.
Close-ups of the 2 weakest section(s): match-01.png… (reference | build, differing cells tinted, off-size boxes outlined). Open them before changing code.

### Boxes vs reference (15 found in both, 1 off by more than 8%)
Each box's edges found in the reference by the same scan as in the build. Size the box to the reference (padding, min-height), not the font.
| box | section | build | ref | x |
|---|---|---|---|---|
| div#layer-6.layerCard "Products & InterfacesPur" | section.aos | 480x110 | 372x109 | w x1.29, h x1.01 |

### Words vs reference
680 words checked (3+ letters, not on photos or in moving rows), 20 look different in the reference. Short or similar words (meets/makes) can slip through.
Read each one in the reference: a different word, a typo, or type in another size or font.
- warn "Calder" in section.aos (x 750, y 165 in the section, 38px)
- warn "Calder" in section.aos (x 1300, y 1261 in the section, 14px)
- warn "Calder" in products (x 24, y 830 in the section, 17px)
- warn "Calder" in products (x 50, y 862 in the section, 14px)
- warn "CFIUS" in products (x 1288, y 696 in the section, 8px)
- warn "Calder" in teams (x 481, y 221 in the section, 17px)
- warn "Calder" in report (x 24, y 833 in the section, 21px)
- warn "Keller" in report (x 442, y 833 in the section, 21px)
- warn "Calder" in report (x 1266, y 865 in the section, 13px)
- warn "71%" in report (x 750, y 1015 in the section, 90px)
- warn "Calder." in report (x 1329, y 1045 in the section, 13px)
- warn "80%" in report (x 750, y 1195 in the section, 90px)
- warn "Calder." in report (x 1310, y 1225 in the section, 13px)
- warn "Erik" in vision (x 24, y 721 in the section, 14px)
- warn "Lindqvist" in vision (x 51, y 721 in the section, 14px)
- (+5): that many is usually the font, not the copy