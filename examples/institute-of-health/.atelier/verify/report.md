# verify index.html
PASS: 0 fail, 0 warn across 8 sizes. Look at contact.png and compare.png.

## 2560x1310 ok
## 1920x950 ok
## 1440x800 ok
## 1280x720 ok
## 1024x768 ok
## 768x1024 ok
## 390x844 ok
## 360x740 ok

Draft copy: 19 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.

## Compare at 1440px vs reference
page height vs reference: x0.93 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | similarity | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 800 | 696 | 1.15 | 80% | 47 ⚠ |
| 2 | courses | 1081 | 1053 | 1.03 | 96% | 6 |
| 3 | events | 1106 | 960 | 1.15 | 91% | 33 |
| 4 | section.bigQuote | 800 | 957 | 0.84 | 81% | 83 ⚠ |
| 5 | about | 449 | 489 | 0.92 | 94% | 8 |
| 6 | testimonials | 950 | 1083 | 0.88 | 92% | 3 |
| 7 | faq | 566 | 555 | 1.02 | 97% | 8 |
| 8 | contact | 800 | 912 | 0.88 | 94% | 13 |
| 9 | footer.siteFooter | 800 | 1050 | 0.76 ⚠ | 98% | 3 |

Similarity is a coarse colour/layout score at 480px, not a pixel match. Use it to find the section that drifts, then look at compare.png.