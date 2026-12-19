# Architecture

How the Atelier skill turns one input (an image or a Figma link) into a page that matches it and works at every screen size. Each diagram is Mermaid: it renders on GitHub, and can be pasted into Miro (Mermaid import) or redrawn there.

## 1. The pipeline

```mermaid
flowchart LR
  IN[/"Input: image, Figma link or URL"/] --> CTX
  subgraph S1["1 Context"]
    CTX["Read the project: stack, tokens, components, fonts"]
  end
  CTX --> REF
  subgraph S2["2 Intake"]
    REF["ref.mjs: size, palette, accent, section bands, crops"] --> PLAN["page.plan.md: one line per section + its mobile pattern"]
  end
  PLAN --> TOK
  subgraph S3["3 Tokens"]
    TOK["tokens.css or project theme, snapped to the scale"]
  end
  TOK --> BUILD
  subgraph S4["4 Build"]
    BUILD["Sections at design width, then every breakpoint; gaps filled by rule"]
  end
  BUILD --> VER
  subgraph S5["5 Verify loop"]
    VER["verify.mjs: shots + checks + compare"] --> OK{PASS and looks right?}
    OK -- no, under 5 loops --> FIX["Fix FAILs, then what the images show"] --> VER
  end
  OK -- yes --> REP[/"6 Report: built, inferred, snapped, warnings"/]
```

## 2. Progressive disclosure (why it is cheap to run)

The agent only loads what the current step needs. SKILL.md is always loaded (~1.2k tokens); each reference is ~400–900 tokens and is read once.

```mermaid
flowchart TB
  SK["SKILL.md: workflow, budget rules, non-negotiables"] --> C["context.md (step 1)"]
  SK --> I["intake.md (step 2)"]
  SK --> T["tokens.md (step 3)"]
  SK --> B["breakpoints.md + patterns.md (step 4, first section)"]
  SK --> CM["components.md / motion.md (when a section needs them)"]
  SK --> G["gaps.md (when the reference is silent)"]
  SK --> V["verify.md (step 5)"]
  SK -.runs, never reads.-> SC["scripts/ref.mjs, scripts/verify.mjs"]
  SK -.copies.-> AS["assets/: base.css, tokens.css, atelier.js; templates/page.html"]
```

Images are the expensive part, so the scripts do the looking: `ref.mjs` turns the reference into numbers (palette, bands, scale) and one small overview; `verify.mjs` writes a text report and one contact sheet for all sizes. The agent opens a full-size shot only when the report points at it.

## 3. The verify loop in detail

```mermaid
sequenceDiagram
  participant A as Agent
  participant V as verify.mjs
  participant P as Playwright (Chromium)
  A->>V: --page index.html --ref ref.png --set quick
  loop each size (quick: 1920, 1024, 390)
    V->>P: open at WxH, reduced motion, load lazy images, scroll once
    P-->>V: layout facts
    V->>V: checks: overflow, text size, tap targets, h1, images, card rows, gutters, heading sizes, motion, names
    V->>P: open mobile menu, Escape closes it
  end
  V->>V: contact.png (all sizes), compare.png (reference | build, sections matched by row signature)
  V-->>A: report.md, exit 1 on FAIL
  A->>A: fix FAILs, look at contact.png and compare.png, edit
  A->>V: run again (max 5), then --set core before done
```

## 4. Breakpoints

```mermaid
flowchart LR
  XL[">1920: page scales, same layout"] --> D["1920: design"] --> L1["≤1600 full-width gutters"] --> L2["≤1440 display steps down"] --> L3["≤1280 4 cards to 2x2"] --> T1["≤1024 menu button, splits stack"] --> T2["≤768 3+ cards to swipe row"] --> M1["≤480 mobile type and spacing"] --> M2["≤360 gutter 16"]
```

## 5. Repo layout

```mermaid
flowchart TB
  R["atelier (repo = Claude Code plugin)"] --> SKD["skills/atelier/"]
  SKD --> F1["SKILL.md"]
  SKD --> F2["references/ (8 short files)"]
  SKD --> F3["scripts/ (ref, verify, lib): only needs Playwright"]
  SKD --> F4["assets/ + templates/"]
  R --> EX["examples/parloa/: the test build, plan, report, contact sheet"]
  R --> DOC["docs/architecture.md (this file)"]
  R --> SKIT["site-kit/: Josh's original build kit, the source of the breakpoint and scale rules"]
```

## Decisions and why

| Decision | Why |
|---|---|
| A skill, not a component library | Libraries need curation forever; rules + checks generalise to any page and any stack. |
| One input | The scripts derive palette, scale and sections; the rules fill everything the image can't show. |
| Fit the user's project first | "In the context of the site": reuse its stack, tokens and components; standalone only when there is no project. |
| Scripts do the looking | Numbers and one contact sheet cost far fewer tokens than many screenshots. |
| Checks that encode practice | Card rows become swipe rows, 44px tap targets, one h1, gutters line up: caught mechanically, every loop. |
| Coarse compare, not pixel diff | References are often low-res or a different width; a row-signature match finds the drifting section without false alarms. |
| Design-width detection | If every section is the same factor off, the reference was designed at another width; the report says which. |
