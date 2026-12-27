# verify examples/structura/index.html
PASS: 0 fail, 5 warn across 8 sizes. Look at contact.png and compare.png.
Visual match 90%: every section at the bar, every box within 8%.

## 2560x1310 (8571px tall)
- warn timid type: h1 95.9999px is 3.38x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit

## 1920x950 (6424px tall)
- warn timid type: h1 71.9999px is 3.38x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit

## 1440x800 (4847px tall)
- warn timid type: h1 53.9776px is 3.37x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn 15 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): a.logo.headLogo rowGap 5.6px, a.logo.headLogo columnGap 5.6px, a.arrowLink.headCta rowGap 10px, a.arrowLink.headCta columnGap 10px

## 1280x720 (4464px tall)
- warn 15 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): a.logo.headLogo rowGap 5.6px, a.logo.headLogo columnGap 5.6px, a.arrowLink.headCta rowGap 10px, a.arrowLink.headCta columnGap 10px

## 1024x768 ok
## 768x1024 ok
## 390x844 ok
## 360x740 ok

## Motion (motion on, widest size)
- profile: calm; 0 reveal(s), 0 load-in, 0 self-moving
- hover probed on 4 element kind(s)

## Compare at 1440px vs reference
page height vs reference: x0.98 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | match | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 800 | 684 | 1.17 ⚠ | photo | 7 |
| 2 | about | 900 | 913 | 0.99 | 91% | 7 |
| 3 | services | 836 | 854 | 0.98 | 85% | 32 |
| 4 | projects | 1060 | 1080 | 0.98 | 90% | 2 |
| 5 | contact | 664 | 650 | 1.02 | photo | 3 |
| 6 | footer.foot | 603 | 594 | 1.02 | 95% | 1 |


Visual match: 90% for the page; the bar is 85% per section. Match is pixel structure (SSIM on 16px cells, each may slide 2px, so height drift counts in the ratio column, not here). Photos are left out (stand-ins can't match); "photo" = too little else to score.

### Boxes vs reference (1 found in both, 0 off by more than 8%)
Each box's edges found in the reference by the same scan as in the build. Size the box to the reference (padding, min-height), not the font.
All boxes found in the reference are within 8% of its size.