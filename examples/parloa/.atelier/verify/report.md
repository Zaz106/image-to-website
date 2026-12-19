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

## Compare at 1440px vs reference
page height vs reference: x0.91 WARN (sections too tall/short, see compare.png)

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | similarity | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 800 | 531 | 1.51 ⚠ | 90% | 22 |
| 2 | section.logos | 157 | 165 | 0.95 | 98% | 4 |
| 3 | features | 838 | 879 | 0.95 | 95% | 9 |
| 4 | platform | 1572 | 1916 | 0.82 | 97% | 3 |
| 5 | trusted | 874 | 677 | 1.29 ⚠ | 86% | 15 |
| 6 | section.cert | 898 | 842 | 1.07 | 95% | 15 |
| 7 | security | 322 | 342 | 0.94 | 98% | 1 |
| 8 | cta | 800 | 885 | 0.90 | 91% | 1 |
| 9 | footer.siteFooter | 884 | 1153 | 0.77 ⚠ | 97% | 4 |

Similarity is a coarse colour/layout score at 480px, not a pixel match. Use it to find the section that drifts, then look at compare.png.