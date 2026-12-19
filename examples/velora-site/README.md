# Velora landing page (static)

Plain HTML/CSS/JS, no build step. Open `index.html` or serve the folder (`npx serve .`).

- `index.html` – semantic markup (header/nav, main sections, footer), one h1, landmarks, skip link
- `css/styles.css` – tokens in `:root`, fluid type with clamp(), desktop-first breakpoints 1200 / 1024 / 768 / 480
- `js/main.js` – progressive enhancement: mobile menu (Esc to close), swipe-row dots, story drag + arrows + keyboard, scroll reveal, counter, newsletter validation
- `img/` – generated WebP artwork at two sizes each, served with srcset/sizes and lazy loading

Fonts (Source Serif 4, Hanken Grotesk) load from Google Fonts with system fallbacks.
Brand, customer names, quote and figures are placeholders.
