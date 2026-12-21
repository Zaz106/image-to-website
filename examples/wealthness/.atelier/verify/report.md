# verify examples/wealthness/index.html
PASS: 0 fail, 9 warn across 8 sizes. Look at contact.png and compare.png.
Visual match 85%: 3 section(s)/box(es) below the bar, see "Compare" below and match-NN.png.

## 2560x1310 (8730px tall)
- warn h2 not on the gutter (70px): h2.h3 @686, h2#care-title.h2.careTitle @87, h2#runner-title.lead.runnerLead @87
- warn h2 in 3 sizes: 49.4895px, 84.4233px, 64.0452px

## 1920x950 (6331px tall)
- warn h2 not on the gutter (51px): h2.h3 @497, h2#care-title.h2.careTitle @63, h2#runner-title.lead.runnerLead @63
- warn h2 in 3 sizes: 35.8893px, 61.223px, 46.445px

## 1440x800 (5940px tall)
- warn h2 not on the gutter (48px): h2.h3 @471, h2#care-title.h2.careTitle @60, h2#runner-title.lead.runnerLead @60
- warn h2 in 3 sizes: 34px, 58px, 44px

## 1280x720 (5960px tall)
- warn h2 not on the gutter (40px): h2.h3 @360
- warn h2 in 3 sizes: 34px, 58px, 44px

## 1024x768 (6713px tall)
- warn h2 in 3 sizes: 34px, 44px, 32px

## 768x1024 ok
## 390x844 ok
## 360x740 ok

## Behaviours (motion on, widest size)
- ok   loop .ruler drifts (12px in 0.9s)
- ok   loop .ruler has no gap at the ends

## Motion (motion on, widest size)
- profile: calm; 16 reveal(s), 1 load-in, 2 self-moving
- hover probed on 5 element kind(s)

Draft copy: 1 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x0.99 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | match | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 800 | 570 | 1.40 ⚠ | photo | 10 |
| 2 | about | 787 | 788 | 1.00 | 86% | 6 |
| 3 | care | 1113 | 1096 | 1.02 | 80% ⚠ | 2 |
| 4 | section.runner | 890 | 880 | 1.01 | photo | 31 |
| 5 | track | 807 | 802 | 1.01 | 95% | 6 |
| 6 | div.ruler | 45 | 46 | 0.98 | 84% ⚠ | 2 |
| 7 | feel | 956 | 953 | 1.00 | 90% | 24 |
| 8 | footer.siteFooter | 542 | 550 | 0.99 | 72% ⚠ | 0 |


Visual match: 85% for the page; the bar is 85% per section. Match is pixel structure (SSIM on 16px cells, each may slide 2px, so height drift counts in the ratio column, not here). Photos are left out (stand-ins can't match); "photo" = too little else to score.
- care 80%: differs most at p.fine "Automatically Track Your" (x 403, y 557 in the section, 269x77); article.careCard.careText "Personalized Care Plans " (x 58, y 960 in the section, 346x58); article.careCard.careText "Preventive Health Insigh" (x 1056, y 960 in the section, 326x58)
- footer.siteFooter 72%: differs most at p.footerMark "Wealthness" (x 38, y 326 in the section, 211x154); p.footerMark "Wealthness" (x 346, y 326 in the section, 154x173); p.footerMark "Wealthness" (x 518, y 365 in the section, 77x115)
Moving rows lined up with the reference's frame before scoring: div.ruler.loop (div.ruler) slid 0px; div.loop.feelLoop "Ways we help you live he" (feel) slid 2px.
Close-ups of the 3 weakest section(s): match-01.png… (reference | build, differing cells tinted, off-size boxes outlined). Open them before changing code.

### Boxes vs reference (2 found in both, 0 off by more than 8%)
Each box's edges found in the reference by the same scan as in the build. Size the box to the reference (padding, min-height), not the font.
All boxes found in the reference are within 8% of its size.