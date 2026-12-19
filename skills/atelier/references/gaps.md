# Filling the gaps

The reference shows one state at one width. Fill the rest so the page reads as if the same designer made all of it. Don't ask the user about any of this; list it in the report.

| Missing | Fill with |
|---|---|
| Unreadable text (low-res, tiny) | Copy that fits the page's subject and section role, same length and line count. Real-sounding, specific, no lorem ipsum, no "Lorem/Feature 1". Keep readable words exactly. |
| Photos | A placeholder of the same ratio: `<img>` pointing at a local SVG/gradient in the photo's dominant tones, or the project's existing images; mark `data-placeholder` and list them. Never crop the reference. |
| Logos (customers, partners) | Neutral wordmarks in a system font at the same size and grey, or the project's assets. Don't fetch real brand logos unless the user asks. |
| Product UI / screenshots | Rebuilt in HTML/CSS (patterns.md), skeleton lines where unreadable. |
| Icons | Lucide icons matching the shape and weight. |
| Hover/focus/active | components.md states, in the page's accent. |
| Mobile layout | The plan's pattern for each section (patterns.md). |
| Mobile menu | Full-screen panel, same links as desktop, primary action last. |
| Empty/success/error | Forms get inline messages in the body font, muted for help, a readable red for errors. |
| Below-the-fold sections that are cut off | End the page with a footer in the same style rather than inventing more sections. |
| Dark mode | Only if the project has it; then map every token. |
| Meta | `<title>`, description, `lang`, favicon link, Open Graph title/description. |

When the image and good practice disagree (3 tiny links as tap targets, grey text at 3:1), keep the look and fix the practice: bigger hit area, slightly darker grey. Note it.
