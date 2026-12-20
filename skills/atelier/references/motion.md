# Motion

A still image can't show motion directly, but it leaves cues: read them with references/behaviours.md first. Where it shows no cue, add only the quiet defaults below. Motion never hides content: the markup is the reference frame.

## Defaults

| What | How |
|---|---|
| Section content | `data-reveal` fade-up 1rem, 700ms, `--ease-out`, once, stagger siblings 70ms with `style="--i:n"` (max 4 steps) |
| Hover | 160ms colour/background; cards lift ≤ 2px or image scale ≤ 1.04 over 500ms |
| Header | background/blur fades in 200ms after scrolling past the hero |
| Menu panel | fade + 0.5rem slide, 250ms; links stagger 40ms |
| Accordion | height via `grid-template-rows`, 250ms |
| Swipe row | native scroll snap; dots and arrows scroll smoothly; mouse drag follows the pointer and snaps on release |
| Logos marquee | `data-loop`, 30–40 px/s, eases to a stop on hover, off in reduced motion |
| Cards cut by both edges | `data-loop`, 20–32 px/s, drag with momentum |
| Slider arrows | one card per click, 650ms ease-out, loops forever |
| Ticker | step every 2–3s, 800ms ease-out move, lit item fades in 300ms |
| Chat / steps | `data-sequence`, 700–1000ms apart, replay after 5s+ |
| Stats | `data-count`, once, 1.2–1.8s ease-out |
| Lines over a photo | `data-scrub`, from 0.22 to 1 opacity with scroll |

## Rules

- Animate `opacity` and `transform` only (plus colours). No layout properties, no `width`/`top` loops.
- Hero content is visible at first paint: no reveal on anything above the fold.
- Content must be visible without JS: the hidden state only applies under `.reveal` that JS adds.
- `prefers-reduced-motion: reduce` turns everything into instant changes (base.css does this). No infinite animation keeps running.
- Anything that moves by itself for more than 5s can be paused (atelier.js adds a keyboard-reachable pause button when the design has none) and pauses on hover, focus and off screen.
- Speeds in px per second, not seconds per loop: a 40s loop crawls on a phone and races on a 2560 screen.
- No parallax on text, no scroll-jacking, no cursor followers, no typing effects unless the reference shows them.
