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
| 1 | section.hero | 800 | 696 | 1.15 | 80% | 48 ⚠ |
| 2 | courses | 1074 | 1050 | 1.02 | 96% | 7 |
| 3 | events | 1102 | 957 | 1.15 | 92% | 33 |
| 4 | section.bigQuote | 800 | 957 | 0.84 | 81% | 84 ⚠ |
| 5 | about | 449 | 465 | 0.97 | 94% | 2 |
| 6 | testimonials | 943 | 972 | 0.97 | 92% | 7 |
| 7 | faq | 566 | 462 | 1.23 | 97% | 11 |
| 8 | contact | 800 | 915 | 0.87 | 94% | 13 |
| 9 | footer.siteFooter | 800 | 1053 | 0.76 ⚠ | 98% | 3 |

Similarity is a coarse colour/layout score at 480px, not a pixel match. Use it to find the section that drifts, then look at compare.png.