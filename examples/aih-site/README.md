# Arden Institute of Health landing page (static)

Plain HTML/CSS/JS, no build step. Open `index.html` or serve the folder (`npx serve .`).

- `index.html` – semantic sections, one h1, landmarks, skip link, inline SVG icon sprite
- `css/styles.css` – tokens in `:root`, fluid type with clamp(), desktop-first breakpoints 1200 / 1024 / 768 / 480
- `js/main.js` – progressive enhancement: full-screen mobile menu (Esc closes), centred course carousel with active card details,
  accessible tabs (arrow keys, prev/next), scroll-linked statement bar, testimonial track with drag/arrows/progress and sound toggles,
  single-open FAQ (native <details>), hero counters, scroll reveal; all respect prefers-reduced-motion
- `img/` – generated WebP artwork at two sizes each, srcset/sizes and lazy loading

Font: Schibsted Grotesk via Google Fonts with Helvetica/Arial fallbacks.
Brand, people, quotes, figures and contact details are placeholders. Swap the testimonial posters for <video> elements when footage exists.
