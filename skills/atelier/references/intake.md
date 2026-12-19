# Intake: from reference to plan

## Inputs

- **Image** (PNG/JPG/WebP, whole page or one section). Run `ref.mjs`. Design width is 1920 unless the image is clearly a phone (≤ 500 wide and tall → design width 390; build mobile first in that case and invent desktop with the patterns).
- **Figma link**. If a Figma MCP is available: `get_screenshot` of the frame (save it, run `ref.mjs` on it), then `get_design_context` for structure and text, `get_variable_defs` for tokens. Treat Figma values as measurements to snap, not a spec. No Figma MCP: ask once for a PNG export at 1x; carry on with any screenshot the user has.
- **Live URL**. Screenshot it with Playwright at 1920 (`page.screenshot({fullPage:true})`) and treat it as an image. Rebuild; don't copy their code or assets.

## Reading the image

`ref.mjs` gives bands, palette, accent and the design-width scale. Bands are a hint: merge or split them to match real sections.
- Measure at design width: `design px = image px × scaleToDesign`. Snap everything (references/tokens.md).
- **Low-res** (flagged): you get layout, proportions and colour; not text or fine detail. Don't guess letters. Write copy that fits the page's subject, at the same length and line count as the blurred text.
- Logos and photos: identify what they are (customer logos, team photo, product UI) and use placeholders of the right ratio and tone.

## page.plan.md

One block per section, top to bottom. Keep it under ~60 lines. Example:

```
page: AI customer service platform landing, light, serif display + sans body, accent #ea6712
fonts: display serif (Instrument Serif), body Inter
01 header   overlay on hero, logo | 5 links | login + small light button     ≤1024 menu button
02 hero     full-bleed photo, h1 3 lines bottom-left, 1 button; glass card bottom-right  ≤1024 card under h1
03 logos    6 logos one row, grey                                            ≤768 3x2 grid
04 features eyebrow + h2 (2 lines); 3 image cards with title + text           ≤768 swipe row
05 platform split heading/text; big product UI panel; 3 small cards           ≤1024 stack; ≤768 panel scrolls inside
...
footer     logo + newsletter; 4 link columns; legal row                      ≤768 2 cols
```

Each line names: layout at 1920, the components inside, the mobile pattern (references/patterns.md). Anything you will have to invent (states, copy, images) gets a `gap:` note.
