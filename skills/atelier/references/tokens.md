# Tokens

Tokens are the page's vocabulary. Fill `assets/tokens.css` (or the project's theme) once, then use only tokens.

## Colour (from ref.json)

- `palette` is sorted by share. Largest light colour → `--color-bg`; the next tinted neutral (e.g. `#eae9e4`) → `--color-surface`; darkest → `--color-text` / `--color-inverse-bg`.
- `accent` → `--color-accent`. Hover: 6–8% darker. `--color-on-accent`: white if contrast ≥ 4.5:1, else near-black. If the accent fails 4.5:1 as text on bg, use it for fills only and darken a `--color-accent-text`.
- Muted text: a grey that still meets 4.5:1 on its background (#5f5f5f on white is the lightest safe value).
- Gradients seen in the image (hero glow, CTA band) are tokens too: `--gradient-cta: radial-gradient(...)` built from palette stops.
- Dark sections get their own pair (`--color-inverse-bg/text`), not ad-hoc values.

## Type

Identify the families by shape, then pick the closest free font (Google Fonts) unless the project already has fonts:

| Looks like | Use |
|---|---|
| High-contrast, light editorial serif | Instrument Serif, Newsreader, Fraunces (opsz) |
| Classic book serif | Source Serif 4, Libre Caslon |
| Neutral grotesk | Inter, Geist |
| Geometric sans | Manrope, Plus Jakarta Sans, Outfit |
| Humanist sans | Figtree, DM Sans |
| Mono labels | JetBrains Mono, Geist Mono |

Measure cap height or line height at design width, then snap to this scale (rem at 1920):

`0.75 · 0.875 · 1 · 1.125 · 1.25 · 1.375 · 1.5 · 2 · 2.5 · 3 · 3.5 · 4 · 4.5 · 5 · 6`

Roles: `display` (hero h1, and every section h2 if they look the same size), `h2`, `h3`, `lead`, `body`, `small`. One size per role; if the reference shows 64 here and 60 there, that's one size. Display line-height 1.0–1.1, body 1.5–1.6. Load fonts with `display=swap`, preload the display face.

## Space

Snap to `0.25 · 0.5 · 0.75 · 1 · 1.25 · 1.5 · 2 · 2.5 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 12` rem.
- `--section-y`: the most common vertical gap between sections, halved (each section pads top and bottom).
- `--gutter`: the left edge of the logo / first heading at 1920. Container = 1920 − 2 × gutter (cap 1550 unless the reference is wider).
- `--gap-cards`: gap between cards in the biggest card row.

## Shape and depth

- Radius: measure the largest card radius → `--radius-card`; buttons usually smaller or pill (`999px`). Max two radii plus pill.
- Shadow: one card shadow, one raised (popovers). Soft and low-opacity; if the reference has none, use none.

## Snapping report

Anything you snapped more than 15% from what you measured goes in the final report.
