# verify index.html
PASS: 0 fail, 10 warn across 8 sizes. Look at contact.png and compare.png.

## 2560x1310 (15677px tall)
- warn timid type: h1 85.15px is 3.5x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 58.95px is 2.4x body (want >= 2.75x at desktop)

## 1920x950 (11371px tall)
- warn timid type: h1 61.75px is 3.5x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 42.75px is 2.4x body (want >= 2.75x at desktop)

## 1440x800 (9605px tall)
- warn timid type: h1 51.9952px is 3.5x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 36px is 2.4x body (want >= 2.75x at desktop)

## 1280x720 ok
## 1024x768 (10533px tall)
- warn tap targets under 40x40: a "About" 34x44, a "FAQ" 23x44, a "Legal" 31x44, a "Legal" 30x44 (+1)

## 768x1024 (11282px tall)
- warn tap targets under 40x40: a "About" 34x44, a "FAQ" 23x44, a "Legal" 31x44, a "Legal" 30x44 (+1)

## 390x844 (10874px tall)
- warn tap targets under 40x40: a "About" 34x44, a "FAQ" 23x44, a "Legal" 31x44, a "Legal" 30x44 (+1)

## 360x740 (10889px tall)
- warn tap targets under 40x40: a "About" 34x44, a "FAQ" 23x44, a "Legal" 31x44, a "Legal" 30x44 (+1)


## Behaviours (motion on, widest size)
- ok   loop .heroLoop drifts (24px in 0.9s)
- ok   loop .heroLoop has no gap at the ends
- ok   loop .loopFade drifts (31px in 0.9s)
- ok   loop .loopFade has no gap at the ends
- ok   loop .problemLoop: next goes round past the last card without a gap (6 clicks)
- ok   loop .clientLoop drifts (15px in 0.9s)
- ok   loop .clientLoop has no gap at the ends
- ok   loop .tLoop: next goes round past the last card without a gap (4 clicks)
- ok   loop .stripLoop drifts (30px in 0.9s)
- ok   loop .stripLoop has no gap at the ends
- ok   ticker 1 steps (active 9 → 10)
- ok   3 count-ups end on their HTML value
- ok   sequence 1 plays to its last frame (the reference)
- ok   sequence 2 plays to its last frame (the reference)
- ok   plan names data-dropdown: on the page
- ok   plan names data-header: on the page
- ok   plan names data-loop: on the page
- ok   plan names data-drag: on the page
- ok   plan names data-sequence: on the page
- ok   plan names data-snap: on the page
- ok   plan names data-repeat: on the page
- ok   plan names data-ticker: on the page
- ok   plan names data-scrub: on the page
- ok   plan names data-count: on the page

Draft copy: 11 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x1.03 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | similarity | tone Δ |
|---|---|---|---|---|---|---|
| 1 | header.siteHeader | 64 | 60 | 1.07 | 99% | 1 |
| 2 | section.hero | 969 | 951 | 1.02 | 90% | 18 |
| 3 | section.logos | 231 | 228 | 1.01 | 99% | 3 |
| 4 | services | 860 | 888 | 0.97 | 91% | 17 |
| 5 | section.bring | 819 | 846 | 0.97 | 95% | 8 |
| 6 | section.move | 808 | 792 | 1.02 | 95% | 7 |
| 7 | section.industries | 800 | 669 | 1.20 | 88% | 49 ⚠ |
| 8 | section.stats | 766 | 750 | 1.02 | 99% | 2 |
| 9 | clients | 998 | 981 | 1.02 | 99% | 3 |
| 10 | testimonials | 594 | 672 | 0.88 | 99% | 4 |
| 11 | insights | 748 | 735 | 1.02 | 92% | 26 |
| 12 | faq | 697 | 717 | 0.97 | 99% | 2 |
| 13 | section.logoStrip | 160 | 180 | 0.89 | 99% | 2 |
| 14 | contact | 1059 | 1056 | 1.00 | 87% | 34 |

Similarity is a coarse colour/layout score at 480px, not a pixel match. Use it to find the section that drifts, then look at compare.png.