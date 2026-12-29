# Daily Curiosity — Design System 1.0

Owner-approved 12 November 2026 (Direction F, "a modern field journal for how the world works"). Authority: [STANDING_DIRECTION.md](STANDING_DIRECTION.md) section 5b. Reference mockups: [desktop](design/direction-f-desktop.jpg), [phone](design/direction-f-phone.jpg).

**Identity in one line:** a modern cabinet of curiosities, presented like a field journal and a museum exhibit.

The design exists to make someone want to know the answer. It should feel curious, editorial, warm, intelligent and human. It must not feel like a SaaS page, a learning app, a quiz or a dashboard.

## 1. What stays fixed and what changes by category

**Fixed on every page:** masthead, typography, spacing scale, page structure, the ivory reading area, the category system and the editorial voice.

**Changes by category:** only the cover's background and the drawing language.

| Category | Cover look | Drawing language |
|---|---|---|
| Engineering & Technology | Navy blueprint: technical grid, orbit and construction lines | Diagrams, dimension lines, notation |
| Science & Nature | Deep green: specimen-plate feel | Botanical and natural-history line drawings, specimen labels |
| Arts & Culture | Warm red-brown: pigment and paper | Brushwork, materials, process |
| History & Society | Plum-brown: archive | Documents, ruled ledgers, stamps and seals |

Build these as one cover component with four themes, not four separate designs.

## 2. Page structure (Today)

1. **Cover** (dark, category-themed):
   - masthead with the ✳ mark and the date;
   - a small metadata line: Today's curiosity · category · number;
   - the **question**: an italic serif headline, with its key phrase in cover gold (`#E2B867`, dark covers only);
   - a short **tease**: one or two sentences, more mysterious than explanatory;
   - a **"Find out why ↓"** button;
   - an optional cover drawing.
2. **Numbers strip** (optional, parchment): at most three figures, each taken from the card's sourced text.
3. **Reading area** (ivory):
   - category, then the card title (the answer to the question), then the hook;
   - **The idea** (core) → **Look closer** (deep dive and sources) → **Remember this?** (recall);
   - all three are native disclosures that start closed (Today may open The idea by default).
4. **The cabinet of curiosities** (Explore):
   - a grid of tiles, each with an icon, category, title, the hook's first sentence and "Look inside →";
   - Explore opens on **Featured** (issue #82, owner decision 20 November 2026): one preview per category, its first card in library order, with a heavier accent rule and an outlined "Explore <category> →"; the rest of a category appears only after the reader chooses it;
   - chips ("Featured" plus the four categories) switch the view; "Featured" returns to the four previews;
   - a dark **"?" tile**: "Take me somewhere unexpected" (Surprise Me), the separate fifth option (a full-width band under the four previews);
   - opening a tile shows the full card below the grid;
   - Today stays independent of Explore.

## 3. Tokens

| Token | Value | Use |
|---|---|---|
| ivory | `#F9F5E8` | Page background |
| parchment | `#EDE2C8` | Numbers strip, surfaces |
| ink | `#1F1E1A` | Text (15.3:1 on ivory) |
| night | `#16202E` | Cover base (themes tint it); ivory text on it is 15.0:1 |
| navy | `#3E5F8A` | Engineering accent, links (6.0:1) |
| green | `#4C6B50` | Science accent (5.5:1) |
| red-brown | `#9A3E24` | Arts accent (6.2:1) |
| plum | `#64466A` | History accent (7.3:1) |
| muted | `#6B6455` | Secondary text (5.4:1) |
| gold | `#B8893D` | On light surfaces: decoration only (the ✳ mark, rules, markers). **Never text on ivory or parchment** (2.9:1). |
| cover gold | `#E2B867` | On dark covers only: the ✳ mark, the question's key phrase and the cover button (8.8:1 on night). |
| rule | `#D9CBA8` | Hairlines |

**Fonts:** Playfair Display (titles, questions, display numbers, short italic notes) and Source Sans 3 (body, UI, labels).
- Both are SIL Open Font License fonts, **self-hosted** as Latin-subset woff2 files with their licence files (about 120 KB in total).
- No font CDN and no network requests: the runtime stays static and private.
- Playfair is for large sizes only. Text below about 18px uses Source Sans 3 or the italic notes style.

**Texture:**
- a faint paper grain (inline SVG noise);
- hairline rules and double rules;
- faint grids behind figures.

All of it is CSS or inline SVG, never image files.

## 4. Rules

1. **A visual must earn its space.** Figures, cover drawings and icons explain or identify; they never just decorate.
   - Drawings are original line art: no AI-generated images and no copied artwork.
   - Real public-domain plates may be used later only as a separate, owner-approved step (licence, hosting, alt text, size budget).
2. **Interactive only when interaction teaches something materially better than prose or a static visual.** Most cards get none. An interactive's numbers must come from the card's sources.
3. **Every new line is content.** Questions, teases, numbers strips, figure labels and interactive copy go through the same two-reviewer fact-check gate as card text (REVIEW_PROTOCOL.md, "Fact-check gate") (STANDING_DIRECTION sections 8 and 14).
4. **Density discipline on phones.** At 390px the first screen shows only:
   - masthead;
   - one metadata line;
   - question;
   - tease;
   - button.

   Drawings shrink below the button, and the numbers strip comes after the cover. Check every design PR at 320, 390 and 1280px.
5. **Accessibility is not optional.**
   - WCAG AA contrast for all text;
   - the heading outline stays valid;
   - 44px minimum touch targets;
   - native controls;
   - motion only under `prefers-reduced-motion: no-preference`, with no autoplay beyond a slow decorative orbit or draw-in;
   - the forced-colors support from issue #9 is kept.
6. **No gamification.** No streaks, points, badges, profiles, bookmarks or accounts. Those remain escalations under section 7.

## 5. Copy conventions

| Element | Copy |
|---|---|
| Sections | The idea · Look closer · Remember this? |
| Surprise Me | "Take me somewhere unexpected" |
| Explore heading | "The cabinet of curiosities" |
| Tile action | "Look inside →" |
| Footer line | "a modern field journal for how the world works" |

Counts in copy are generated from the library size, never hard-coded ("five", "twenty").

## 6. Build order

Each step is one small PR, with tests, Codex review and a local browser check (GitHub Pages has no pull-request previews):

1. Type system, tokens and texture on the current layout; stale copy fixed.
2. The Today cover (with optional `question` and `tease` fields that fall back to title and hook) and the phone hierarchy.
3. The cabinet of curiosities.
4. The four category cover themes and tile icons.
5. Questions and teases for all cards (content PR, fact-checked).
6. Figures, numbers strips and the GPS interactive: content PRs, a few cards at a time.

New Phase 2 cards pause until steps 2 and 3 ship.

**Status (15 November 2026):**
- Steps 1–5 have shipped.
- The reading area was brought in line with the reference in issue #45. Steps 1–4 had restyled the cover and the cabinet but left the v7 card layout in place.
- For step 6, the reusable components shipped in issue #47 (plate figures, numbers strip, card cover drawings) and the render check in issue #49.
- Card visuals now go through the [visual assessment](REVIEW_PROTOCOL.md#visual-assessment), one register-approved card at a time, starting with `gps-relativity`.
- The GPS drift slider (an interactive) comes later, in its own PR.

## 7. The paper cover (proposal, owner pick 28 December 2026)

The owner picked option A, "a paper page", from a mockup of three landing views for viewers arriving from a Short. With `data-look="paper"` on `<body>` the masthead and Today cover become a page from the Shorts: ivory paper with faint fibres and a soft light, ink type, the category accent for the metadata line and the date, and the question's key phrase underlined in gold (decoration only). "Find out why ↓" becomes an ink button. Removing the attribute brings back the dark category cover of section 2 unchanged.

- **Figure 1 of the card's Short** is drawn on the cover by the Shorts renderer's own engine (`SRC/shorts/engine.js` and `SRC/shorts/drawings.js`, unchanged copies of `docs/video/shorts-renderer/src/`, kept identical by a test). Its lines draw themselves on once, only under `prefers-reduced-motion: no-preference`; otherwise the drawing appears finished. It takes the place of a card's cover drawing and sits beside the question at 900px and up, below the button on phones (rule 4).
- **Which cards show one:** a card whose Short's Figure 1 redraws its own approved `visual` shows it now (those words were approved with the card), with the visual's alt text. A card whose Short opens on a hand-drawn scene shows it only once it is listed in `SHORT_FIGURES_CLEARED` in `SRC/shorts.js`, after that scene's label words pass the fact-check gate (REVIEW_PROTOCOL rule 6). Other cards keep a plain paper cover.
- **"Watch the Short"** appears beside "Find out why" only for a card with a public Short listed in `SHORT_LINKS` in `SRC/shorts.js` (a `https://www.youtube.com/shorts/<id>` address). It is an ordinary outbound link; the page makes no request to YouTube. The button's wording is new site copy for the owner's approval.
- **Fonts:** the engine draws labels in Source Sans 3 700 and Playfair Display 700, so those two faces are self-hosted for the figure only.
