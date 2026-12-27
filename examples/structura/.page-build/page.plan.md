page: Structura, architecture studio landing (Dribbble shot 26375009 by Odama, 2000x6892 = 1440 at 1.389x, 4962 tall), white, one neo-grotesk, square corners, near-black #1c0908
design width: 1440
fonts: Inter Tight 300/400/500 (reference is a tight Helvetica-style grotesk; Inter Tight is the closest free match)
motion: calm, hovers only. The page is static on purpose: no scroll reveals, no load-in, no autoplay
shared: tokens.css, sections/00-shared.css (.label .btn .logo .arrowLink), symbols #mark and #arrow in the shell. Gutter 40, sections pad 80.
sections (y in design px = .page-build/ref/ref1440.png):
01 header   0-100      overlay on hero. logo x40 y30-70 (wordmark 28px w500) | 4 links centred on the page, 15px, gap 33, at x535 609 704 838, text centre y50 | "GET IN TOUCH" arrow link, x1260-1382      ≤1024 menu button + panel
02 hero     0-900      full-bleed photo (100svh, min 900/16 rem at the design size); h1 54px w500 centred, 2 lines, line pitch 63 (centres y173, 236); sub 18px w300 body colour, 2 lines pitch 22 (y299, 321); button 134x42 at y364-405 (reference has it 16px left of centre: a slip, centre it)
            behaviour: none (no cut, no control)
03 about    900-1801   label y991 centre "ABOUT"; paragraph 20px w300 muted 3 lines pitch 24, first centre y1039, x40-662; photos bottom-left: x40-368 and x384-712, y1317-1717 (328x400); tall photo right x957-1400, y980-1720 (443x740)   ≤1024 stack
            behaviour: none
04 services 1801-2637  label centre y1894; image x40-712, y1971-2554 (672x583); list x845, 5 lines 42px, pitch 72, centres y1997 2069 2141 2213 2285; third is lit (#1c0908), others dim   ≤1024 stack
            behaviour: one item lit beside an image → data-tabs, no autoplay (the page is static); hover, focus or click lights a service and swaps the photo. Starts on the 3rd.
05 projects 2637-3697  label centre y2726 x40; lead x500, 20px w300 body colour, 2 lines pitch 24 (y2727, 2751); staggered grid. row 1 top y2883: A x40-484 (444x340), B x501-785 (284x284), C x1130-1400 (270x270); captions 16px w300, centre 21px below each image, "Design | Object | 2025" with gaps 11. row 2 top y3302: D x40-324, E x500-784, F x800-1084 (all 284x284)   ≤768 swipe row + dots
            behaviour: none
06 cta      3697-4361  line drawing of a building, full bleed, y3769-4358, white bg, thin grey lines; h2 82px w400 centred, centre y4031; "Contact us" arrow link 18px, centre y4131      
            behaviour: none
07 footer   4361-4962  logo x40 y4441-4474 (22px w500); paragraph 16px w300 body colour 3 lines pitch 23 (y4506 4529 4551), x40-474; button 134x41 y4587-4628; col heads 15px body colour x957 and x1187, centre y4451; links 17px, pitch 29.5, centres y4493 4523 4552 4582; hairline y4660 x40-1400; copyright 16px w300 y4702 x40; PRIVACY x1084, POLICY x1171, TERM AND CONDITION x1253-1400, 15px w300; giant "STRCTR" x47-1390, cap top y4747, clipped by the page bottom at 4962, letters fill #eee fading to white downwards with a soft inner shadow at the top edges   ≤768 stack
            behaviour: none (wordmark cut by the page bottom on purpose)
