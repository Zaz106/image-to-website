# Verify loop

```
node scripts/verify.mjs --page <url|file> --ref .atelier/ref/ref.png --set quick    # each loop
node scripts/verify.mjs --page <url|file> --ref .atelier/ref/ref.png --set core     # before done
```

Frameworks: run the dev server and pass its URL. Static: pass the file path. Needs Playwright (`npm i -D playwright && npx playwright install chromium` if missing).

## The loop

1. Run verify. Read `report.md`.
2. Fix FAILs, top to bottom (overflow first: it hides other problems).
3. Open `contact.png`. Look for: a section that breaks at one width only, cut-off text, uneven gutters, cards that don't peek on mobile, a hero h1 that falls below the fold.
4. Open `compare.png`. Sections that are much taller or shorter than the reference (lines drift apart), wrong tones (⚠), missing elements.
5. Change the code, run again. Stop when PASS and the images look right, or after 5 loops: report the rest.

## What the checks mean

| Check | Fix |
|---|---|
| page scrolls sideways | an element wider than the screen: fixed widths, long words (`overflow-wrap: anywhere` on headings at ≤ 480), negative margins without a clipping parent |
| N cards in a row but not a swipe row | apply the swipe row (patterns.md) at ≤ 768 |
| swipe row without dots / dots gap | add `.dots[data-dots]` after the track; gap 0.5rem |
| cards stacked, very tall | 3+ stacked cards on mobile: swipe row unless the reference stacks them |
| tap targets under 40x40 | padding or `min-height: 2.75rem`; for icon buttons `inline-size/block-size: 2.75rem` |
| text under 12px | raise to 12 (labels) or 14 (body) |
| h1 below the first screen | reduce hero padding/min-height at that size |
| h2 not on the gutter | the section's container is missing or has extra padding |
| hN in many sizes | use the type role classes |
| images without width/height | add them (or `aspect-ratio`) to stop layout shift |
| menu doesn't open | `aria-expanded` and `aria-controls` wired, panel `id` matches, panel visible when `[data-open]` |
| infinite animations in reduced motion | stop them under `prefers-reduced-motion` |
| similarity / tone Δ | coarse signal only: compare.png shows which section drifts |

Shots render with `prefers-reduced-motion: reduce` so reveals don't hide content. Check hover and focus by hand once: `page.hover()` / `page.keyboard.press('Tab')` in a short Playwright snippet if needed.
