# verify index.html
PASS: 0 fail, 27 warn across 8 sizes. Look at contact.png and compare.png.
Visual match 87%: 32 section(s)/box(es)/word(s) off, see "Compare" below and match-NN.png.

## 2560x1310 (13282px tall)
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (34px): h2#what-title.whatLead.leadText @661, h2#newsTitle.h2.newsTitle @68
- warn h2 in 4 sizes: 85.3312px, 102.397px, 119.464px, 170.662px

## 1920x950 (9897px tall)
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (26px): h2#what-title.whatLead.leadText @496, h2#newsTitle.h2.newsTitle @51
- warn h2 in 4 sizes: 63.9984px, 76.7981px, 89.5978px, 127.997px

## 1440x800 (7597px tall)
- warn text under 12px: sup "®" 10.75px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (19px): h2#what-title.whatLead.leadText @372, h2#newsTitle.h2.newsTitle @38
- warn h2 in 4 sizes: 47.9988px, 57.5986px, 67.1983px, 95.9976px

## 1280x720 (6771px tall)
- warn text under 12px: sup "®" 10.25px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (17px): h2#what-title.whatLead.leadText @331, h2#newsTitle.h2.newsTitle @34
- warn h2 in 4 sizes: 42.6656px, 51.1987px, 59.7318px, 85.3312px

## 1024x768 (5208px tall)
- warn text under 12px: sup "®" 10px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 not on the gutter (16px): h2#newsTitle.h2.newsTitle @32
- warn h2 in 4 sizes: 36px, 44px, 48px, 64px

## 768x1024 (5525px tall)
- warn text under 12px: sup "®" 10px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 in 4 sizes: 32px, 40px, 44px, 52px

## 390x844 (5079px tall)
- warn text under 12px: sup "®" 10px, span.footReg 10.488px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 in 4 sizes: 28px, 36px, 40px, 44px

## 360x740 (4977px tall)
- warn text under 12px: sup "®" 10px, span.footReg 9.82877px
- warn 3 font families in use (Geist, Michroma, Geist Mono): keep to 1-2 (a .logo wordmark may add one)
- warn h2 in 3 sizes: 28px, 36px, 40px


## Behaviours (motion on, widest size)
- ok   loop .newsLoop: next goes round past the last card without a gap (6 clicks)
- ok   plan names data-scrub: on the page
- ok   plan names data-loop: on the page
- ok   plan names data-snap: on the page
- ok   plan names data-drag: on the page
- ok   plan names data-offset: on the page

## Motion (motion on, widest size)
- profile: crisp; 0 reveal(s), 0 load-in, 0 self-moving
- hover probed on 6 element kind(s)

## Compare at 1200px vs reference
page height vs reference: x1 ok

Section heights in build px; ref = the matching stretch of the reference at the same width.
| # | section | build | ref | ratio | match | tone Δ |
|---|---|---|---|---|---|---|
| 1 | section.hero | 835 | 835 | 1.00 | photo | 8 |
| 2 | services | 968 | 957 | 1.01 | 96% | 0 |
| 3 | about | 498 | 474 | 1.05 | photo | 22 |
| 4 | platform | 677 | 669 | 1.01 | 89% | 3 |
| 5 | section.road | 1069 | 912 | 1.17 ⚠ | photo | 9 |
| 6 | newsroom | 1009 | 1010 | 1.00 | 92% | 1 |
| 7 | contact | 800 | 1069 | 0.75 ⚠ | photo | 22 |
| 8 | footer.foot | 777 | 579 | 1.34 ⚠ | 68% ⚠ | 0 |


Visual match: 87% for the page; the bar is 85% per section. Match is pixel structure (SSIM on 16px cells, each may slide 2px, up to 8px on big type, so height drift counts in the ratio column, not here). Photos are left out (stand-ins can't match); "photo" = too little else to score.
- footer.foot 68%: differs most at a.btn.footBtn "Request A Quote" (x 16, y 16 in the section, 1168x288); div.logoText.footMark "FreightR" (x 624, y 624 in the section, 304x144); li (x 16, y 336 in the section, 208x80)
Moving rows lined up with the reference's frame before scoring: div.loop.newsLoop "Recent articles" (newsroom) slid 39px.
Close-ups of the 1 weakest section(s): match-01.png… (reference | build, differing cells tinted, off-size boxes outlined). Open them before changing code.

### Boxes vs reference (8 found in both, 4 off by more than 8%)
Each box's edges found in the reference by the same scan as in the build. Size the box to the reference (padding, min-height), not the font.
| box | section | build | ref | x |
|---|---|---|---|---|
| a "LinkedIn" | footer.foot | 47x48 | ≥66x87 | w x0.71, h x0.55, +15px across |
| a "X" | footer.foot | 48x48 | ≥56x88 | w x0.86, h x0.55, +4px across |
| a "Instagram" | footer.foot | 48x48 | ≥56x108 | w x0.86, h x0.44, +4px across |
| a "YouTube" | footer.foot | 48x48 | ≥77x108 | w x0.62, h x0.44, +4px across |

### Words vs reference
116 words checked (3+ letters, not on photos or in moving rows), 27 look different in the reference. Short or similar words (meets/makes) can slip through.
Read each one in the reference: a different word, a typo, or type in another size or font.
- warn "Let's" in footer.foot (x 16, y 160 in the section, 22px)
- warn "Get" in footer.foot (x 65, y 160 in the section, 22px)
- warn "Started" in footer.foot (x 104, y 160 in the section, 22px)
- warn "Request" in footer.foot (x 232, y 165 in the section, 15px)
- warn "Quote" in footer.foot (x 303, y 165 in the section, 15px)
- warn "Address" in footer.foot (x 729, y 129 in the section, 12px)
- warn "123" in footer.foot (x 729, y 152 in the section, 12px)
- warn "Main" in footer.foot (x 760, y 152 in the section, 12px)
- warn "St," in footer.foot (x 798, y 152 in the section, 12px)
- warn "San" in footer.foot (x 729, y 164 in the section, 12px)
- warn "Francisco," in footer.foot (x 760, y 164 in the section, 12px)
- warn "94105" in footer.foot (x 752, y 176 in the section, 12px)
- warn "Main" in footer.foot (x 932, y 129 in the section, 12px)
- warn "Home" in footer.foot (x 932, y 156 in the section, 12px)
- warn "Services" in footer.foot (x 932, y 182 in the section, 12px)
- (+12): that many is usually the font, not the copy