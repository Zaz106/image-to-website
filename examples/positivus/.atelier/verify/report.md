# verify index.html
PASS: 0 fail, 15 warn across 8 sizes. Look at contact.png and compare.png.

## 2560x1310 (13783px tall)
- warn timid type: h1 98.25px is 3.33x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 65.5px is 2.22x body (want >= 2.75x at desktop)
- warn h2 not on the gutter (257px): h2#cta-title.h3 @356

## 1920x950 (10003px tall)
- warn timid type: h1 71.25px is 3.33x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 47.5px is 2.22x body (want >= 2.75x at desktop)
- warn h2 not on the gutter (216px): h2#cta-title.h3 @288

## 1440x800 (8450px tall)
- warn timid type: h1 60px is 3.33x body (want >= 3.5x at desktop): check it against the reference with measure.mjs --fit
- warn timid type: largest h2 40px is 2.22x body (want >= 2.75x at desktop)
- warn h2 not on the gutter (100px): h2#cta-title.h3 @160

## 1280x720 (8406px tall)
- warn h2 not on the gutter (48px): h2#cta-title.h3 @108

## 1024x768 (8688px tall)
- warn h2 not on the gutter (32px): h2#cta-title.h3 @80

## 768x1024 (7211px tall)
- warn 6 cards stacked (964px tall): use the swipe row unless the reference stacks them: div.container.steps
- warn h2 not on the gutter (32px): h2#cta-title.h3 @80

## 390x844 (8113px tall)
- warn 6 cards stacked (991px tall): use the swipe row unless the reference stacks them: div.container.steps

## 360x740 (8125px tall)
- warn 6 cards stacked (1014px tall): use the swipe row unless the reference stacks them: div.container.steps


## Behaviours (motion on, widest size)
- ok   loop .testiLoop: next goes round past the last card without a gap (6 clicks)
- ok   plan names data-loop: on the page
- ok   plan names data-snap: on the page
- ok   plan names data-drag: on the page
- ok   plan names data-center: on the page

Draft copy: 9 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x1.02 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | similarity | tone Δ |
|---|---|---|---|---|---|---|
| 1 | header.siteHeader | 128 | 126 | 1.02 | 99% | 0 |
| 2 | section.hero | 707 | 699 | 1.01 | 99% | 0 |
| 3 | services | 1141 | 1125 | 1.01 | 98% | 3 |
| 4 | section.ctaWrap | 395 | 390 | 1.01 | 99% | 0 |
| 5 | cases | 469 | 462 | 1.02 | 98% | 3 |
| 6 | section.process | 1363 | 1347 | 1.01 | 98% | 1 |
| 7 | section.team | 970 | 957 | 1.01 | 98% | 1 |
| 8 | section.testimonials | 786 | 777 | 1.01 | 99% | 4 |
| 9 | contact | 911 | 900 | 1.01 | 99% | 0 |
| 10 | footer.siteFooter | 539 | 585 | 0.92 | 95% | 6 |

Similarity is a coarse colour/layout score at 480px, not a pixel match. Use it to find the section that drifts, then look at compare.png.