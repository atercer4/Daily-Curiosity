# Daily Curiosity — Release Notes

## Phase 1 baseline (Concept A v7), November 2026

This is the stable, public baseline that Phase 2 content work builds on. Authority: [STANDING_DIRECTION.md](STANDING_DIRECTION.md) section 6, Phase 1 ("final release notes"). The source of truth is `main` on github.com/atercer4/daily-curiosity, published by GitHub Pages on merge (Netlify until 15 November 2026).

## Baseline contents

- **Product:** one curious idea a day, then explore only as deeply as you want. A static web app (HTML, CSS, JavaScript). No framework, backend, accounts, storage, analytics or external assets.
- **Today's Curiosity:** a card chosen by date from a fixed permutation in `SRC/daily.js`, starting at the 2026-10-22 epoch. The same date always shows the same card.
- **Explore More:** five native category buttons (four categories plus Surprise Me). Categories cycle their cards without an immediate repeat. Explore is independent of Today.
- **Card interaction:** Hook → Core Insight → Deep Dive & Sources → optional recall, all native `details` disclosures that start closed.
- **Library:** 40 cards: the original 20 (five per category) plus 20 Phase 2 cards (issues #17, #19, #86, #88, #97, #98, #107, #106, #96, #109, #105, #112, #111, #123, #102, #114, #89 and #116), with 90 source links and six explanatory visuals (Venus bars, woodcut mirror, since issue #27 the GPS orbit plate with its numbers strip and cover drawing, since issue #79 the bicycle-gears chain-drive plate, since issue #83 the heat-pump refrigerant-loop plate, and since issue #84 the suspension-bridge load-path plate). Registers: [CONTENT.md](CONTENT.md) for content and sources, [RECALL.md](RECALL.md) for recall prompts and responses.
- **Safeguards:** CI runs syntax checks, the regression suite and a secret guard on every pull request. `tests/baseline/` pins the original fields of all 20 cards and `SRC/daily.js`.

## Changes since the git import

The v7 baseline was imported from Dropbox on 10 November 2026, with the old `snapshots/` folders excluded (git history now preserves every version). Since then:

| PR | Issue | Change |
|---|---|---|
| #1 | — | CI added; snapshot hash tests replaced with git-era baselines for card fields and `SRC/daily.js`. |
| #2 | — | Standing direction and review protocol added (owner one-tap merges, content fact-check gate). |
| #4 | #3 | Heading outline fixed: Explore's card title and category prompt are now h3 under "Explore More". |
| #6 | #5 | Approved recall wording fix for the autumn-pigments card; a test keeps RECALL.md in sync with the content. |
| #8 | #7 | Rollback procedure added ([ROLLBACK.md](ROLLBACK.md)). |
| #10 | #9 | Forced-colors (high contrast) support: the Venus bar chart and the selected category stay visible. |
| #14, #16 | #13, #15 | Code and tests generalized from exactly 20 cards to N cards; new cards append to the daily rotation. |
| #18 | #17 | First Phase 2 cards: `gps-relativity` (GPS clocks and relativity) and `true-fresco` (true fresco). |
| #20 | #19 | Phase 2 cards: `petrichor` (the smell of rain) and `exchequer-tallies` (tally sticks and the 1834 fire). |
| #28 | #21 | Design System 1.0 (Direction F) recorded in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). |
| #31 | #30 | Fallback builder documented for when Claude is unavailable. |
| #32 | #22 | Design System 1.0 step 1: self-hosted Playfair Display and Source Sans 3 (OFL), section 3 tokens and paper grain, labels The idea / Look closer / Remember this?, Surprise Me reads “Take me somewhere unexpected”, no hard-coded counts or “v6” badge. |
| #33 | #23 | Design System 1.0 step 2: the Today cover (question and tease, falling back to title and hook) and the phone first screen. |
| #34 | #24 | Design System 1.0 step 3: Explore becomes “The cabinet of curiosities”, a grid of tiles with “All” plus category filter chips and a dark “?” Surprise Me tile; opening a tile shows the card below and moves focus to it. Category cycling is replaced by filtering. |
| #39 | — | Fact-check backlog, combined batch: 13 original cards replaced with their dual-approved register drafts (one commit per card; sources replaced where the originals were unreadable or did not support the text; misattributions and unsupported claims fixed). Four cards were approved unchanged and are untouched; three are excluded pending source access. Baseline pins re-pinned for the 13. Review protocol: register-based gate, claim-by-claim evidence and source-access status required in every review, combined-PR policy. |
| #42 | — | Hosting moved from Netlify to GitHub Pages (owner decision, 15 November 2026): `.nojekyll` added; STANDING_DIRECTION, README, ROLLBACK and DESIGN_SYSTEM updated; STANDING_DIRECTION section 8 now names the two-reviewer register gate. |
| #46 | #45 | Design restoration to the approved Direction F reference (no card text changed): the reading area becomes an open ivory column with three sibling reading rows (The idea · Look closer · Remember this?, each with an italic note; Today opens The idea), replacing the v7 boxed card, “01 / Hook” label, Open/Close pills, nested beats and closing line. The cabinet widens to four columns with the tile number top-right, a “Look inside →” text action, short chips with category dots and the “?” tile last. Footer per the reference. The Venus and woodcut figures keep their data and text alternatives, restyled as field-journal plates. Before/after: [1280](design/qa/dc-45-1280.jpg), [390](design/qa/dc-45-390.jpg), [320](design/qa/dc-45-320.jpg). |
| #48 | #47 | Illustration components (code only, no card content). `visual.type: "plate"` draws an original line figure from data (whitelisted shapes, text labels, one text alternative). `visual.numbers` adds a numbers strip of at most three figures. `visual.cover: true` redraws the plate on the Today cover. All of it lives inside the hashed `visual` field, and a test fails on any card field outside the canonical hash, so visuals cannot bypass the register gate. Schema and the visual-assessment choices are in [CONTENT.md](CONTENT.md). Layout checked with synthetic data: [cover](design/qa/dc-47-1280-cover.jpg), [figure](design/qa/dc-47-1280-figure.jpg), [390](design/qa/dc-47-390.jpg), [320](design/qa/dc-47-320.jpg). |
| #50 | #49 | Render check in CI: every card on Today and in Explore at 320, 390 and 1280px in headless Chromium, plus a synthetic plate fixture. It fails on horizontal overflow, page errors, broken or unlabelled figures, plate labels under 13px, or controls under 44px, and uploads screenshots of failures. Playwright is pinned (1.63.0) and installed in CI only. See [QA.md](QA.md). |
| #51 | #49 | Render check follow-up: it measures the drawing itself rather than the figure around it, and requires the cover drawing and numbers strip a card declares (Codex finding on #50). |
| #53 | #52 | Workflow: every card gets a visual assessment (format or none, with a reason), with Gemini naming the possible visual evidence. Every label, number, caption, alt text and geometric claim is fact-checked by both reviewers as part of the hashed draft. A "not to scale" rule applies, and PRs with visuals need screenshots and the render check. [REVIEW_PROTOCOL.md](REVIEW_PROTOCOL.md#visual-assessment). |
| #55 | #54 | Page metadata: a meta description (the core promise and the four categories) so search results and link previews say what Daily Curiosity is. No external assets or tracking; Open Graph stays in Phase 4. |
| #57 | #56 | Fact-check backlog: `exchequer-tallies` replaced with its dual-approved register draft (v3). Wikipedia-only details removed; sources narrowed to the History of Parliament and the Science Museum Group (source links 57 → 55). |
| #61 | #60 | Fact-check backlog: `gps-relativity` replaced with its dual-approved register draft (v5): retitled "Clocks designed to tick slow", one framing sentence replaced with Pogge's wording, and the Pogge source relabelled. Source links unchanged (55). |
| #63 | #62 | Fact-check backlog: `petrichor` replaced with its dual-approved register draft (v5) and `true-fresco` with v6 (one commit per card). petrichor drops the bot-checked Smithsonian source and labels the bubble mechanism a hypothesis (55 → 54); true-fresco drops Britannica, Wikipedia and the Catalonia museum page and adds the Florence IMSS technique page (54 → 52). |
| #67 | #66 | Today follows the calendar: a tab left open past midnight shows the new day’s cover, masthead date and Today card when the reader returns to it (`visibilitychange`). Nothing changes while the page stays visible; Explore, the filter and focus are untouched; the date is kept in memory only, with no timers, storage or requests. |
| #69 | #68 | README rewritten to describe the current product (it still described Concept A v6): what a visitor sees, how to run it and its three checks, the files, how changes are made and gated, and known limitations. It links every governing doc and hard-codes no library or test counts; a test keeps it that way. Documentation only. |
| #71 | #70 | First load without the jump: the content under the masthead isn't painted until `app.js` has drawn Today (a `data-rendering` flag removed in a `finally`; a `<noscript>` style keeps the no-JavaScript page as before; if a script fails to load or throws first, a CSS fallback shows the page after 3 s), and the Source Sans 3 600 font of the cover metadata line is preloaded. Measured cold-load layout shift fell from 0.38 to 0.002 at 1280px and from 0.13 to 0.001 at 390px on a slow connection. No content, requests, storage or JavaScript timers added. |
| #77 | #27 | Design System 1.0 step 6, first figure: `gps-relativity` replaced with its dual-approved register draft (v7), adding an orbit plate in The idea (not to scale), a numbers strip (−7 µs/day, +45 µs/day, ≈10 km/day) and a cover drawing, and rewording two Deep Dive sentences to Ashby's wording. Sources unchanged (52). Screenshots: [1280](design/qa/dc-27-1280.jpg), [390](design/qa/dc-27-390.jpg). |
| #81 | #79 | Library visual: `bicycle-gears` replaced with its dual-approved register draft (v2), adding a chain-drive plate in Look closer (higher gear vs. a larger rear sprocket, drawn in proportion), dropping an unsourced tease clause, ending the core with “but they cannot create energy”, rewording the first two Deep Dive sentences to Exploratorium's count-the-teeth method and relabelling source 1. Sources unchanged (52). Screenshots: [1280](design/qa/dc-79-1280.jpg), [390](design/qa/dc-79-390.jpg). |
| #90 | #83 | Library visual: `heat-pump` replaced with its dual-approved register draft (v6), adding a refrigerant-loop plate in Look closer (heating mode: outdoor coil, compressor, indoor coil and expansion device; simplified, not to scale) and ending the core with “The amount depends greatly on operating conditions, especially the outdoor and indoor temperatures.” Sources unchanged (52). Screenshots: [1280](design/qa/dc-83-1280.jpg), [390](design/qa/dc-83-390.jpg). |
| #90 | #84 | Library visual: `suspension-bridge` replaced with its dual-approved register draft (v5), adding a load-path plate in Look closer (deck → suspender ropes → main cable → towers and anchorages, with tension and compression labels; simplified, not to scale), new cover question and hook, a core that puts only the main cables in tension, a Deep Dive that follows the load to the anchorages and foundations in bedrock, and PBS Building Big in place of the Golden Gate “Bridge towers” page. Sources unchanged in number (52). Screenshots: [1280](design/qa/dc-84-1280.jpg), [390](design/qa/dc-84-390.jpg). |
| #91 | #86 | Phase 2 card: `manuscript-gold` (shell gold, gold leaf and bole in medieval illumination), dual-approved register draft v1, text only (visual deferred while cards come first). Sources 52 → 55. |
| (this PR) | — | Shareable card links: every card has its own page at `cards/<card id>/` (for example https://atercer4.github.io/Daily-Curiosity/cards/venus-clocks/), generated by `scripts/card-pages.cjs` from `index.html` and the card. Each page carries the card's cover question as its title and its tease as its description, with a canonical link and Open Graph and Twitter preview tags; the cabinet opens on that card with The idea open and focus moves to it. Today and the home page are unchanged, and the home page gains the same preview tags. No new requests, storage or assets; the preview address is metadata only. Tests fail if a card page is missing, stale or left over. |
| (this PR) | #88 | Phase 2 card: `fresnel-lens` (the Fresnel lighthouse lens: lost light, prisms, flashes and lens orders), dual-approved register draft v4, text only (visual deferred while cards come first), with its card page. Sources 55 → 57. |
| (this PR) | #97 | Phase 2 card: `jacquard-cards` (Jacquard's punched-card loom head, and the cards' later use by Babbage and Hollerith), dual-approved register draft v3, text only (visual deferred while cards come first), with its card page. Sources 57 → 60. |
| (this PR) | #98 | Phase 2 card: `train-wheel-cones` (how conical wheels on a solid axle take a curve: self-centring, flanges and hunting), dual-approved register draft v5, text only (visual deferred while cards come first), with its card page. Sources 60 → 62. |
| (this PR) | #107 | Phase 2 card: `antikythera-gears` (the Antikythera mechanism: bronze gear trains driving Sun, Moon and planet hands, with eclipse and games dials), dual-approved register draft v1, text only (visual deferred while cards come first), with its card page. Sources 62 → 64. |
| (this PR) | #106 | Phase 2 card: `atkins-cyanotypes` (Anna Atkins’s 1843 book of algae printed by sunlight: the cyanotype process, its plates and copies, and its later use for blueprints), dual-approved register draft v2, text only (visual deferred while cards come first), with its card page. Sources 64 → 67. |
| (this PR) | #96 | Phase 2 card: `rainbow-angle` (why a primary rainbow sits about 42° from the anti-solar point: one refraction-and-reflection path through a drop, the 42° limit, the secondary bow and Alexander’s dark band), dual-approved register draft v6, text only (visual deferred while cards come first), with its card page. Sources 67 → 71. |
| (this PR) | #109 | Phase 2 card: `gas-filled-bulb` (why incandescent bulbs were filled with gas: Langmuir’s nitrogen, later argon, and coiled filament against tungsten blackening; the 1916 patent and the 1932 Nobel Prize), dual-approved register draft v2, text only (visual deferred while cards come first), with its card page. Sources 71 → 73. |
| (this PR) | #105 | Phase 2 card: `thunder-rumble` (why thunder rolls: a shock wave from each point along the bolt, the 10-yard shock, warm and cool air and inversions), dual-approved register draft v2, text only (visual deferred while cards come first), with its card page. Sources 73 → 75. |
| (this PR) | #112 | Phase 2 card: `mezzotint` (a print that begins as solid black: the rocker and burr, then scraper and burnisher lightening passages; the name, Amsterdam origins, London’s golden age and plate wear), dual-approved register draft v2, text only (visual deferred while cards come first), with its card page. Sources 75 → 77. |
| (this PR) | #111 | Phase 2 card: `khipu-cords` (records kept in knotted string: coloured cords whose knot type and position encode base-ten values, censuses and tribute to Cuzco, the khipu kamayuq, colonial destruction and the search for a “Rosetta quipu”), dual-approved register draft v4 (original wording under the 10-word verbatim cap), text only (visual deferred while cards come first), with its card page. Sources 77 → 79. |
| (this PR) | #123 | Phase 2 card: `ocean-blue` (why the sea stays blue below the surface: long wavelengths absorbed first, blue light reaching deepest and scattered; brown, green and turquoise water, the limits of light and red deep-sea animals), dual-approved register draft v1, text only (visual deferred while cards come first), with its card page. Sources 79 → 81. |
| (this PR) | #102 | Phase 2 card: `seurat-dots` (why Seurat painted in separate dots: color meant to mix in the eye, Divisionism and Pointillism, how La Grande Jatte was made, and the painters who took up the method), dual-approved register draft v2 (original wording under the 10-word verbatim cap), text only (visual deferred while cards come first), with its card page. Sources 81 → 83. |
| (this PR) | #114 | Phase 2 card: `pressure-cooker` (why trapped steam lets water boil at about 121°C: pressure and boiling point, faster cooking, minimum water, altitude, pressure canning and modern safety mechanisms), dual-approved register draft v5 (original wording under the 10-word verbatim cap), text only (visual deferred while cards come first), with its card page. Sources 83 → 85. |
| (this PR) | #89 | Phase 2 card: `gecko-feet` (how millions of setae and their spatula tips let a gecko stick by van der Waals forces, and let go), dual-approved register draft v5 (original wording under the 10-word verbatim cap), text only (visual deferred while cards come first), with its card page. Sources 85 → 88. |
| (this PR) | #116 | Phase 2 card: `wet-sand-footprint` (why wet beach sand dries around a footstep: Reynolds’s dilatancy, densely packed grains that must spread apart to move, and his 1886 balloon of buckshot), dual-approved register draft v4 (original wording under the 10-word verbatim cap), text only (visual deferred while cards come first), with its card page. Sources 88 → 90. |

Original card text has changed only through approved fixes: the recall wording fix in issue #5 and the 20 register-approved cards above.

## Known limitations

- The daily card follows the local date when the tab is shown again (issue #66), but not while the page stays on screen past midnight; timezone or system-clock changes can repeat or skip a card.
- The library repeats every 40 days. This length grows as Phase 2 adds cards: since issue #13 the rotation length equals the library size, and new cards are appended after the original 20.
- Recall is ephemeral and unevaluated by design; nothing is recorded.
- Source links are external and can break; existing link issues are noted in CONTENT.md.

## Pending QA

Automated tests use a DOM stub, so these checks in real browsers are still pending (details in [QA.md](QA.md)):

- keyboard and screen-reader pass, including heading navigation;
- 200% and 400% zoom (no horizontal overflow was found at 320, 375, 768 and 1440 px in headless Chromium);
- real Windows High Contrast themes;
- console, network, storage and offline checks;
- source-link checks in CONTENT.md.

## Rollback

If a production deploy regresses, follow [ROLLBACK.md](ROLLBACK.md): revert the change through a pull request; GitHub Pages republishes `main` within minutes of the merge.

## Next

Phase 2: add sourced cards toward 40 (the code and tests already work for any number of cards, since issues #13 and #15), each approved by two independent reviewers in the Editorial Review Register before it is coded. Design System 1.0 step 6 continues alongside: card visuals go through the visual assessment one register-approved card at a time, starting with `gps-relativity`, and the GPS drift slider follows in its own PR ([DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) section 6).
