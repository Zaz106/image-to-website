# Architecture

How image-to-website turns one input (an image or a Figma link) into the same page, built with real assets and working at every screen size. The diagrams are Mermaid: they render on GitHub, and paste straight into Miro (Creation bar > Formats > Diagram > Build with code, or paste onto the board).

## 1. Pipeline

```mermaid
flowchart TD
  IN[/"Input: screenshot, design image or Figma link"/] --> C1
  subgraph S1["1 Context"]
    C1["Read the project: stack, tokens, components, fonts, assets"]
  end
  C1 --> R1
  subgraph S2["2 Intake: measure, don't guess"]
    R1["ref.mjs: palette, accent, sections, scale, low-res flag"] --> R2["measure.mjs per section: gaps, edges, columns on the 4px scale"]
    R2 --> RB["Behaviour pass: what is cut off, by what? a control? one item different? mid-change? (behaviours.md)"]
    RB --> R3["page.plan.md: one line per section, its assets, its mobile pattern, its behaviour: line"]
  end
  R3 --> A1
  subgraph S3["3 Assets: real, never drawn"]
    A1{"Given by the user or already on the site?"} -- yes --> A5["assets.mjs webp: compress to WebP"]
    A1 -- no --> A2["assets.mjs image or web search: Pexels, Unsplash, Openverse, Wikimedia"]
    A2 --> A3["candidates.png: pick by subject, light, orientation"] --> A4["assets.mjs pick: crop, WebP, srcset, credit"]
    A1 -- "no logo found" --> A6["Brand name as text"]
    F1["Fonts: identify, 1-2 families, assets.mjs font self-hosts"]
  end
  A4 --> T1
  A5 --> T1
  A6 --> T1
  F1 --> T1
  subgraph S4["4 Tokens"]
    T1["tokens.css: colour, type roles, 4px spacing, radius, motion"]
  end
  T1 --> B1
  subgraph S5["5 Build"]
    B1["Each section at the design width"] --> B2["Step down the breakpoints: 1600, 1440, 1280, 1024, 768, 480, 360"]
    B2 --> B3["Patterns: swipe rows, drag and arrows, menu, stacking, statement sections"]
  end
  B3 --> V1
  subgraph S6["6 Verify loop"]
    V1["verify.mjs: shots, checks, motion, contact sheet, visual match"] --> V2{"PASS and looks right?"}
    V2 -- "no, under 5 loops" --> V3["Fix FAILs, then what the images show"] --> V1
  end
  V2 -- yes --> OUT[/"7 Report: built, found, inferred, snapped, warnings"/]
```

## 2. The verify loop

```mermaid
sequenceDiagram
  participant A as Agent
  participant V as verify.mjs
  participant B as Chromium (Playwright)
  A->>V: page, reference, design width, size set
  V->>V: serve the folder over http (fonts, modules)
  loop every size (quick 3, core 8, full 16)
    V->>B: open with real scrollbars, touch below 1025, reduced motion
    B-->>V: layout facts and a full-page shot
    V->>V: overflow, stray scrollbars, placeholders, fonts, 4px spacing, tap targets, h1, card rows, drag and arrows, gutters, heading sizes
    V->>B: open the mobile menu, press Escape
  end
  V->>B: motion on: run behaviours, check first paint, reveals, transitions, hovers
  V->>V: contact.png (every size) and compare.png (sections matched to the reference)
  V->>V: match.mjs: per-section visual match, where it differs, box sizes and words vs the reference, match-NN.png
  V-->>A: report.md, exit 1 on any FAIL
  A->>A: fix, measure.mjs the section against the reference, edit
  A->>V: run again, then the core set before done
```

## 3. What loads when (token budget)

```mermaid
flowchart LR
  SK["SKILL.md, always loaded"] --> CX["context.md: step 1"]
  SK --> IN["intake.md + behaviours.md: step 2"]
  SK --> AS["assets.md: step 3"]
  SK --> TK["tokens.md: step 4"]
  SK --> BU["breakpoints, patterns, principles: step 5"]
  SK --> MORE["components, motion, gaps: when needed"]
  SK --> VE["verify.md: step 6"]
  SK -.->|"runs, never reads"| SC["scripts: ref, measure, assets, verify"]
```

The scripts do the looking. Numbers (ref.json, measure tables, report.md) cost far fewer tokens than screenshots, so the agent reads numbers first and opens one contact sheet per loop.

## Decisions and why

| Decision | Why |
|---|---|
| A skill, not a component library | A library needs curation forever; rules plus checks work for any page and any stack. |
| Build exactly what is given | The value is fidelity, not invention. Gaps are only what an image can't show. |
| Real assets or text, never drawings | Drawn stand-ins look fake and cost credibility; a real photo that is 80% right looks better. |
| Measure spacing with a script | Agents eyeball spacing badly; a row-profile of the image gives the real gaps on a 4px scale. |
| Detect the design width | References are often 1440 frames; if every section is off by the same factor, the report says which width to use. |
| Real scrollbars and touch in verify | Headless hides scrollbars, which hid the `100vw` sideways scroll Windows users see. |
| Coarse compare, not pixel diff | References are often low-res or a different width; matching row signatures finds the drifting section without false alarms. |
| Fit the user's project first | Reuse their stack, tokens, components and assets; standalone only when there is no project. |
