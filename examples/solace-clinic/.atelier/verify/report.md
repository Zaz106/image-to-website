# verify index.html
PASS: 0 fail, 17 warn across 8 sizes. Look at contact.png.

## 2560x1310 (10855px tall)
- warn h2 not on the gutter (58px): h2#about-title.h2 @958, h2#services-title.h2 @751, h2#reviews-title.h2 @958
- warn h2 in 3 sizes: 64.0452px, 104.801px, 116.446px

## 1920x950 (7873px tall)
- warn h2 not on the gutter (42px): h2#about-title.h2 @724, h2#services-title.h2 @545, h2#reviews-title.h2 @724
- warn h2 in 3 sizes: 46.445px, 76.0009px, 84.4455px

## 1440x800 (7147px tall)
- warn 3 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): span.line paddingBottom 7.7px, ul.tags marginTop 41.4px, div.postCap paddingBottom 18px
- warn h2 not on the gutter (40px): h2#about-title.h2 @504, h2#services-title.h2 @516, h2#reviews-title.h2 @504
- warn h2 in 3 sizes: 44px, 72px, 80px

## 1280x720 (6769px tall)
- warn 3 spacing values off the 4px scale (2, 4, 8, 12, 16, 20, 24...): span.line paddingBottom 6.4px, ul.tags marginTop 41.4px, div.postCap paddingBottom 18px
- warn h2 not on the gutter (40px): h2#about-title.h2 @424, h2#services-title.h2 @436, h2#reviews-title.h2 @424
- warn h2 in 3 sizes: 44px, 64px, 72px

## 1024x768 (7151px tall)
- warn tap targets under 40x40: a "Blog" 33x44, a "FAQ" 32x44
- warn h2 not on the gutter (32px): h2#services-title.h2 @44
- warn h2 in 3 sizes: 40px, 52px, 60px

## 768x1024 (7437px tall)
- warn tap targets under 40x40: a "Blog" 33x44, a "FAQ" 32x44
- warn h3 in 3 sizes: 20px, 24px, 22px

## 390x844 (7922px tall)
- warn tap targets under 40x40: a "Blog" 33x44, a "FAQ" 32x44

## 360x740 (7893px tall)
- warn tap targets under 40x40: a "Blog" 33x44, a "FAQ" 32x44


## Behaviours (motion on, widest size)
- ok   3 count-ups end on their HTML value
- ok   plan names data-dropdown: on the page
- ok   plan names data-count: on the page
- ok   plan names data-loop: on the page
- ok   plan names data-drag: on the page
- ok   plan names data-snap: on the page
- ok   plan names data-autoplay: on the page
- ok   plan names data-scrub: on the page

Draft copy: 12 element(s) marked data-copy="draft" (states the reference doesn't show). List them in the report for the user to replace.
