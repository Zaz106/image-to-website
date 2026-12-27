page: Positivus digital marketing agency landing (Figma community file, frame "Home"), light, one family, accent #b9ff66, dark #191a23, grey #f3f3f3
design width: 1440 (Figma frame 1440x8356; upload is the same frame at 1380 wide), gutter 100, container 1240
fonts: Space Grotesk 400/500 (the design's own face, self-hosted)
assets: every illustration, logo and icon exported from the Figma file as SVG; service illustrations from the file's PNGs; team photos are the file's own Unsplash photos, cropped + green multiply baked into WebP
01 header   logo | 5 links (20px, gap 40) | outline button 68 tall           ≤1024 menu button + full-screen panel
02 hero     split 531 text | 600 illustration; h1 60/77 3 lines; p 20/28; dark button        ≤1024 stack, illustration under text
            then logo row: 6 grey logos, justify-between, 48 tall; statement: hero+logos fill the first screen at ≥1025
            behaviour: none (no cut, no control)                                  ≤768 3x2 grid
03 services heading label (green pill h2 40) + 18px intro 580 wide, gap 40; 2x3 cards 600x310, gap 40, radius 45, 1px border + 5px hard shadow
            card colours grey/green/dark x2; label lines 30px on pill; link icon 41 + "Learn more"; illustration 210 right   ≤1024 1 column; ≤480 illustration under heading
04 cta      grey card 1240x347, p 60; h3 30, p 18, dark button; illustration 359x394 overflowing card top and bottom   ≤1024 illustration hidden
05 cases    dark card padding 72/60, 3 columns 286 + 1px dividers, green links   ≤768 swipe row (dark cards)
            behaviour: none at desktop (all 3 fit)
06 process  6 accordion cards, gap 30, 01 open (green, divider, 18px text), others grey with + icon
            behaviour: + / − icons → accordion (<details name>, one open)
07 team     3x2 cards 387, gap 40; picture blob + name/role; linkedin; divider; bio; "See all team" button right   ≤768 swipe row
08 testim.  dark block 1240x625 radius 45; speech bubbles 606 wide cut by both block edges, centre one centred; arrows + 5 star dots
            behaviour: cut by both edges AND arrows/dots → infinite centred slider: .loop[data-loop][data-snap][data-drag][data-center], arrows never disable
            gap: only one quote in the file; the 4 others are hidden slides → drafted (data-copy="draft")
09 contact  grey block, radio pair (Say Hi / Get a Quote), Name, Email*, Message*, full-width dark button; starburst illustration clipped at the block's right edge   ≤1024 illustration hidden
10 footer   dark, top corners 45; logo | underlined links | 3 social icons; contact (green label) | newsletter box #292a32; divider; © + Privacy   ≤1024 stack
