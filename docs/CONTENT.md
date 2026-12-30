# Concept A v4 content and source register

Implementation date: October 20, 2026. Authority: [approved v4 brief, Decision 009](https://docs.google.com/document/d/1B9JH9ZwmSX2nxNa-hS2xWxB4DlzB7_a6v_8j68khWXE/edit), dated October 13, last modified October 14 at 04:04:36.805 UTC. Read from Drive before application changes.

## Editorial decisions

Exactly 20 cards, five per unchanged category. Five v3 topics remain; atomic seconds, musical octaves, and railway time were replaced to reduce the shared measurement/time/coordination motif. Venus and tree rings are the two remaining cards centered on time or dating. No category was renamed or added. Category identity comes from subject selection and writing, without new navigation, themes, or artwork.

Science asks about observed natural processes; engineering follows mechanisms and tradeoffs; arts attends to materials, performance, cultural participation, and spatial experience; history reads objects and institutions in their social context. The Gothic card centers on experienced light and imagery rather than repeating the bridge card’s force lesson. The banknote and stamp address different historical changes: representing value and prepaying delivery.

Hooks include mysteries, sensory observations, familiar experiences, historical reversals, comparisons, and material journeys. New Deep Dives begin with distinct questions or concrete explanations rather than a repeated Imagine formula. Of 20 Deep Dive openings, only the retained tree-ring card starts with Imagine; Rosetta uses a short hypothetical comparison later. Bridge and woodcut openings were lightly revised. Analogies remain where helpful and are not required for every card. All cards retain the same voluntary three beats, with roughly 20–35-word Hooks, 85–115-word Core Insights, and 130–175-word Deep Dives. Length is a guardrail, not evidence of editorial quality.

## Optional cover fields (Design System 1.0, issue #23)

Cards may add two optional fields for Today's cover (DESIGN_SYSTEM.md section 2):

- `question`: the italic cover headline. Wrap its key phrase in braces, for example `"Why would anyone launch a clock that’s {wrong on purpose?}"`; the braced phrase renders in cover gold. Use at most one braced phrase.
- `tease`: one or two sentences, more mysterious than explanatory.

Without them the cover shows the card's title and hook. Both are content and go through the two-reviewer fact-check gate (DESIGN_SYSTEM.md rule 3; REVIEW_PROTOCOL.md). Since Design 1.0 step 5 (issue #26) every card has both. Questions stay at or under 14 words with exactly one braced key phrase; teases stay at or under 30 words and add no claim beyond the card's sourced text.

## Visuals: plates, numbers strip and cover drawings (Design System 1.0 step 6, issue #47)

A card has at most one `visual`. Everything a reader can see in it (labels, numbers, units, alt text, caption) lives inside that field. `visual` is already part of the canonical Draft Hash, so every visual goes through the two-reviewer register gate with the card text (DESIGN_SYSTEM.md rule 3; REVIEW_PROTOCOL.md). A test fails if a card uses any field outside the canonical hash.

`type` is one of:
- `bars`: compare a few quantities on one scale (venus-clocks);
- `mirror`: a before/after pair (woodcut-reversal);
- `plate`: an original line drawing, described below.

Every visual needs `alt` (over 50 characters, describing the relationships, not just the parts) and a `caption`.

### Plate fields

| Field | Meaning |
|---|---|
| `viewBox` | `"0 0 W H"`. Design at about 400 units wide, so labels stay readable at phone width. |
| `shapes` | Line work. `el` is one of `circle`, `ellipse` (optional `rotate`), `line`, `rect`, `path` or `polyline`, with numeric or path attributes only. `tone` is `ink`, `accent` (the category colour), `muted` or `gold` (decoration only). Optional `dash: true` and `fill: true`. Anything else (`href`, `style`, event attributes, other elements) is ignored. |
| `labels` | `{ x, y, text, anchor?, note? }`. Text of at most 40 characters, set as text and never as markup. `note: true` uses the italic note style for asides such as "≈ 20,000 km up". Labels render at 15px (notes 16px) on screen at every width, so leave room around them for phone sizes. |
| `placement` | `"idea"` puts the figure in The idea. The default is Look closer. |
| `cover` | `true` redraws the plate on the Today cover in ivory and cover gold. The cover copy is decorative; the reading figure carries the text alternative. Use this only when the drawing is the card's central image. |

### Numbers strip

`numbers` holds at most three entries of the form `{ value, unit, label }`, for example `{ "value": "−7", "unit": "µs/day", "label": "Speed: the satellite's clock falls behind." }`. On Today the strip sits between the cover and the reading column. On Explore it sits in the card, above The idea. Every value must appear in, or follow directly from, the card's sourced text.

### Choosing a format (visual assessment)

Every new or revised card records one choice in its draft:

| Choice | Use it for |
|---|---|
| Diagram or technical illustration | mechanisms, forces, cycles |
| Historical object, document or timeline | sequences, inscriptions, layouts |
| Scientific or natural-history plate | structures, specimens, scales |
| Cultural or artistic process | steps, materials, reversals |
| None | when prose already does the job |

A visual must explain something the prose cannot do as well (rule 1). Reuse a plate pattern when the subject fits, but draw custom geometry when the subject needs it, so cards do not all look alike.

## Topics, category identity, and visuals

| # | Category | Topic / card title | Subdomain | Editorial approach |
| --- | --- | --- | --- | --- |
| 1 | Science & Nature | A year before a full turn | Astronomy | Paradox question; rotating-platform comparison |
| 2 | Science & Nature | A history written in wood | Dendrochronology / environmental evidence | Object mystery; overlapping-ribbon analogy |
| 3 | Science & Nature | The partnership inside a coral | Reef ecology / symbiosis | Visible change; biological cause and recovery |
| 4 | Science & Nature | Stone columns without a stonecutter | Geology | Visual pattern; cracks traced into depth |
| 5 | Science & Nature | Two ways a leaf changes color | Plant biology | Two routes to a familiar change; pigment distinction |
| 6 | Engineering & Technology | How can a road hang from cables? | Structural engineering | Load-path question; follow a car’s weight |
| 7 | Engineering & Technology | Steel protected by its own surface | Materials | Surprising surface protection; boundary explanation |
| 8 | Engineering & Technology | Moving heat instead of making it | Energy / thermodynamics | Counterintuitive transfer; widen the energy boundary |
| 9 | Engineering & Technology | Why a damaged code can still scan | Computing / error correction | Damaged object mystery; resilience tradeoff |
| 10 | Engineering & Technology | An easier climb costs more turns | Machines / transportation | Familiar bodily experience; teeth-count example |
| 11 | Arts & Culture | The picture that prints backward | Printmaking | Reversal question; stamp demonstration |
| 12 | Arts & Culture | A painted blue with a long journey | Painting materials | Material journey; workshop-to-viewer perspective |
| 13 | Arts & Culture | A whole performance behind a screen | Performance | Scene-led hook; object versus performed work |
| 14 | Arts & Culture | A food tradition larger than a recipe | Food traditions | Recipe versus participation; social knowledge |
| 15 | Arts & Culture | Making room for colored light | Architecture / religious art | Spatial experience; light and imagery |
| 16 | History & Society | One message, three scripts | Writing / decipherment | Historical repetition; evidence comparison |
| 17 | History & Society | Coins pictured on paper money | Monetary history | Object question; printed claim versus exchange |
| 18 | History & Society | The library gift with an ongoing cost | Public institutions | Conditional gift; construction versus ongoing service |
| 19 | History & Society | When receiving a letter came with a bill | Communication / postal reform | Counterintuitive former practice; follow payment |
| 20 | History & Society | A shipping container made of clay | Trade / archaeology | Ordinary object as evidence; compare marks and context |
| 21 | Engineering & Technology | Clocks designed to tick slow | Satellite navigation / relativity | Deliberate error; competing effects and a built-in fix |
| 22 | Arts & Culture | Painting before the wall dries | Painting technique / materials | Deadline set by the material; chemistry and visible traces |
| 23 | Science & Nature | The smell waiting on the ground | Soil chemistry / fluid physics | Sensory observation; hidden ingredients and the launch mechanism |
| 24 | History & Society | The receipts that burned Parliament | Public finance / institutions | Obsolete record system as cause; follow the disposal |
| 25 | Arts & Culture | Gold that sparkles as pages turn | Manuscript illumination / materials | Appearance versus material; two forms of gold and the ground beneath |
| 26 | Engineering & Technology | Glass that sent a light to the horizon | Optics / lighthouses | Lost-light numbers; prisms that bend the beam, then flashes and lens orders |
| 27 | History & Society | The loom that read punched cards | Textile machinery / information history | Machine reading a code; hole → hook → thread, then the cards’ later uses |
| 28 | Engineering & Technology | Wheels shaped to take a curve | Railways / wheelsets | A puzzle (solid axle, longer outer rail), then the shape that solves it; self-centring, flanges, hunting |
| 29 | History & Society | Bronze gears that modeled the sky | Ancient technology / astronomy | A shipwreck object, then what its gears drove; hidden inscriptions, Venus and Saturn cycles, the games dial |
| 30 | Arts & Culture | Seaweed pictures printed by the sun | Photography / botanical illustration | A book illustrated by sunlight, then how a cyanotype is made; Harvey’s names, the plates and copies, women in science, blueprints |
| 31 | Science & Nature | Why a rainbow sits at one angle | Atmospheric optics | Sun behind, rain ahead: then the one path through a drop that makes the bow; colours, the 42° limit, the secondary bow and Alexander’s dark band |
| 32 | Engineering & Technology | Why light bulbs were filled with gas | Lighting / industrial research | A blackening bulb, then the fix: nitrogen (later argon) and a coiled filament; Langmuir’s heat findings, the 1916 patent, the Nobel Prize, the 10 percent limit |
| 33 | Science & Nature | Why thunder rolls instead of snapping | Weather / acoustics | A crack, then a rumble: a shock wave from every point of the bolt; heating, pressure, the 10-yard shock, warm and cool air, inversions |
| 34 | Arts & Culture | A print that begins as solid black | Printmaking / intaglio | A plate that prints black, then the light scraped out of it: rocker, burr, scraper and burnisher; the name, Amsterdam origins, London’s golden age, worn plates |
| 35 | History & Society | Records kept in knotted string | Andean record-keeping / quipu | No alphabet, then knotted coloured cords: knot kind and position, base ten, censuses and tribute to Cuzco; cotton and animal fibre, the khipu kamayuq, colonial destruction, the search for a “Rosetta quipu” |
| 36 | Science & Nature | A blue the sea makes itself | Oceanography / light | The sky’s reflection, then the blue below it: long wavelengths absorbed first, blue scattered; brown, green and turquoise water, the limits of light, red and black deep-sea animals |
| 37 | Arts & Culture | Colors meant to mix in the eye | Painting / color theory | Figures that dissolve into dots up close, then why: separate touches meant to mix in the eye; Divisionism and Pointillism, the 1886 exhibition, how La Grande Jatte was made, Signac, the Fauves, Mondrian and Kandinsky |
| 38 | Engineering & Technology | Cooking hotter than boiling water | Cooking / pressure and boiling point | The boiling-point limit of an open pot, then the way around it: trapped steam, higher pressure, water at 121°C; moisture and minimum water, altitude, pressure canning, modern safety mechanisms |
| 39 | Science & Nature | Feet that stick without glue | Biology / adhesion physics | No glue, no suction: then the hairs and their tips; van der Waals forces, letting go, geometry over chemistry |
| 40 | Science & Nature | Why wet sand dries under your foot | Granular physics / dilatancy | A footstep on the beach, then why the sand dries: packed grains must spread, so the sand expands and the water drains away; Reynolds, the ether and his balloon of buckshot |
| 41 | Arts & Culture | The color missing from marble statues | Ancient sculpture / polychromy | White marble, then its lost paint, gilding and inlay; how the color went and how traces are found; wall paintings and texts, a terracotta head with Egyptian blue, Roman taste for white and colored marble |
| 42 | History & Society | The first meter came up short | Measurement history / geodesy | A platinum bar that missed its target, then where the target came from: a ten-millionth of the pole-to-equator distance, surveyed from Dunkirk to Barcelona; the two sectors, arrests and dismissal, the 1960 and 1983 definitions |
| 43 | Science & Nature | The flat floor under a puffy cloud | Weather / cloud formation | A lumpy cloud with a level base, then what draws the line: rising air cools to its dew point at much the same height; ways air is lifted, condensation nuclei and droplet fall, heat that builds the billowing top, the soft edge of the base |
| 44 | History & Society | Steering by stars, waves and birds | Navigation / Polynesian wayfinding | Wayfinding with no instruments, then the star compass: 32 houses of 11.25 degrees and about 220 stars; the sun when low, the waves when it is high or cloudy; dead reckoning, the 400-mile target box, land-based terns and wave patterns near land, Mau Piailug |
| 45 | Engineering & Technology | The Tube map that set geography aside | Information design / transit maps | A map that ignores the city’s geography, then why: Harry Beck’s 1931 diagram built on station order, line direction and interchanges, with horizontal, vertical and 45-degree lines; its rejection and 1932 acceptance, the 1933 pocket map and its 750,000-copy first run, its legacy |
| 46 | Engineering & Technology | The white specks in Roman concrete | Materials / ancient concrete | A dome still intact after nearly 1,900 years, then the white specks once dismissed as poor mixing: lime clasts that can feed calcium into cracks and seal them; hot mixing with quicklime, the cracked-sample test, Pozzuoli ash |
| 47 | Engineering & Technology | The bend that keeps the sewer out | Plumbing / drain traps | The U-shaped bend under a sink, then why it is there: water held in the bend blocks sewer gas; Alexander Cumming’s 1775 S-trap patent; siphoning, vent pipes to the roof, the U-bend and the P trap |
| 48 | History & Society | Clock hands that may follow a shadow | Timekeeping / clock hands | Clock hands that turn the way a sundial’s shadow does when the sun crosses the southern sky, then the unproven link: early clockmakers copying the sundial; the anti-clockwise shadow with the sun to the north; northern clockmaking; Uccello’s Duomo clock, Prague’s Hebrew-lettered clock, La Paz in 2014 |
| 49 | Arts & Culture | How & got its name | Typography / the ampersand | The & symbol, then its name: a ligature of e and t (Latin et), Pompeii graffiti by 79 AD; schoolroom alphabets ending in & recited as “and per se and”, run together into ampersand; per se, the late-18th-century first English use, the mondegreen, “&c” |
| 50 | Engineering & Technology | The sliding wedges that close a zipper | Mechanisms / zippers | One small slider that locks a zipper, then how: slanted inner edges squeezing two offset rows of teeth so each hollow drops onto a hook, a plow-shaped wedge to open them; Judson’s 1893 clasp-locker, Sundback’s 1917 patent, B.F. Goodrich’s 1923 Zipper boots |
| 51 | Science & Nature | The hush after fresh snow | Acoustics / snow | The hush after fresh snow, then why: porous snow with open space in its crystals absorbing roughly 60 percent of sound; aged, wind-packed or melting snow and ice reflecting it; quiet snowfall compared with rain |
| 52 | History & Society | The leap years we skip | Calendars / leap years | 2000 a leap year but 1900 not, then why: the 365.2422-day tropical year, the Julian 365.25 and its 11 minutes too many; Gregory XIII’s 1582 century rule (divisible by 400); 1700, 1800, 1900 and 2100; Britain’s 1752 switch; the leftover error of about a day in 3,300 years |
| 53 | Arts & Culture | The lead pencil with no lead | Materials / pencils | Pencil lead with no lead in it, then why: 16th-century Borrowdale graphite taken for lead ore and called plumbago; farmers marking sheep; Conté’s 1795 graphite-and-clay core; the clay ratio and hardness; loose carbon sheets that slide and mark |
| 54 | Engineering & Technology | The traffic jam with nothing in the way | Traffic flow / phantom jams | A jam with nothing in the way, then how: small disturbances growing in dense traffic; the 2008 ring-track test with 22 cars at about 30 km/h and a jam moving backward at about 20 km/h; MIT’s 2009 jamitons and their resemblance to detonation waves |
| 55 | History & Society | Why Greenland looks so big | Cartography / map projections | Greenland drawn as big as Africa, then why: Mercator’s 1569 map making rhumb lines straight, true angles and distorted area; areas inflated by the stretch factor squared (2 at 45°, 4 at 60°, 8.6 at 70°, 33 at 80°); Greenland’s 3.9 to 81.5; poles at infinity |

## Source register and per-card visual decisions

The links below are exactly those displayed in each card’s Deep Dive & Sources. Copy is original synthesis, not extracted passages. **10-word verbatim cap (owner decision, 12 December 2026, #118):** no run of more than 10 consecutive words in a card may match a source’s text, except proper names, titles, fixed technical terms and numbers with units. Absolute source phrasing (“none”, “never”, “cannot”) is kept only when it holds generally, not just for the case the source describes. The cap applies to new and revised drafts; live cards are not rewritten unless the owner asks. Sources were researched using publisher pages and indexed publisher text; a search result is not a successful live link check. Source attribution describes support, not independent editorial approval.

### 1. A year before a full turn

- ID: `venus-clocks`; category: Science & Nature.
- Subject: Astronomy.
- Visual: Shared-scale duration bars clarify three meanings.
- [NASA Science — Venus facts (rotation, orbit, backward spin)](https://science.nasa.gov/venus/venus-facts/)
- [NASA NSSDCA — Venus fact sheet (sidereal rotation, length of solar day, orbit)](https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html)

### 2. A history written in wood

- ID: `tree-ring-calendar`; category: Science & Nature.
- Subject: Dendrochronology / environmental evidence.
- Visual: Omitted: a credible ring-pattern diagram would need evidence beyond a generic decorative cross-section.
- [National Park Service — Tree rings and the tales they tell](https://www.nps.gov/articles/000/tree-rings.htm)
- [National Park Service, Mesa Verde — Artifact gallery: Tree rings](https://home.nps.gov/meve/learn/education/tree-rings.htm)

### 3. The partnership inside a coral

- ID: `coral-partners`; category: Science & Nature.
- Subject: Reef ecology / symbiosis.
- Visual: Omitted: prose separates bleaching from death without implying every white coral has the same condition.
- [NOAA — Are corals animals or plants?](https://oceanservice.noaa.gov/facts/coral.html)
- [NOAA Flower Garden Banks National Marine Sanctuary — Coral bleaching](https://flowergarden.noaa.gov/education/bleaching.html)

### 4. Stone columns without a stonecutter

- ID: `basalt-columns`; category: Science & Nature.
- Subject: Geology.
- Visual: Omitted: a generic hexagon grid could falsely imply all columns are regular or six-sided.
- [National Park Service — Columnar jointing](https://www.nps.gov/subjects/volcanoes/columnar-jointing.htm)
- [National Park Service — Devils Postpile](https://www.nps.gov/places/devilspostpile.htm)

### 5. Two ways a leaf changes color

- ID: `autumn-pigments`; category: Science & Nature.
- Subject: Plant biology.
- Visual: Omitted: color swatches would illustrate hues but not explain pigment loss versus production.
- [NOAA NESDIS — Why do leaves change color?](https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/why-do-leaves-change-color)
- [Smithsonian Science Education Center — Autumn splendor](https://ssec.si.edu/stemvisions-blog/autumn-splendor-why-do-leaves-change-color-fall)
- [Clemson Cooperative Extension (HGIC) — Color changes in autumn leaves](https://hgic.clemson.edu/factsheet/color-changes-in-autumn-leaves/)

### 6. How can a road hang from cables?

- ID: `suspension-bridge`; category: Engineering & Technology.
- Subject: Structural engineering.
- Visual: Plate (diagram), in Look closer: a side view tracing the load path. The road deck (“Road deck”, drawn in the main span only) hangs from vertical suspender ropes (“Suspender ropes”), which hang from the curved main cable (“Main cable: tension”); the cable passes over two towers (“Towers: compression”, with leaders to both) and is held at each end by an anchorage (“Anchorage”). Simplified and not to scale; no numbers strip, no cover drawing. It shows the whole route from deck to ground and which parts pull or push in one image, which the prose traces step by step.
- [Golden Gate Bridge District — How the bridge spans the Golden Gate](https://www.goldengate.org/exhibits/how-the-bridge-spans-the-golden-gate/)
- [PBS Building Big — Suspension Bridge: Forces](https://www.pbs.org/wgbh/buildingbig/bridge/susp_forces.html)
- Register-approved v5 (Draft Hash `f980ee7b4eb72bce9c6ddb9a70b6e19ceff91f61b35a68599b704ad8657bd7cd`; Claude PASS 25 November 2026 and ChatGPT PASS 26 November 2026), coded in issue #84: adds the load-path plate; the cover question and hook now ask where the weight goes and which parts pull or push; the core names the suspender ropes, puts only the main cables in tension and moves the Golden Gate anchorage sentence to the Deep Dive; the Deep Dive follows the car's weight through deck, ropes, cables and towers, adds the anchorages and foundations in bedrock, and replaces the rope comparison; source 2 (Golden Gate “Bridge towers”) is replaced by PBS Building Big. Tease and recall unchanged.

### 7. Steel protected by its own surface

- ID: `stainless-surface`; category: Engineering & Technology.
- Subject: Materials.
- Visual: Omitted: an unscaled film illustration could misrepresent the very thin protective layer.
- [worldstainless — Corrosion resistance of stainless steels (training module PDF)](https://worldstainless.org/wp-content/uploads/2025/02/Module_05_Corrosion_Resistance_of_Stainless_Steels_en.pdf)
- [Live Science — Why doesn’t stainless steel rust?](https://livescience.com/chemistry/why-doesn-t-stainless-steel-rust)

### 8. Moving heat instead of making it

- ID: `heat-pump`; category: Engineering & Technology.
- Subject: Energy / thermodynamics.
- Visual: Plate (diagram), in Look closer: a closed refrigerant loop in heating mode. On the left the outdoor coil (“Outdoor coil”, “absorbs heat”) takes heat from the outside air (“Outside air”, “cold, but still holds heat”); along the top the refrigerant passes through the compressor (“Compressor”, “uses electricity”) to the indoor coil on the right (“Indoor coil”, “releases heat”), which warms the room (“Room”, “receives the heat”); along the bottom it returns through the “Expansion device”. Simplified and not to scale; no numbers strip, no cover drawing. It shows where heat enters, what the electricity runs and where heat leaves in one image, which the prose describes in sequence.
- [Natural Resources Canada — Heating and cooling with a heat pump](https://natural-resources.canada.ca/energy-efficiency/energy-star/heating-cooling-heat-pump)
- [ENERGY STAR — How does a heat pump work?](https://www.energystar.gov/node/11903)
- Register-approved v6 (Draft Hash `83dc7f702455baf2b36270d0481a9085a910a5aca861c63ecf4005dcc79c3900`; Claude PASS 25 November 2026 and ChatGPT PASS 26 November 2026), coded in issue #83: adds the refrigerant-loop plate; the last core sentence now reads “The amount depends greatly on operating conditions, especially the outdoor and indoor temperatures” (Natural Resources Canada). Sources and recall unchanged.

### 9. Why a damaged code can still scan

- ID: `qr-recovery`; category: Engineering & Technology.
- Subject: Computing / error correction.
- Visual: Omitted: no scannable code or simulated damage that might imply guaranteed recovery.
- [DENSO WAVE — QR Code error correction](https://www.qrcode.com/en/about/error_correction.html)
- [DENSO WAVE — What is a QR Code?](https://www.qrcode.com/en/about/)

### 10. An easier climb costs more turns

- ID: `bicycle-gears`; category: Engineering & Technology.
- Subject: Machines / transportation.
- Visual: Plate (diagram), in Look closer: two chain drives stacked, each a pedal chainring joined by a chain to a rear sprocket. Above, “Higher gear”: the chainring is drawn twice the sprocket's radius (“Twice the rear’s teeth”, “2 turns per pedal turn”). Below, “Lower gear: larger rear sprocket”: the same chainring with a larger sprocket (“Same chainring”, “Fewer turns per pedal turn”). Drawn in proportion; no numbers strip, no cover drawing. It shows both set-ups at once, which the prose asks readers to hold in mind.
- [Exploratorium — Science of Cycling: History of Drives & Gears](https://annex.exploratorium.edu/cycling/gears1.html)
- [Exploratorium — Science of Cycling: Pedaling & Cadence](https://annex.exploratorium.edu/cycling/gears3.html)
- [Explain that Stuff — Gears](https://www.explainthatstuff.com/gears.html)
- Register-approved v2 (Draft Hash `a4890ef08a2f40af85f5a1b23e1b5e0fd7e77d052112e26a6df6878549778e99`; Claude PASS 20 November 2026 and ChatGPT PASS 20 November 2026), coded in issue #79: adds the chain-drive plate; the tease drops “and the climb still takes effort”; the last core sentence now reads “but they cannot create energy” (Explain that Stuff); the first two Deep Dive sentences use Exploratorium's count-the-teeth wording; source 1 is relabelled to the page title. Recall unchanged.

### 11. The picture that prints backward

- ID: `woodcut-reversal`; category: Arts & Culture.
- Subject: Printmaking.
- Visual: Face-on block/print R comparison makes actual horizontal reversal visible.
- [The Metropolitan Museum of Art — Woodcut: materials and techniques](https://www.metmuseum.org/perspectives/materials-and-techniques-printmaking-woodcut)
- [Guggenheim Museum Bilbao — Woodcut](https://pro.guggenheim-bilbao.eus/en/did-you-know/woodcut)

### 12. A painted blue with a long journey

- ID: `ultramarine`; category: Arts & Culture.
- Subject: Painting materials.
- Visual: Omitted: a generic blue swatch cannot represent pigment layering or the specific artwork.
- [National Gallery — Making Colour: journey through colour](https://www.nationalgallery.org.uk/exhibitions/past/making-colour/journey-through-colour)
- [National Gallery — Studying Raphael: pigments and medium](https://www.nationalgallery.org.uk/research/publications/studying-raphael/studying-raphael-pigments-and-medium)

### 13. A whole performance behind a screen

- ID: `shadow-puppetry`; category: Arts & Culture.
- Subject: Performance.
- Visual: Omitted: a still silhouette would add atmosphere but not the timing of performance.
- [UNESCO — Chinese shadow puppetry](https://ich.unesco.org/en/RL/chinese-shadow-puppetry-00421)
- [UNESCO — Representative List of the Intangible Cultural Heritage of Humanity 2010–2011 (PDF)](https://ich.unesco.org/doc/src/17331-EN.pdf)

### 14. A food tradition larger than a recipe

- ID: `washoku`; category: Arts & Culture.
- Subject: Food traditions.
- Visual: Omitted: a food photograph would narrow a social practice to one presentation.
- [UNESCO — Washoku, traditional dietary cultures of the Japanese, notably for the celebration of New Year](https://ich.unesco.org/en/RL/00869)
- [UNESCO — Intergovernmental Committee decision 8.COM 8.17 (2013): inscription of washoku](https://ich.unesco.org/en/decisions/8.COM/8.17)

### 15. Making room for colored light

- ID: `gothic-light`; category: Arts & Culture.
- Subject: Architecture / religious art.
- Visual: Omitted: no stock cathedral photograph or diagram that conflates different buildings.
- [Columbia University Media Center for Art History — The Gothic structural revolution (Life of a Cathedral: Amiens)](https://projects.mcah.columbia.edu/amiens-arthum/node/3597.html)
- [Victoria and Albert Museum — Stained glass: an introduction](https://www.vam.ac.uk/articles/stained-glass-an-introduction)

### 16. One message, three scripts

- ID: `rosetta-scripts`; category: History & Society.
- Subject: Writing / decipherment.
- Visual: Omitted: text distinguishes three scripts from two languages without a decorative stone image.
- [British Museum on Google Arts & Culture — The Rosetta Stone (object)](https://artsandculture.google.com/asset/the-rosetta-stone/DgH6pMM1guUUPA)
- [British Museum on Google Arts & Culture — The Rosetta Stone (story)](https://artsandculture.google.com/story/the-rosetta-stone-the-british-museum/OQVRt6m8dEG4rw?hl=en)

### 17. Coins pictured on paper money

- ID: `ming-banknote`; category: History & Society.
- Subject: Monetary history.
- Visual: Omitted: no invented reproduction of the historic note; original record is linked.
- [Smarthistory — Ming banknote (British Museum)](https://smarthistory.org/?p=56036)
- [British Museum — Great Ming Circulating Treasure Note (Google Arts & Culture)](https://artsandculture.google.com/asset/great-ming-circulating-treasure-note/iAFKr9bi4LqIRA)
- [Columbia University, Asia for Educators — Song dynasty paper money](https://afe.easia.columbia.edu/songdynasty-module/econ-rev-money.html)

### 18. The library gift with an ongoing cost

- ID: `carnegie-libraries`; category: History & Society.
- Subject: Public institutions.
- Visual: Omitted: a building photograph would not explain the funding arrangement.
- [National Park Service — Carnegie Libraries: The Future Made Bright](https://home.nps.gov/articles/carnegie-libraries-the-future-made-bright-teaching-with-historic-places.htm)
- [Carnegie — Libraries and the history of library funding](https://carnegie.org/our-work/libraries/)

### 19. When receiving a letter came with a bill

- ID: `penny-black`; category: History & Society.
- Subject: Communication / postal reform.
- Visual: Omitted: a stamp portrait would not explain prepayment better than the text.
- [The Postal Museum — Large-print gallery guide, Zone 2](https://www.postalmuseum.org/wp-content/uploads/2025/05/2025-TPM-Large-Print-Guide-Zone-2-B.pdf)
- [Smithsonian National Postal Museum — The world’s first postage stamps](https://postalmuseum.si.edu/exhibition/the-queen%E2%80%99s-own-postal-reforms-that-transformed-the-mail/the-worlds-first-postage-stamps)
- [Smithsonian National Postal Museum — Great Britain](https://postalmuseum.si.edu/exhibition/international-philately-europe-northern-europe/great-britain)

### 20. A shipping container made of clay

- ID: `roman-amphorae`; category: History & Society.
- Subject: Trade / archaeology.
- Visual: Omitted: a generic amphora could imply one shape for all transport jars.
- [French Ministry of Culture — Amphorae for the wine trade](https://archeologie.culture.gouv.fr/villa/en/amphorae-wine-trade)
- [Roman Inscriptions of Britain — Amphorae: painted inscriptions](https://romaninscriptionsofbritain.org/instrumentum/2492)

### Phase 2 additions (issue #17, November 2026)

Researched and written by the build agent (Claude); the Drive research inbox had no usable candidates. Each card awaits ChatGPT's independent fact-check before merge (STANDING_DIRECTION sections 8 and 14). IDs are appended to `DAILY_CARD_IDS`, Engineering then Arts, so no two consecutive cards share a category (including the wrap to `venus-clocks`). Category counts are now 5 / 6 / 6 / 5.

### 21. Clocks designed to tick slow

- ID: `gps-relativity`; category: Engineering & Technology.
- Subject: Satellite navigation / relativity. Mechanism and tradeoff: two relativistic effects pull in opposite directions, and the net is corrected in the clock design before launch.
- Visual: Plate (scientific diagram), placed in The idea and redrawn on the Today cover: Earth with a ground clock, and a satellite clock on a dashed orbit labelled “≈ 20,000 km up” and “≈ 14,000 km/h”, captioned “Not to scale”; it shows height and speed, the two causes, in one image. Numbers strip: −7 µs/day (speed), +45 µs/day (gravity), ≈10 km/day (position error if uncorrected).
- [Richard W. Pogge — Real-World Relativity: The GPS Navigation System (Astronomy 162 course notes)](https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html): altitude about 20,000 km, speed about 14,000 km/h, −7 µs/day (speed), +45 µs/day (gravity), net +38 µs/day, clocks designed to tick slower, about 10 km/day error if uncorrected; the engineers included these effects when they designed and deployed the system.
- [Physics Today (Neil Ashby) — Relativity and the Global Positioning System](https://physicstoday.aip.org/features/relativity-and-the-global-positioning-system): distance as c·Δt from the signal's travel time; "factory offset" before launch; more than 11 km of navigational error building up in one day, quickly making the system useless; the first GPS satellite launched in 1977 amid uncertainty about the effect's magnitude and even its sign, its clock operated for three weeks to measure its rate, agreeing with the relativistic calculation to better than 1%.
- Read on 11 November 2026. Also consulted, not linked: Ashby, "Relativistic Effects in the Global Positioning System" (AAPT-hosted PDF), which gives the same fractional rates.
- Register-approved v5 (Draft Hash `57f44d01b20863b511ea08068fe67e63e0cb16cf5cef093bec85a05c396e7575`; Claude and ChatGPT both PASS, 17 November 2026; v4 and v5 by owner exception to the 3-version rule), coded in issue #60. Retitled from "Clocks set slow on purpose" to Pogge's wording; the framing sentence about when the fix happens replaced with Pogge's statement that engineers built the effects in; Ashby's factory-offset sentence quoted directly; the Pogge source relabelled by what the page shows (author and course notes).
- Register-approved v7 (Draft Hash `3e572452283d320e7a71e139f1976704d01d010d4f750bd12a223f4a570e59cc`; Claude and ChatGPT both PASS, 19 November 2026; v6 and v7 by owner exception to the 3-version rule), coded in issue #27 (Design System 1.0 step 6): adds the orbit plate, numbers strip and cover drawing; two Deep Dive sentences reworded to Ashby's wording (receiver distance as the speed of light times travel time; the 1977 three-week measurement agreeing to better than 1%). Sources and recall unchanged.

### 22. Painting before the wall dries

- ID: `true-fresco`; category: Arts & Culture.
- Subject: Painting technique / materials. Practice behind the finished thing: the material's setting time shapes how the work is divided into day-sized patches.
- Visual: Plate (cultural or artistic process), in The idea: Simplified, not-to-scale side view of a fresco. A brick wall forms the base; on its face lies a thin band of wet intonaco, the very smooth final layer of plaster, with a stroke of paint along its top. A bracket beside the paint, the plaster and the wall marks that the method bonds the fresco to the wall; above, the word fresco is glossed as coming from the Italian for fresh. Caption: Paint goes onto the wet final layer of plaster. Simplified and not to scale; the layers under the intonaco, such as the arriccio, are left out.
- [The National Gallery, London — Glossary: fresco](https://www.nationalgallery.org.uk/paintings/glossary/fresco): name from the Italian for fresh; paint applied to wet intonaco, the final very smooth layer; only as much plaster as can be painted in one day; giornata; the method bonds the fresco to the wall; the arriccio is the penultimate layer; a secco on dried buon fresco or dry intonaco.
- [Museo Galileo, Florence — Fresco](https://brunelleschi.imss.fi.it/benozzogozzoli/technics/Fresco.html): the surface had to remain wet throughout the painting, so it was applied only to a day's area; the outline drawn on the arriccio; ground pigments mixed with water on wet plaster; carbonation of the lime releases heat and can burn plant-based pigments, so not all pigments could be used; touching up after drying; blues (ultramarine, azurite) painted a secco. Owner-saved copy for reviewers: `true-fresco — IMSS Florence Fresco.pdf` in Drive `04_Fact_Check_Sources`.
- Register-approved v8 (Draft Hash `6cdcccc5a6b03021dd6b9d54ae468168d8dda0f06776e74e57adfc5253cd2902`; Claude PASS and ChatGPT PASS 29 December 2026; v8 by owner exception to the version limit), coded in issue #156: adds the plate, rewords two sentences in original words (the giornata sentence and the carbonation sentence), drops the reference to Benozzo Gozzoli's frescoes from the core, and relabels the Florence source with the name shown on its page (Museo Galileo); facts unchanged. Replaces v6 (Draft Hash `14442821e06fb64062879ce883f521026d60618782a5fbad82d6c05a0e85f682`), coded in issue #62.

### Phase 2 additions (issue #19, November 2026)

Researched and written by the build agent (Claude); the Drive research inbox had no candidate topics. Each card awaits ChatGPT's independent fact-check before merge (STANDING_DIRECTION sections 8 and 14). IDs are appended to `DAILY_CARD_IDS`, Science then History, so no two consecutive cards share a category (Arts → Science → History → wrap to `venus-clocks`, Science). Category counts are now 6 / 6 / 6 / 6.

### 23. The smell waiting on the ground

- ID: `petrichor`; category: Science & Nature.
- Subject: Soil chemistry / fluid physics. Natural process: compounds that build up on dry ground are launched into the air by bubbles trapped in raindrops.
- Visual: Omitted: the champagne-bubble comparison in the text does the explaining; a diagram would need external slow-motion imagery to add anything.
- [EarthDate (Switch Energy Alliance) — The Scent of Rain](https://www.earthdate.org/episodes/the-scent-of-rain): named petrichor in 1964 by Australian scientists; a mixture of aromatic oils produced by plants and geosmin; organic compounds collecting on dry surfaces; drops strike plants and the ground and liberate organic compounds and aromatic oils; geosmin from actinobacteria; humans detect a few parts per trillion; scent strongest after light rainfall on sandy soils.
- [MIT News — Rainfall can release aerosols, study finds](https://news.mit.edu/2015/rainfall-can-release-aerosols-0114): high-speed cameras; drops trap tiny air bubbles on porous surfaces that shoot upward and burst "in a fizz of aerosols", as in champagne; far more aerosols in light and moderate rain than heavy rain; lots of aerosols from sandy or clay soils; most aerosols when drops are neither too fast nor too slow and the surface neither too wet nor too dry; aerosols "may carry aromatic elements" and the smell coming from this mechanism is "one hypothesis"; published in Nature Communications.
- Register-approved v5 (Draft Hash `a673d9a8e719904a8e42386e98ff819bb788eeb315910d0ac7016c3e6dd1b056`; Claude and ChatGPT both PASS, 17 November 2026; v4 and v5 by owner exception to the 3-version rule), coded in issue #62. The Smithsonian source (bot-checked) and its etymology were dropped; the "most of the smell is not in the water" claim was replaced with "it comes from the ground"; the strongest-scent line is credited to EarthDate with the caveat that the MIT study measured aerosols, not smell; the question and closing line are scoped to the earthy smell (EarthDate attributes the pre-rain smell to ozone), and bubble transport of the smell is labelled the researchers' hypothesis.

### 24. The receipts that burned Parliament

- ID: `exchequer-tallies`; category: History & Society.
- Subject: Public finance / institutions. Institutional arrangement: a medieval record-keeping system, abolished on paper, still had to be physically disposed of.
- Visual: Omitted: a photograph of a tally stick would need an external image; the text describes the split stick.
- [The History of Parliament — Burning the House down: the fire of 1834](https://historyofparliament.com/2013/10/16/the-fire-of-1834/): tally sticks as medieval Exchequer receipts, the Exchequer a government office based at Westminster; on 16 October 1834 the "unsupervised and ill-advised burning" of two large cartloads in the heating furnaces below the House of Lords; a chimney fire smouldered under the floor of the chamber throughout the day; warning signs persistently ignored; a doorkeeper's wife spotted the flames a few minutes after six in the evening; most of the medieval buildings destroyed; Prime Minister: "one of the greatest instances of stupidity upon record".
- [Science Museum Group — Medieval Exchequer tally sticks](https://collection.sciencemuseumgroup.org.uk/objects/co60506/medieval-exchequer-tally-sticks): used by the Exchequer from the 12th to the 19th centuries; notches show the amount; sticks split into halves whose match showed they "tallied"; abolished in 1826; the left-behind sticks were burned.
- Register-approved v3 (Draft Hash `87d392ef399a991bf936cb58eb5fedfea4e0d2e5250df216516ead51010cd49a`; Claude and ChatGPT both PASS, 15 November 2026), coded in issue #56. The Wikipedia article and the UK Parliament Living Heritage page (bot-checked) were dropped as sources, and the details that rested only on them (Treasury officials, Weobley, firewood, Cross and Furlong, the two furnaces, the tourists, Westminster Hall, paper records) were removed.

### Phase 2 additions (issue #86, November 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-25, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `exchequer-tallies` (History → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 6 / 7 / 6.

### 25. Gold that sparkles as pages turn

- ID: `manuscript-gold`; category: Arts & Culture.
- Subject: Manuscript illumination / materials. Artistic process: gold reached the page as shell gold (powder in glue, applied like paint) or as tissue-thin leaf, often laid over layers of bole that make it look thick.
- Visual: Deferred (cards first, owner decision 25 November 2026): a cultural or artistic process cross-section (parchment → bole/gypsum ground → adhesive → burnished gold leaf) may be added later as its own register-approved draft version.
- [The Fitzwilliam Museum, Cambridge — ILLUMINATED: Painting with metals](https://www.fitzmuseum.cam.ac.uk/illuminated/lab/overview-of-artists-techniques/painting-with-metals/type/technique): gold and silver "employed in two main forms"; shell gold, powdered metal mixed with glue and applied like paint, named for the mussel and oyster shells used as containers; leaf hammered into tissue-thin sheets laid onto the page; leaf applied directly to bare parchment with egg glair, or more often over a ground of Armenian bole, a red earth usually mixed with gypsum that gave a firm ground; several layers of bole to create the illusion of thick gold; leaf generally polished and enhanced by incised or punched patterns. Owner-saved copy for reviewers: `Fitzwilliam — ILLUMINATED — Painting with metals (owner copy).pdf` in Drive `04_Fact_Check_Sources`, converted from the owner's `.mht`.
- [The Fitzwilliam Museum — COLOUR: Painting in gold and silver](https://colour-illuminated.fitzmuseum.cam.ac.uk/explore/painting-in-gold-and-silver): ornament in a frame's corners painted with shell gold, creating a matt effect; leaf polished to a brilliant shine.
- [J. Paul Getty Museum — The Making of a Medieval Book](https://getty.edu/art/exhibitions/making): illumination from the Latin illuminare, "to light up or illuminate", the glow of the colors, especially gold and silver; the order of work (outline drawing with leadpoint or quill and ink; areas for gold painted with bole, "a refined red clay", or gum ammoniac, "sap"; leaf laid down and burnished so it "sparkles as the pages are turned"; then paints, pigments usually mixed with egg white to form tempera).
- Register-approved v1 (Draft Hash `8312fcddb9e47b9c59410274642bee7be9399f3cf2b1dfd02a8d3c37c6541d10`; Claude PASS 25 November and ChatGPT PASS 26 November 2026), coded in issue #86.

### Phase 2 additions (issue #88, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-23, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `manuscript-gold` (Arts → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 7 / 7 / 6.

### 26. Glass that sent a light to the horizon

- ID: `fresnel-lens`; category: Engineering & Technology.
- Subject: Optics / lighthouses. An open flame loses nearly 97% of its light and a light with a reflector 60–80%; Fresnel's 1822 lens of glass prisms in a brass framework loses at most 20% and could reach the horizon. Deep Dive: fixed and revolving lights, clockwork rotation and flash patterns, lens orders.
- Visual: Deferred (cards first, owner decision 25 November 2026): a diagram of prism rings bending lamp light into a horizontal beam may be added later as its own register-approved draft version.
- [National Park Service, Cape Hatteras National Seashore — The Fresnel lens](https://www.nps.gov/caha/learn/historyculture/fresnellens.htm?pagewanted=all): open flame loses nearly 97%, a reflector 60–80%, a Fresnel lens at most 20%; brightest earlier beams seen from 8–12 miles; light could reach the horizon, more than 20 miles away; giant beehive of multi-faceted prisms in a brass framework, most lenses with hundreds of prisms; prisms reflect and refract light; most earlier lights solid and steady; clockwork rotation; almost unlimited patterns; Bodie Island first order timing; orders (first order 12 feet high and more than 6 feet in diameter; sixth order about one foot wide, harbors and channels).
- [National Park Service — Fresnel lens](https://www.nps.gov/articles/fresnel-lens.htm): early lenses thick, excessively heavy and of poor quality glass; Fresnel completed his design in 1822; light refracted horizontally and vertically, a much stronger beam; fixed or revolving lenses; flashes per minute set by flash panels and rotation speed; clock mechanism wound by hand every few hours before automation.
- Register-approved v4 (Draft Hash `2ab4245ed57a61e6fec81c878c733c59e1e859d3fc5e2b6f99126d3274e708f0`; Claude PASS 3 December and ChatGPT PASS 4 December 2026), coded in issue #88.

### Phase 2 additions (issue #97, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-30, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `fresnel-lens` (Engineering → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 7 / 7 / 7.

### 27. The loom that read punched cards

- ID: `jacquard-cards`; category: History & Society.
- Subject: Textile machinery / information history. Jacquard's 1801 loom head read a chain of punched cards (one card per row of the design; each hole position matched a hook raised or lowered by whether it was punched), replacing the draw boy. Deep Dive: tens of thousands of reusable cards, the 1839 silk portrait, opposition by silk-weavers, Babbage's Analytical Engine and Hollerith's 1890 census tabulator.
- Visual: Deferred (cards first, owner decision 25 November 2026): a historical object drawing of a punched card pressed against hooks (hole = hook raised) with harness and threads may be added later as its own register-approved draft version.
- [Computer History Museum — The Punched Card's Pedigree](https://www.computerhistory.org/revolution/story/4): Jacquard's 1801 loom wove textiles following patterns coded on large punched cards; a complex pattern needed tens of thousands of individually punched cards, which could be used many times; Babbage's un-built Analytical Engine.
- [Computer History Museum, The Storage Engine — 1801: Punched cards control Jacquard loom](https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/): demonstrated in 1801 a loom that enabled unskilled workers to weave complex patterns in silk; silk portrait woven with 24,000 punched cards (1839, image caption); Babbage's punched cards for the Analytical Engine in 1837; Hollerith's electro-mechanical tabulator for the U.S. Census of 1890.
- [IEEE Spectrum — The Jacquard Loom: A Driver of the Industrial Revolution](https://spectrum.ieee.org/the-jacquard-loom-a-driver-of-the-industrial-revolution): two people needed on each loom; a head that attaches to the loom, controlled by a chain of punch cards laced together in a sequence, one complete card per row of the design; hole position, hook and harness; the draw boy no longer needed; several more years to make it commercially successful; opposed by silk-weavers in Paris; standard for luxury fabrics; Babbage's analytical engine envisioned in 1837 with punch-card input modeled after Jacquard's system. The 1801/1803/1804 dates given by different sources for later stages are not used.
- Register-approved v3 (Draft Hash `177bc3a8ed46c389080d48990d8b87c43fa37f35417efef3cb5603d740bb1452`; Claude PASS 3 December and ChatGPT PASS 5 December 2026), coded in issue #97.

### Phase 2 additions (issue #98, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-30, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `jacquard-cards` (History → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 8 / 7 / 7.

### 28. Wheels shaped to take a curve

- ID: `train-wheel-cones`; category: Engineering & Technology.
- Subject: Railways / wheelsets. A solid axle turns both wheels at the same rate although the outer rail of a curve is longer; conical wheels let the outer wheel ride on its thicker tread and the inner wheel on a smaller circumference, so the train momentarily runs on wheels of effectively two different sizes. Deep Dive: self-centring (the Science Buddies cup model), flanges and their friction, hunting, the US 1:20 taper, and the differential that train cars do without.
- Visual: Plate (technical diagram), in Look closer: Not to scale, taper exaggerated. Seen end-on, a solid axle joins two conical wheels, each widest on the inside next to its flange and narrowing toward the outside. On a curve the wheelset has shifted toward the outer rail, on the right: the outer wheel rests on its rail near the flange, on its larger diameter, while the inner wheel, on the left, rests near its outer edge, on its smaller diameter. Caption: On a curve the wheelset shifts toward the outer rail, so the outer wheel rolls on a larger diameter than the inner one. Taper exaggerated; not to scale. Added in issue #141 (register-approved v8).
- [Practical Engineering — Why Are Rails Shaped Like That?](https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that): solid axles called a wheelset, both wheels turning at the same rate; the outer rail longer; cylindrical wheels would always slip in a turn; conical wheels wider next to the flange; outer wheel on the thicker part of its tread, inner wheel toward its smaller-circumference edge; self-centring; flanges and friction; sinusoidal motion and hunting behavior, worst with empty cars at higher speeds; a US 1:20 taper, about a quarter inch (6 mm); the differential gearbox versus clever geometry.
- [Science Buddies — Train Wheel Science](https://www.sciencebuddies.org/stem-activities/train-wheel-science): the outside of a curve slightly longer; wheels effectively two different sizes when turning; two cups taped with their tops facing each other stay on a sloped track even when off-centered, automatically correcting course toward the center.
- Register-approved v8 (Draft Hash `19eb3709f3c73b9a914cbac041cdaf97692eb733c881977031e8e6241b603285`; Claude PASS 27 December and ChatGPT PASS 28 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v5 (Draft Hash `d6bfbb7f87f16150896ab31cd54cfaf66d70254460f8750e473aaaad307567c5`), coded in issue #98.

### Phase 2 additions (issue #107, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-07, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `train-wheel-cones` (Engineering → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 8 / 7 / 8.

### 29. Bronze gears that modeled the sky

- ID: `antikythera-gears`; category: History & Society.
- Subject: Ancient technology / astronomy. The Antikythera mechanism, found by Greek sponge divers in a Roman-era shipwreck in 1901: about a third survives, in 82 fragments with 30 bronze gears, once housed in a wooden case; gear trains drove at least seven hands (Sun, Moon and the five naked-eye planets), a Moon-phase ball and an eclipse dial. Deep Dive: thousands of hidden characters revealed by 2005 X-ray data, the 462-year and 442-year cycles of Venus and Saturn, the athletic-festivals dial, and its place in the National Archaeological Museum in Athens.
- Visual: Deferred (cards first, owner decision 25 November 2026): a historical object drawing of the front face (Sun, Moon and planet hands, Moon-phase ball, eclipse and games dials; not to scale) may be added later as its own register-approved draft version.
- [UCL News (2021) — Experts recreate a mechanical Cosmos for the world's first computer](https://www.ucl.ac.uk/news/2021/mar/experts-recreate-mechanical-cosmos-worlds-first-computer): discovered in 1901 by Greek sponge divers; a hand-powered device; only a third survived, in 82 fragments; 30 surviving bronze gears; seven hands for the Sun, Moon and five planets; the back-cover description of the cosmos display; 462 years and 442 years for Venus and Saturn; the most complex piece of engineering to have survived from the ancient world.
- [Smithsonian Magazine — Decoding the Antikythera Mechanism, the First Computer](https://www.smithsonianmag.com/history/decoding-antikythera-mechanism-first-computer-180953979): a wooden case about the size of a mantel clock with a winding knob; the rotating black and silver Moon-phase ball; the eclipse dial; thousands of characters hidden inside the fragments; the athletic-festivals dial including the Olympics; nothing as sophisticated for more than a thousand years; kept at the National Archaeological Museum in Athens. Smithsonian dates the recovery 1900–1901; the card follows UCL's 1901.
- Register-approved v1 (Draft Hash `3fb2ea4e04ec32ea77a5016782217a108bf9d7ea3cd0d72c6baa91427de3fcc2`; Claude PASS 7 December and ChatGPT PASS 8 December 2026), coded in issue #107.

### Phase 2 additions (issue #106, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-07, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `antikythera-gears` (History → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 6 / 8 / 8 / 8.

### 30. Seaweed pictures printed by the sun

- ID: `atkins-cyanotypes`; category: Arts & Culture.
- Subject: Photography / botanical illustration. Anna Atkins's self-published Photographs of British Algae: Cyanotype Impressions (1843), the first book printed and illustrated by photography: the cyanotype process (invented in 1842 by Sir John Herschel, paper coated with a solution made with ferric salts), algae laid directly on the paper, 10 to 40 minutes in sunlight, an insoluble Prussian blue image fixed by washing in water. Deep Dive: plates following William Harvey's Manual of British Algae, distribution in parts from 1843 to 1853, 411 plates per Natural History Museum volume, about 20 known copies, botany as a subject open to women, cyanotypes' low cost, and the process's later use for architects' blueprints.
- Visual: Plate (cultural or artistic process), in The idea: Schematic, not to scale. Two sheets of cyanotype paper side by side. Left, in sunlight: a seaweed specimen, drawn solid, lies directly on paper coated with iron salts, with the Sun shining on both for 10 to 40 minutes. Right, after washing in water: the paper the light reached is Prussian blue, shown as hatching, and the shape the alga covered is left white, a white negative of the specimen. Caption: Where sunlight reaches the iron-salt paper, it turns Prussian blue. After a wash in water, the shape the alga covered stays white. Schematic, not to scale. Added in issue #149 (register-approved v4).
- [Natural History Museum — Anna Atkins's cyanotypes: The first book of photographs](https://www.nhm.ac.uk/discover/anna-atkins-cyanotypes-the-first-book-of-photographs): Atkins as an English botanical artist, collector and photographer; the self-published 1843 book; Herschel; the Museum's volumes and plates; the number of known copies; women and botany; cyanotypes' cost compared with photography.
- [The Met — Anna Atkins, Photographs of British Algae: Cyanotype Impressions](https://www.metmuseum.org/art/collection/search/286656): algae placed directly on light-sensitized paper; Harvey's unillustrated manual and the handwritten labels; the process's use for architects' blueprints; uniting science with art.
- [V&A Blog — A blueprint for the future: Cyanotypes by Anna Atkins](https://www.vam.ac.uk/blog/caring-for-our-collections/a-blueprint-for-the-future-cyanotypes-by-anna-atkins): the ferric-salt solution; 10 to 40 minutes' exposure; the insoluble Prussian blue image and the water wash; distribution in parts between 1843 and 1853.
- Register-approved v4 (Draft Hash `c07059f0647bcadd3f1c182ed0d9cc3a118fc441f78e2a2a2d65b0a2f6d893c7`; Claude PASS and ChatGPT PASS 28 December 2026), coded in issue #149: adds the plate and rewords seven sentences in original words (facts unchanged). Replaces v2 (Draft Hash `156c402e2d26a1057f86f86fc93ad7920988de6444820df370ad9039498806a0`), coded in issue #106.

### Phase 2 additions (issue #96, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-30, candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `antikythera-gears` and `atkins-cyanotypes` (History → Science → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category; both were added in the same batch, so no released card moves. Category counts are now 7 / 8 / 8 / 8.

### 31. Why a rainbow sits at one angle

- ID: `rainbow-angle`; category: Science & Nature.
- Subject: Atmospheric optics. A primary rainbow forms a circular arc around the anti-solar point, at the shadow of the observer's head: inside a raindrop light is refracted and reflected once, and rays near the minimum-deviation path form a concentrated beam about 42° from the anti-solar point; blue on the inner edge, red outside; with the sun more than 42° up the whole circle is below the horizon. Deep Dive: what the anti-solar point is, the secondary bow (two reflections, about 10° further out, about twice as wide, colours reversed) and Alexander's dark band.
- Visual: Plate (scientific diagram), in The idea: a simplified view looking away from a low sun. The horizon (“Horizon”) runs across the plate; just below it is the anti-solar point (“Anti-solar point”, “the shadow of your head”). The right half of each bow is drawn as arcs centred on that point: the primary (“Primary bow, 40°–42°”, “red outside, blue inside”), with a dashed radius to its 42° edge (“≈ 42°”); the secondary about 10° further out and about twice as wide (“Secondary bow”, “about 10° further out”, “colors reversed”); and the gap between them (“Alexander's dark band”). Each arc stops at the horizon. Caption: angles approximate, colors not shown. Added in issue #137 (register-approved v8).
- [National Weather Service, Flagstaff — rainbow explainer](https://www.weather.gov/fgz/Rainbow): sun behind and rain in front; refraction and a single reflection; the minimum-deviation ray and the concentrated, strong beam; blue inner and red outer colours; the 42° threshold; the full semi-circle at sunset.
- [HyperPhysics, Georgia State University — Primary and Secondary Rainbows](https://hyperphysics.gsu.edu/hbase/atmos/rbowpri.html): the anti-solar point at the shadow of your head; the primary bow between about 40° and 42°; the whole 42° circle below the horizon; the secondary bow about 10° further out, about twice as wide, colours reversed; the darker region between the bows.
- [Paris Observatory, An Etymological Dictionary of Astronomy and Astrophysics — antisolar point](https://dictionary.obspm.fr/terms/antisolar-point/): definition of the anti-solar point, 180° from the Sun, below the horizon when the Sun is up.
- [American Meteorological Society, Glossary of Meteorology — Alexander's dark band](https://glossary.ametsoc.org/wiki/Alexander%27s_dark_band): the dark band's name, Alexander of Aphrodisias as the first known to comment on it, and his headship of the Lyceum (198–211 A.D.).
- Register-approved v8 (Draft Hash `e6fb5a0ba17f972cb8d46be4c575bfd179b69ed45f35b6322b66446bc83dce7d`; Claude PASS 21 December and ChatGPT PASS 22 December 2026), coded in issue #137: adds the plate and rewords core sentence 4 and the Deep Dive in original wording. Replaces v6 (Draft Hash `cb432672b4bae5d35797e7c170704b492949a6c33b500e1a8b663b4853aa4fe8`), coded in issue #96.

### Phase 2 additions (issue #109, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-07, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `atkins-cyanotypes` (Arts → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 7 / 9 / 8 / 8.

### 32. Why light bulbs were filled with gas

- ID: `gas-filled-bulb`; category: Engineering & Technology.
- Subject: Lighting / industrial research. General Electric's new tungsten-filament bulbs blackened or grew dim as evaporated tungsten coated the glass; since the 1830s, work on the lamp had tinkered with the filament and the bulb's atmosphere (vacuum or inert gas). Irving Langmuir, a GE researcher, found that nitrogen slowed the evaporation and suggested filling bulbs with nitrogen, later argon, and coiling the filament. Deep Dive: his findings on how thin, thick and coiled filaments radiate heat; DOE's 1913 doubling of efficiency; the patent of 18 April 1916 and the Nernst lamp made virtually obsolete; the 1932 Nobel Prize (the first nonacademic chemist); and the 1950s limit of about 10 percent of energy turned into light.
- Visual: Deferred (cards first, owner decision 25 November 2026): a diagram of a straight filament in a vacuum bulb with tungsten blackening the glass beside a coiled filament in a nitrogen- or argon-filled bulb may be added later as its own register-approved draft version.
- [APS News — This Month in Physics History: April 18, 1916: Langmuir Patents the Incandescent Lamp](https://www.aps.org/apsnews/2003/04/this-month-in-physics-history): GE's blackening tungsten bulbs; Langmuir as a GE researcher; nitrogen slowing evaporation; nitrogen, later argon, and the spiral filament; thin, thick and coiled filaments radiating heat; the 18 April 1916 patent, the Nernst lamp and the design still used; the 1932 Nobel Prize.
- [U.S. Department of Energy — The History of the Light Bulb](https://www.energy.gov/articles/history-light-bulb): the filament producing light when heated by a current; the 1835 constant electric light and the following decades of work on the filament and the bulb's atmosphere; Langmuir's 1913 inert-gas finding doubling efficiency; about 10 percent by the 1950s.
- Register-approved v2 (Draft Hash `169a1ad796fd67a9b55286be08b8b2ca9f9506038f5600e17ec01205188e774e`; Claude PASS 9 December and ChatGPT PASS 10 December 2026), coded in issue #109.

### Phase 2 additions (issue #105, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-07, candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `atkins-cyanotypes` and `gas-filled-bulb` (Arts → Science → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category; `gas-filled-bulb` was added in the same batch, so no released card moves. Category counts are now 8 / 9 / 8 / 8.

### 33. Why thunder rolls instead of snapping

- ID: `thunder-rumble`; category: Science & Nature.
- Subject: Weather / acoustics. Thunder is the acoustic shock wave from the heat of a lightning flash: lightning can be as hot as 54,000°F (30,000°C) and heats the air around its channel so fast that the expanding air forms a shock wave similar to a sonic boom; a shock wave forms at each point along the bolt, so a nearby strike's crack is followed by waves from more distant points, which together make the continuous rumble. Deep Dive: NSSL's account (above 50,000°F in a few millionths of a second, high pressure, a shock wave for the first 10 yards then ordinary sound), thunder as an accumulation of many sound waves, sound moving faster in warm air, the usual audible range of up to 10 miles (16 km), and inversions refracting sound back toward the ground, more common in winter.
- Visual: Plate (technical diagram), in Look closer: A cloud with a jagged lightning bolt running down to the ground on the left, and a listener standing on the ground on the right. Three dots mark points along the bolt, each with a dashed sound path to the listener. The lowest point is nearest, and its sound arrives first, marked 1st; the middle point is farther, 2nd; the highest point is farthest, 3rd. Together these arrivals make the rumble. Simplified and not to scale. Caption: Only three points along the bolt are shown. Sound from the nearest point reaches the listener first; waves from farther points arrive later, and together they make the rumble. Simplified and not to scale. Added in issue #141 (register-approved v4).
- [National Weather Service JetStream — The Sound of Thunder](https://www.weather.gov/source/zhu/ZHU_Training_Page/lightning_stuff/lightning2/thunder.html): thunder as the acoustic shock wave; 54,000°F (30,000°C); the sonic-boom comparison; a shock wave at each point along the bolt; the near-strike bang, crack or snap and the continuous rumble; warm and cool air; the 10-mile audible range; inversions and winter storms. (The weather.gov ZHU copy is the address web search returned for this JetStream page.)
- [NOAA National Severe Storms Laboratory — Severe Weather 101: Lightning FAQ](https://nssl.noaa.gov/education/svrwx101/lightning/faq): above 50,000°F in a few millionths of a second; no time to expand, very high pressure, outward expansion; a shock wave for the first 10 yards; thunder as an accumulation of multiple sound waves.
- Register-approved v4 (Draft Hash `4020bc90cc593672008133c805cc759922a05892b84b6a092ba6c6ead5407ffd`; Claude PASS 24 December and ChatGPT PASS 25 December 2026), coded in issue #141: adds the plate; rewords core paragraph 1 sentence 2 and core paragraph 2 sentence 1. Replaces v2 (Draft Hash `76b65f8503031bd876514072d1d15359a34332311259a4393c056368a5badd8d`), coded in issue #105.

### Phase 2 additions (issue #112, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-09, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `gas-filled-bulb` (Engineering → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 8 / 9 / 9 / 8.

### 34. A print that begins as solid black

- ID: `mezzotint`; category: Arts & Culture.
- Subject: Printmaking / intaglio. In a mezzotint, gradations of light and shade rather than lines form the image: the copperplate is first roughened ("grounded") with a rocker until it would print a solid field of velvety black, then a scraper and a burnisher smooth selected passages of the burr so they hold less ink and print lighter; the name comes from the Italian mezzo ("half") and tinta ("tone"). Deep Dive: mezzotint as intaglio, the burr and the intaglio press; first developed in Amsterdam in the second quarter of the seventeenth century by Ludwig von Siegen and Prince Rupert of the Rhine; London's eighteenth-century golden age translating oil paintings; plates wearing quickly, so only a few first-rate impressions.
- Visual: Plate (cultural or artistic process), in The idea: Schematic, not to scale; the burr is enlarged. Two cross-sections of the same mezzotint copperplate, each with a strip below it showing how it prints. Top: after rocking, the whole surface is a rough, jagged burr, and the strip below is solid black. Bottom: after scraping and burnishing, the left third keeps its full burr and prints dark, the middle third is partly smoothed and prints a half-tone, and the right third is smoothed flat and prints light. Caption: Rocked all over, the plate would print solid black. The more a passage is scraped and burnished smooth, the less ink it holds and the lighter it prints. Schematic; burr enlarged, not to scale. Added in issue #149 (register-approved v4).
- [The Metropolitan Museum of Art — The Printed Image in the West: Mezzotint](https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint): gradations rather than lines; the rocker, grounding and the solid black field; the burr, scraper and burnisher; the name and halftones; intaglio and the press; Amsterdam, von Siegen and Rupert; London's golden age; translating oil paintings; rapid wear of the plate.
- [Victoria and Albert Museum — What is print?](https://www.vam.ac.uk/articles/what-is-print): mezzotint as an intaglio technique; smoother and more polished areas holding less ink and appearing lighter in the print.
- Register-approved v4 (Draft Hash `211af246600818c2a6aaaef0c123cfb58d0b88265e1bcd201cb9933d8775d496`; Claude PASS and ChatGPT PASS 28 December 2026), coded in issue #149: adds the plate and rewords eight sentences in original words (facts unchanged). Replaces v2 (Draft Hash `d8bdc9adfcf1dffe2f5ad148dfcaf2787ce582473ad4f43bf90b8f975e874030`), coded in issue #112.

### Phase 2 additions (issue #111, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-09, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. Version 4 is an owner-authorized rewrite in original wording under the 10-word verbatim cap (owner decision on issue #118). The ID is appended to `DAILY_CARD_IDS` after `mezzotint` (Arts → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 8 / 9 / 9 / 9.

### 35. Records kept in knotted string

- ID: `khipu-cords`; category: History & Society.
- Subject: Andean record-keeping. The quipu (khipu in Quechua) is a centuries-old form of information-keeping from the Incan and Andean mountain peoples, used for numerical records from at least the 9th century; coloured cords hang from a top strand, a knot's type and position encode information, including base-ten values, and the Inca used them to tally censuses and tribute sent to Cuzco. Deep Dive: cotton or animal fibres; knots at intervals marking decimal places in Incan quipus; the khipu kamayuq who made and read them; an imperial language of record-keeping; possible more complex ciphers; destruction in the mid-1500s, few Spanish transcriptions, the numerical-only debate and the search for a “Rosetta quipu”.
- Visual: Plate (historical object, document or timeline), in The idea: Schematic quipu, not to scale. A main cord runs across the top with pendant cords hanging from it in different tones. One highlighted cord carries three rows of knots: one single knot for 100, a cluster of three single knots for 30, and, lowest and farthest from the main cord, one long knot of five turns for 5, reading 135. Caption: On a numerical quipu, rows of knots on a pendant cord follow base ten, and the lowest row, farthest from the main cord, holds the ones. Schematic, not to scale.
- [Harvard Library — Long Before the W-2, There Was the Quipu: Accounting Systems of Incan and Andean Peoples](https://library.harvard.edu/about/news/2023-04-12/long-w-2-there-was-quipu-accounting-systems-incan-and-andean-peoples): the name khipu in Quechua; centuries-old information-keeping; at least the 9th century; farmstock, debts and taxes; cotton or animal fibres and dyes; knots at intervals marking decimal places; the khipu kamayuq; thousands destroyed in the mid-1500s; the debate over numerical use and untranslated quipus.
- [National Endowment for the Humanities — Quipus, The Inca Language of Knots](https://www.neh.gov/project/quipus-inca-language-knots): knots in place of an alphabet; coloured cords from a topmost strand; type and position, base-ten values; censuses and tribute to Cuzco; an imperial language of record-keeping; Urton and more complex ciphers; few Spanish transcriptions; the “Rosetta quipu”.
- [Smarthistory (Kylie E. Quave) — The Inka khipu](https://smarthistory.org/?p=62478): supports the drawing: pendant cords hanging from a main cord, knot types and their rows in base ten, the ones row farthest from the main cord, long knots for units.
- Register-approved v5 (Draft Hash `49160ab3e8cfdeeebec8fcaeb3657812cac55cd6bbfbfaaccdd3893293a29cb2`; Claude PASS 29 December and ChatGPT PASS 30 December 2026), coded in issue #156: adds the plate and Source 3 (Smarthistory) to support it; text unchanged. Replaces v4 (Draft Hash `eb6d21bc371bc8b0ae71a020545e44dbeb0b9695b2f2db60f911bf6b814861fd`), coded in issue #111.

### Phase 2 additions (issue #123, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-14, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `mezzotint` and `khipu-cords` (Arts → Science → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 9 / 9 / 9 / 9.

### 36. A blue the sea makes itself

- ID: `ocean-blue`; category: Science & Nature.
- Subject: Light in seawater. The surface reflects the sky, but the blue remains below it: water absorbs the longest wavelengths first, so red and orange are mostly gone within a few meters, then yellow and green, while blue and violet reach deepest and are scattered by particles. Deep Dive: sediment turns water brown and phytoplankton green or red; turquoise shallows; hardly any light past 200 meters and none past 1,000; red and black deep-sea animals.
- Visual: Plate (technical diagram), in The idea: Not to scale. Sunlight enters the sea at the surface. Three downward arrows of different lengths show how far colors of light travel: red and orange stop first, mostly gone a few meters down; yellow and green go next; blue and violet reach deepest. A dashed line far below marks 200 meters, past which hardly any light penetrates. Caption: Water absorbs the longest wavelengths first, so blue and violet light reach deepest. Depths not to scale. Added in issue #141 (register-approved v3).
- [Woods Hole Oceanographic Institution — Why is the ocean blue?](https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-the-ocean-blue/): the surface reflecting the sky and the blue remaining below; the visible spectrum and wavelengths; absorption order; scattering by particles; sediment, phytoplankton and chlorophyll; turquoise shallows; red and black deep-sea animals.
- [NOAA National Ocean Service — Why is the ocean blue?](https://oceanservice.noaa.gov/facts/oceanblue.html): the ocean as a sunlight filter; other hues; hardly any light past 656 feet (200 meters) and none past 3,280 feet (1,000 meters).
- Register-approved v3 (Draft Hash `e6f7568a3d27e49902278a6a9b7cb6b35fd7c191ebee66302ede7d6284647e3b`; Claude PASS 27 December and ChatGPT PASS 28 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v1 (Draft Hash `37644af1303e5248b7fc9a8b7f6e5dfdda29ceb5b8ac99fe6ab5de57d6902605`), coded in issue #123.

### Phase 2 additions (issue #102, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-04, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `khipu-cords` (History → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 10 Arts & Culture and 9 in each other category.

### 37. Colors meant to mix in the eye

- ID: `seurat-dots`; category: Arts & Culture.
- Subject: Seurat’s separate touches of color. The Neo-Impressionists came to believe that interwoven touches of pigment would look more vibrant to a viewer than colors blended on a palette (mélange optique, or optical mixture); Divisionism and Pointillism. Deep Dive: Félix Fénéon’s name for the movement at the 1886 Impressionist exhibition; the width, studies, reworking and dates of *A Sunday on La Grande Jatte — 1884*; Signac after Seurat’s death in 1891; the Fauves, Mondrian and Kandinsky.
- Visual: Deferred (cards first, owner decision 25 November 2026): a two-scale zoom of unmixed complementary dots may be added later as its own register-approved draft version.
- [The Met, Heilbrunn Timeline of Art History — Georges Seurat (1859–1891) and Neo-Impressionism](https://www.metmuseum.org/essays/georges-seurat-1859-1891-and-neo-impressionism): the Neo-Impressionist circle and its measured technique; color theory, Henry and Chevreul; optical mixture and the shimmer of light; Divisionism and Pointillism; Fénéon and the 1886 exhibition; the “virtual manifesto”; Seurat’s death and Signac; the Fauves, Mondrian and Kandinsky.
- [Art Institute of Chicago — A Sunday on La Grande Jatte — 1884](https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884): dots and dashes of complementary colors seen up close; the painting’s width; sketches and larger canvases; the return two years after starting; the dates of the work and its border.
- Register-approved v2 (Draft Hash `a037a9c402e8b9e5c6b31b6d27acd5f7bace929ae0655ca4d845444a78798140`; Claude PASS 15 December and ChatGPT PASS 16 December 2026), coded in issue #102.

### Phase 2 additions (issue #114, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-09, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `seurat-dots` (Arts → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 10 Arts & Culture, 10 Engineering & Technology, 9 Science & Nature and 9 History & Society.

### 38. Cooking hotter than boiling water

- ID: `pressure-cooker`; category: Engineering & Technology.
- Subject: Pressure and boiling point. Trapped steam raises the pressure in a sealed cooker by up to 15 psi, to almost 30 psi, where water boils at 121°C (250°F), so most cooking reactions go faster. Deep Dive: food stays moist and rice needs less water, but cookers have a minimum amount of water; lower boiling points at altitude; why home canning needs a pressure canner to reach 240°F; mechanisms that stop too much pressure building up.
- Visual: Plate (technical diagram), in Look closer: Two cooking vessels at sea level, one above the other. At the top, an open pot of water has nothing over it, so it works at normal air pressure, 14.7 psi, and its water boils at 100°C (212°F). Below it, a sealed pressure cooker holds food in water under a closed lid; steam that cannot escape gathers above the food, the pressure rises to almost 30 psi, and the water boils at 121°C (250°F). Caption: At sea level. The open pot works at normal air pressure; the sealed cooker traps its steam, raising the pressure and the boiling point. Simplified and not to scale. Added in issue #141 (register-approved v7).
- [Exploratorium — Pressure Cooking](https://www.exploratorium.edu/food/pressure-cooking): boiling point and pressure; trapped steam; 14.7, 15 and almost 30 psi; faster reactions; moisture, rice and the minimum-water precaution; altitude; safety mechanisms.
- [University of Illinois Extension — Pressure Canners](https://extension.illinois.edu/food-preservation/pressure-canners): the 212°F limit of boiling-water canners; pressurized steam; the 240°F needed for canning safety; pressure adjustments above 1,000 feet.
- Register-approved v7 (Draft Hash `994a28b1cfa2a3e952a83f0694f66a5ad07d1d0c26404c6506f3b6687bb97b14`; Claude PASS 23 December and ChatGPT PASS 24 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v5 (Draft Hash `6a94fac26d370d8cd6a8ba8568b3605eae5ef403f8c9475c467b56b0f5dc925e`), coded in issue #114.

### Phase 2 additions (issue #89, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-11-25, candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is added to `DAILY_CARD_IDS` between `khipu-cords` and `seurat-dots` (History → Science → Arts) rather than at the end, because the list wraps to `venus-clocks` (Science); no two consecutive cards share a category. Category counts are now 10 Arts & Culture, 10 Engineering & Technology, 10 Science & Nature and 9 History & Society.

### 39. Feet that stick without glue

- ID: `gecko-feet`; category: Science & Nature.
- Subject: Biology / adhesion physics. Gecko toes carry millions of setae (up to 500,000 on a single foot), each with hundreds of spatulae 200 billionths of a meter wide; in 2002 researchers reported the first direct experimental evidence that setae stick by van der Waals forces, ruling out capillary adhesion. Deep Dive: the Berkeley ant and 45-pound-child comparisons, detachment above 30 degrees, geometry rather than surface chemistry as the design principle, and rudimentary artificial hair tips as proof of concept.
- Visual: Plate (scientific or natural-history plate), in Look closer: Three views, each a magnified part of the one above. At the top, a gecko toe whose underside is lined with tiny hairs called setae. In the middle, one seta, a hair that splits at its end into many tips. At the bottom, a few of those tips, the spatulae, each ending in a pad that rests on a surface, where van der Waals forces hold it. Simplified and not to scale. Caption: Each view magnifies part of the one before it: a toe, one of its hairs (a seta), and that hair's tips (spatulae). Simplified and not to scale; only a few hairs and tips are drawn. Added in issue #141 (register-approved v7).
- [Autumn et al. (2002), PNAS — Evidence for van der Waals adhesion in gecko setae (PubMed Central)](https://pmc.ncbi.nlm.nih.gov/articles/PMC129431): foot glands absent; setae and their tips; first direct experimental evidence for van der Waals adhesion; equal adhesion on strongly hydrophobic and hydrophilic surfaces; capillary adhesion rejected; geometry, not surface chemistry; preliminary physical models as proof of concept. Both reviewers used the owner’s saved copy in Drive `04_Fact_Check_Sources`.
- [UC Berkeley News (2002) — Gecko feet and van der Waals forces](https://newsarchive.berkeley.edu/news/media/releases/2002/08/26_gecko.html): no suction, glue or static electricity; up to 500,000 hairs per foot; tips 200 billionths of a meter wide; the ant, dime and 45-pound-child comparisons; the single-toe remark; rudimentary artificial hair tips.
- [UC Berkeley EECS — History of Synthetic Gecko Adhesive Research](https://people.eecs.berkeley.edu/~ronf/Gecko/gecko-history.html): weak molecular attractions; a seta is non-adhesive unless first dragged parallel to the surface, and detaches at angles greater than 30 degrees.
- Register-approved v7 (Draft Hash `0ac816f966e6993bd7774ee2464a88f9bbb8daa9a859a6fb9839fc2be648161c`; Claude PASS 23 December and ChatGPT PASS 24 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v5 (Draft Hash `362f05498ea033b1ffb43c89d2b0e26e6360da7bc41fb29b01c85e54eb3f2574`), coded in issue #89.

### Phase 2 additions (issue #116, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-11, candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is added to `DAILY_CARD_IDS` between `seurat-dots` and `pressure-cooker` (Arts → Science → Engineering) rather than at the end, because the list wraps to `venus-clocks` (Science); no two consecutive cards share a category. Category counts are now 10 Arts & Culture, 10 Engineering & Technology, 11 Science & Nature and 9 History & Society.

### 40. Why wet sand dries under your foot

- ID: `wet-sand-footprint`; category: Science & Nature.
- Subject: Granular physics. Foot pressure deforms wet beach sand; its densely packed grains have to spread apart to move, so the sand expands and the water drains away (dilatancy, first described by Osborne Reynolds in 1885). Deep Dive: Reynolds’s ether research, his February 1886 demonstration with a water-filled balloon of buckshot, and the modified test in which the balloon turned rigid as pore water pressure dropped.
- Visual: Plate (technical diagram), in The idea: Not to scale; grains enlarged. Two close-ups of wet beach sand side by side. Left, before the step: round grains densely packed, with water, shown as hatching below a water line, filling the gaps between them up to the surface. Right, under the weight of a foot, shown as an arrow pressing down: the grains have spread apart into a looser arrangement, so the sand takes up more room, and the water line has dropped below the top grains, leaving the surface dry. Caption: Under your weight the packed grains spread apart, and the water drains away from the surface. Schematic; grains enlarged, not to scale. Added in issue #141 (register-approved v5).
- [H. M. Jaeger and Sidney R. Nagel — Physics of the Granular State (Science, 1992)](https://pdodds.w3.uvm.edu/teaching/courses/2009-08UVM-300/docs/others/1992/jaeger1992a.pdf): dilatancy seen when walking on a beach; Reynolds in 1885; densely packed material spreading to make room for passing grains; the minimum packing density. Both reviewers used the owner’s saved copy in Drive `04_Fact_Check_Sources`.
- [ASCE Geo-Institute — An ethereal discovery: the connection between soil mechanics and the dawn of relativity in physics](https://www.geoinstitute.org/news/ethereal-discovery-connection-between-soil-mechanics-and-dawn-relativity-physics): Reynolds’s ether research and rigid granules; the February 1886 Royal Society demonstration; both balloon tests; pore water pressure; beach sand under visitors’ heels.
- Register-approved v5 (Draft Hash `637ee8dd6d3ee8ac55894ff4176dd75175b88f19e6aa18c9643ed9f901244654`; Claude PASS 27 December and ChatGPT PASS 28 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v4 (Draft Hash `acfa8c539881b43fba1a77c1a18c37de976f03d1bcd1295b03bb41d8cadee9a6`), coded in issue #116.

### Phase 2 additions (issue #124, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-14, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `pressure-cooker` (Engineering → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 10 Engineering & Technology, 11 Science & Nature and 9 History & Society.

### 41. The color missing from marble statues

- ID: `painted-statues`; category: Arts & Culture.
- Subject: Ancient sculpture and polychromy. Greek and Roman sculpture was painted, gilded, silvered and inlaid; burial, aging, early modern restoration and harsh cleaning removed most of the color, and researchers look for traces with microscopes, ultraviolet and infrared photography and materials analysis. Deep Dive: evidence from wall paintings, vessels and texts; a painted terracotta head shown at the Getty in 2008, with Egyptian blue on its beard; Roman taste for white marble and for colored marbles.
- Visual: Deferred (cards first, owner decision 25 November 2026): one sculpted head shown bare and with its detected colors may be added later as its own register-approved draft version.
- [The Metropolitan Museum of Art — Polychromy of Roman Marble Sculpture](https://www.metmuseum.org/essays/polychromy-of-roman-marble-sculpture): paint, gilding, silvering and inlay; the near absence of color at rediscovery in the Renaissance; complete and selective painting; causes of loss; methods of finding traces and their limits; white and colored marbles.
- [J. Paul Getty Museum — The Color of Life (Getty Villa Exhibitions)](https://www.getty.edu/art/exhibitions/color_of_life/): statues typically painted in antiquity; fading through burial, aging and overzealous cleaning; wall paintings, vessels and texts; the terracotta head, its colors, Egyptian blue and the probable deity.
- Register-approved v2 (Draft Hash `93ed30469535cdaa5149d98f4535085997d72c2b004b9e450e09e2127e6ddb38`; Claude PASS 16 December and ChatGPT PASS 17 December 2026), coded in issue #124.

### Phase 2 additions (issue #129, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-16, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `painted-statues` (Arts → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 10 Engineering & Technology, 11 Science & Nature and 10 History & Society.

### 42. The first meter came up short

- ID: `meter-survey`; category: History & Society.
- Subject: Measurement history and geodesy. The meter was meant to be one ten-millionth of the distance from the North Pole to the equator; Méchain and Delambre surveyed the line from Dunkirk to Barcelona from 1792, and the platinum bar that resulted was 0.2 millimeters short because the curvature of the Earth had been miscalculated. Deep Dive: the two sectors, triangulation and the Borda repeating circle; Delambre’s arrests, removal and reinstatement; the 1960 and 1983 redefinitions.
- Visual: Plate (technical diagram), in Look closer: Schematic, not to scale. A quarter circle runs from the North Pole at the top left down to the equator at the bottom right: the pole-to-equator line through Paris, one ten-millionth of which was to be the meter. A short stretch partway along it is the Dunkirk to Barcelona survey, also drawn enlarged at the right as a north-to-south line. Rodez divides it into two unequal parts: the longer northern part, from Dunkirk to Rodez, was Delambre’s, and the shorter southern part, from Rodez to Barcelona, was Méchain’s. Caption: Schematic, not to scale. The survey measured one stretch of the pole-to-equator line, shown enlarged at right; Rodez split it into two unequal parts. Added in issue #141 (register-approved v4).
- [National Institute of Standards and Technology — Meter (SI Redefinition)](https://www.nist.gov/si-redefinition/meter): the 1792 survey; the ten-millionth definition and the line through Paris; seven or so years of work; the platinum bar, its 0.2-millimeter shortfall and why its length was kept; the 1960 and 1983 definitions.
- [MacTutor History of Mathematics, University of St Andrews — Jean Baptiste Joseph Delambre](https://mathshistory.st-andrews.ac.uk/Biographies/Delambre/): the two unequal sectors; triangulation with the Borda repeating circle; the arrests of 1792; the December 1793 removal and May 1795 reinstatement; the reports and the platinum bar of 1799.
- Register-approved v4 (Draft Hash `bc8bd51e05f6f2e42b178c37de2e5a6ab0f0c0160d6a1faef92ed78e17297bc2`; Claude PASS 25 December and ChatGPT PASS 26 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v1 (Draft Hash `81d7e120f5725ce78c447b1b3132a1a4073109baba7247dc59081f3af09d0a72`), coded in issue #129.

### Phase 2 additions (issue #131, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-18, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `pressure-cooker` and `painted-statues` (Engineering → Science → Arts), because the rotation wraps to `venus-clocks`, also Science; no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 10 Engineering & Technology, 12 Science & Nature and 10 History & Society.

### 43. The flat floor under a puffy cloud

- ID: `flat-clouds`; category: Science & Nature.
- Subject: Weather and cloud formation. Rising air expands and cools until it reaches its dew point at the lifting condensation level; temperature and dew point near the ground are fairly even, so that height varies little and cumulus bases look level. Deep Dive: ways air starts to rise; condensation nuclei and the slow fall of droplets; condensation heat that builds the billowing top; why the base is not a sharp boundary.
- Visual: Plate (technical diagram), in Look closer: Simplified side view, not to scale. Air rises from the sun-warmed ground in upward arrows, expanding and cooling as it climbs. A dashed horizontal line marks the condensation level, where the rising air reaches its dew point. Two cumulus clouds sit side by side with lumpy, billowing tops, and both have flat bases resting on that same dashed line, because the rising air reaches its dew point at about the same height. Above the base, condensation gives off heat, so the air keeps climbing. Caption: Simplified, not to scale. Rising air reaches its dew point at about the same height, so neighbouring clouds share a level base. Added in issue #141 (register-approved v2).
- [The Weather Guys, University of Wisconsin–Madison — Why are clouds relatively flat on the bottom?](https://wxguys.ssec.wisc.edu/2025/01/07/flat-bottom-clouds): flat-looking bases; air expanding and cooling as it rises; dew point, 100% relative humidity and the lifting condensation level; uniform conditions near the ground; the base seen from the ground and from a plane.
- [National Weather Service training page — Cloud Development](https://www.weather.gov/source/zhu/ZHU_Training_Page/clouds/cloud_development/clouds.htm): the cauliflower shape of large cumulus; ways air is lifted; condensation nuclei; droplet size and fall time; latent heat, buoyancy and the billowing columns.
- Register-approved v2 (Draft Hash `79283f90618f3c8de9306f0acc2cad849feeb85934d5f501ef510a9eab4894ed`; Claude PASS 21 December and ChatGPT PASS 25 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v1 (Draft Hash `62d26451ccf96f7602629fb010c3f5db34b917cb14df026fbb7fe9b2d565b609`), coded in issue #131.

### Phase 2 additions (issue #103, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-04, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `pressure-cooker` and `flat-clouds` (Engineering → History → Science) rather than at the end, because `meter-survey`, the last ID, is also History; no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 10 Engineering & Technology, 12 Science & Nature and 11 History & Society.

### 44. Steering by stars, waves and birds

- ID: `star-compass`; category: History & Society.
- Subject: Navigation and Polynesian wayfinding, as described by navigator Nainoa Thompson. The star compass is a mental construct dividing the horizon into 32 houses of 11.25 degrees; about 220 stars memorized by where they rise and set; the low sun, then the waves, when the sun is high or hidden. Deep Dive: the compass gives direction, not position, so speed, direction and time must be tracked; the 400-mile target box around Tahiti; the noio and manu o ku, land-based terns that sleep on islands at night; wave patterns near land; the star compass credited to Mau Piailug.
- Visual: Plate (historical object), in The idea: A circle stands for the visual horizon, marked with 32 evenly spaced ticks, one for each house, 11.25 degrees apart. The four longer ticks, at the top, right, bottom and left, are the cardinal points: North, East, South and West. A star rises at a house in the northeast; its dashed path runs west to the matching house in the northwest, where it sets in the house with the same name. Caption: The star compass: 32 houses around the horizon. A star sets in the house with the same name as the one it rose in, on the opposite side. Added in issue #141 (register-approved v4).
- [Polynesian Voyaging Society — The Star Compass, by Nainoa Thompson](https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-navigation/the-star-compass/): the star compass as a mental construct; 32 houses and 11.25 degrees; about 220 stars; the sun when low, the waves; dead reckoning; the target box; the noio and manu o ku as land-based birds; Mau Piailug.
- [PBS Wayfinders — Wayfinding, by Nainoa Thompson](https://www.pbs.org/wayfinders/wayfinding2.html): no speedometer, compass or watch; navigation done in the head; the manu o ku flying home at sunset; wave patterns near land. Reviewers used the owner’s saved copy in Drive `04_Fact_Check_Sources`.
- Register-approved v4 (Draft Hash `56b2234a0b65c17cb4d6355a15081d3e052e04b5f6f10424bda6bed951e79b35`; Claude PASS 25 December and ChatGPT PASS 26 December 2026), coded in issue #141: adds the plate, text unchanged. Replaces v3 (Draft Hash `e7acce0b23452459445d6e76461491017520b3731edd11dac9fee8a55ba596b8`), coded in issue #103.

### Phase 2 additions (issue #121, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-11, candidate 5); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `meter-survey` (History → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 11 Engineering & Technology, 12 Science & Nature and 11 History & Society.

### 45. The Tube map that set geography aside

- ID: `tube-map`; category: Engineering & Technology.
- Subject: Information design and the London Underground map. The first whole-system maps of 1908; later designers enlarging the centre; Harry Beck, an Underground draughtsman since 1924, drawing in 1931 a diagram based on station order, line direction and interchanges rather than distance, with only horizontal, vertical and 45-degree lines and evenly spaced stations. Deep Dive: the 1931 rejection and 1932 acceptance; the January 1933 pocket map and its 750,000-copy first run; a template for transport maps; Beck as main designer to 1959; second place in a 2006 design vote.
- Visual: Deferred (drafted while cards came first): a geographic 1920s-style map beside Beck’s diagram, showing straightened 45-degree lines and the magnified centre, may be added later as its own register-approved draft version.
- [London Transport Museum — Transforming the Tube map: Harry Beck’s iconic design](https://www.ltmuseum.co.uk/collections/stories/design/transforming-tube-map-harry-becks-iconic-design): the 1908 maps; earlier distortions; Beck’s background and 1924 start; the 1931 diagram and its rules; the rejection, retry and 1932 acceptance; the 1933 pocket map, print runs and success; Beck’s years as designer; the 2006 vote; today’s map. Reviewers used the owner’s saved copy in Drive `04_Fact_Check_Sources`.
- [Transport for London — Original 1933 Tube map](https://tfl.gov.uk/corporate/about-tfl/culture-and-heritage/art-and-design/harry-becks-tube-map): the map as a template for transport maps the world over. ChatGPT used the owner’s saved copy in Drive `04_Fact_Check_Sources`.
- Register-approved v2 (Draft Hash `01f8c5513c577247ccb648d9d879a6b404512148981cefb66c99d5b7165cfe47`; Claude PASS 15 December and ChatGPT PASS 20 December 2026), coded in issue #121.

### Phase 2 additions (issue #130, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-16, candidate 5); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `star-compass` and `flat-clouds` (History → Engineering → Science) rather than at the end, because `tube-map`, the last ID, is also Engineering; no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 12 Engineering & Technology, 12 Science & Nature and 11 History & Society.

### 46. The white specks in Roman concrete

- ID: `roman-concrete`; category: Engineering & Technology.
- Subject: Materials science and Roman concrete. The Pantheon’s unreinforced dome, dedicated in 128 C.E.; millimetre-scale lime clasts, once dismissed as careless mixing; the 2023 MIT-led proposal that they let the concrete heal: cracks run through the clasts, water makes a calcium-saturated solution, and calcium carbonate fills the crack. Deep Dive: hot mixing with quicklime and faster curing; deliberately cracked hot-mixed samples that sealed while a quicklime-free control kept leaking; Pozzuoli volcanic ash; the team’s work, as of January 2023, to commercialize a modified cement.
- Visual: Deferred (drafted while cards came first): a crack passing through a lime clast, water entering, and calcium carbonate filling the gap may be added later as its own register-approved draft version.
- [MIT News — Riddle solved: Why was Roman concrete so durable?](https://news.mit.edu/2023/roman-concrete-durability-lime-casts-0106): modern concrete crumbling; the Pantheon; lime clasts and their earlier dismissal; the MIT, Harvard, Italy and Switzerland team; cracks through the clasts; the calcium-saturated solution and calcium carbonate; slaking, quicklime and hot mixing; curing times; the cracked-sample test and control; Pozzuoli ash; commercialization.
- [Science Advances, via DSpace@MIT — Hot mixing: Mechanistic insights into the durability of ancient Roman concrete (abstract)](https://dspace.mit.edu/handle/1721.1/147056): the paper’s title, its January 2023 publication, quicklime with or instead of slaked lime, and the self-healing potential of lime clast–containing mixtures (abstract only).
- Register-approved v3 (Draft Hash `5414d81f202600db6508833bc2096cf3d95407f88974f4d3a02d3ea1b2a52a1e`; Claude PASS 20 December and ChatGPT PASS 21 December 2026), coded in issue #130.

### Phase 2 additions (issue #143, December 2026)

Topic from the owner’s picks (Topic Candidates 2026-12-28 (owner picks), candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `painted-statues` and `meter-survey` (Arts → Engineering → History) rather than at the end, because `tube-map`, the last ID, is also Engineering; no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 13 Engineering & Technology, 12 Science & Nature and 11 History & Society.

### 47. The bend that keeps the sewer out

- ID: `sink-trap`; category: Engineering & Technology.
- Subject: Plumbing and sanitation. The U-shaped trap under a sink holds a little water after the sink drains, and that water blocks sewer gas from rising into the house; a toilet has a trap too. Alexander Cumming’s 1775 UK patent for a flushing toilet, centred on an S-shaped trap. Deep Dive: water flowing toward the sewer can create a pressure difference that siphons a trap dry; vent pipes keep both sides of the trap at atmospheric pressure and let sewer gas disperse above the roof; the S-shape adapted into the U-bend, credited by the Science Museum to Thomas Crapper; the P trap.
- Visual: Plate (technical diagram), in The idea: Schematic cutaway of a sink trap, not to scale. The drain from the sink runs down into a U-shaped bend, climbs back up and turns sideways into a drainpipe in the wall. Water, shown as hatching, fills the bottom of the U. Sewer gas, shown as a dashed arrow, comes from the pipe in the wall and stops at the water’s surface. The pipe in the wall leads down to the sewer and up, as a vent, to the roof. Caption: The water held in the bend blocks sewer gas, and the vent lets air reach both sides of the trap so that water is not siphoned away. Schematic, not to scale.
- [University of Houston, The Engines of Our Ingenuity — Traps and Vents (episode 3110)](https://engines.egr.uh.edu/episode/3110): the U-shaped bend and its name; the water that blocks sewer gas; the toilet’s visible trap; pressure differences and siphoning; vents to the roof that keep both sides at atmospheric pressure and disperse sewer gas; the P trap.
- [The National Archives (UK) — Innovations in toilet design](https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-topic/business-finance-and-innovation/toilet-design/): Alexander Cumming, Scottish watchmaker, and his 1775 patent for a flushing toilet; the S-shaped trap with water resting in the bend.
- [Science Museum Blog — A flushing story](https://blog.sciencemuseum.org.uk/a-flushing-story/): Cumming’s S-shaped trap and its adaptation into the U-bend, credited to Thomas Crapper.
- Register-approved v3 (Draft Hash `4043c112152c935d6394f781719bdd82b3fbada92b2285f907a12c52d5612ec9`; Claude PASS and ChatGPT PASS 28 December 2026), coded in issue #149 (card issue #143).

### Phase 2 additions (issue #147, December 2026)

Topic from the owner’s picks (Topic Candidates 2026-12-28 (owner picks), candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `tube-map` (Engineering → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 11 Arts & Culture, 13 Engineering & Technology, 12 Science & Nature and 12 History & Society.

### 48. Clock hands that may follow a shadow

- ID: `clockwise-shadow`; category: History & Society.
- Subject: Timekeeping history. When the sun crosses the southern sky from east to west, a sundial’s shadow turns clockwise; McWilliams (The Irish Times) and Country Life say the first clockmakers probably copied that pattern, which cannot be proved. Deep Dive: with the sun to the north the shadow can move anti-clockwise; clockmaking was almost entirely the work of northern countries; rare anti-clockwise clocks (Paolo Uccello’s in Florence’s Duomo, Prague’s Jewish Town Hall, Bolivia’s congress in La Paz from 2014, novelty pub clocks).
- Visual: Plate (historical object, document or timeline), in The idea: Two simplified sundials seen from above, north at the top, not to scale. Left, the sun to the south; the shadow falls north and turns clockwise. Right, the sun to the north; the shadow falls south and turns anti-clockwise. Caption: Simplified, not to scale. With the sun to the south, a sundial’s shadow turns clockwise; with the sun to the north, it turns anti-clockwise.
- [The Irish Times — Why clocks are designed to rotate the way they do (Brendan McWilliams)](https://www.irishtimes.com/news/why-clocks-are-designed-to-rotate-the-way-they-do-1.334397): the sundial’s clockwise shadow; first clockmakers probably adopting the familiar pattern; the antipodes and an anti-clockwise shadow; novelty pub clocks.
- [Country Life — Curious Questions: Why do clocks go clockwise? (Martin Fone)](https://countrylife.co.uk/luxury/curious-questions-why-do-clocks-go-clockwise-213343): mechanical clocks copying the sundial’s motion and hour order; no way to prove it; northern clockmaking; Uccello’s Duomo clock, the Prague Jewish Town Hall clock and La Paz (2014) as relatively rare exceptions.
- Register-approved v3 (Draft Hash `ebd9393fa1a3e447bd130e0bd011654ce7b6d96bbf39d78f99735e733ad55482`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #147).

### Phase 2 additions (issue #151, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-25, candidate 1); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `clockwise-shadow` (History → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 12 Arts & Culture, 13 Engineering & Technology, 12 Science & Nature and 12 History & Society.

### 49. How & got its name

- ID: `ampersand-name`; category: Arts & Culture.
- Subject: Typography and word history. & began as a ligature of e and t, the Latin et; an early example is Pompeii graffiti, written no later than 79 AD. Children once recited & after Z as “and per se and”, which ran together into ampersand. Deep Dive: per se attached to letters that were also words; the late-18th-century first known English use (Merriam-Webster); a shape 1,500 years older than its name; the mondegreen; Roman scribes’ cursive E and T; the 27th member of a 19th-century alphabet; “&c”.
- Visual: Plate (diagram or timeline), in The idea: A three-part diagram. The end of an old schoolroom alphabet, X, Y, Z, &; the recited phrase “and per se and” with an arrow to the single word ampersand; and a short timeline, not to scale: by 79 AD (an & in Pompeii graffiti), the late 1700s (earliest known English use of the word), the 1800s (ABCs ending with &). Caption: The shape is ancient; the name came from reciting it at the end of the alphabet. Timeline not to scale.
- [Merriam-Webster — How the & Came by its Name](https://www.merriam-webster.com/grammar/the-history-of-ampersand): per se and its use with single letters that were also words; the late-18th-century earliest known English use; the 19th-century alphabet’s likely 27th member.
- [Dictionary.com — What Character Was Removed From The Alphabet?](https://www.dictionary.com/e/ampersand/): the e–t ligature and Latin et; the Pompeii graffiti and 79 AD; the early-1800s recitation; the shape older than its name by more than 1,500 years; the mondegreen; Roman scribes’ cursive; “&c”.
- Register-approved v3 (Draft Hash `9d37a2be7d8f88c4c332872079d93e7205f515be664b3e8adfd6eee91e793283`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #151).

### Phase 2 additions (issue #144, December 2026)

Topic from the owner’s picks (Topic Candidates 2026-12-28 (owner picks), candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `ampersand-name` (Arts → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 12 Arts & Culture, 14 Engineering & Technology, 12 Science & Nature and 12 History & Society.

### 50. The sliding wedges that close a zipper

- ID: `zipper-slider`; category: Engineering & Technology.
- Subject: Mechanisms and invention. The slider is a set of wedges: moving up, its slanted inner edges squeeze two offset rows of teeth together so each hollow drops onto a hook; moving down, a plow-shaped wedge tips the teeth apart. Deep Dive: Whitcomb Judson’s 1893 clasp-locker patent and the Chicago World’s Fair; fasteners that popped open; Gideon Sundback hired in 1906 and his 1917 patent for teeth with an indent and a bump; B.F. Goodrich’s 1923 rubber boots named the Zipper.
- Visual: Plate (diagram or technical illustration), in The idea: Schematic of a zipper slider seen from the front, enlarged and not to scale. Above, the two rows of teeth spread apart; the slider’s slanted inner edges, marked with arrows, press them together; below, the teeth alternate and mesh. An arrow shows the slider moving up to close. The wedge inside is not drawn. Caption: Moving up, the slider's slanted edges press the two staggered rows together, so each hollow settles onto a hook. Pulled down, a plow-shaped wedge inside the slider pushes them apart. Enlarged, not to scale.
- [HowStuffWorks — The Track](https://science.howstuffworks.com/innovation/everyday-innovations/zipper2.htm): the slider’s wedges, the set angle and slanted edges, offset rows and hooks, teeth very difficult to separate, the plow-shaped wedge that opens them. Owner-saved copy for reviewers in Drive `04_Fact_Check_Sources`.
- [Lemelson-MIT — Whitcomb Judson](https://lemelson.mit.edu/resources/whitcomb-judson): Judson’s 29 August 1893 clasp-locker patent and the Chicago World’s Fair.
- [Scientific American — Google Pays Homage to Zipper Engineer Gideon Sundback](https://www.scientificamerican.com/blog/observations/google-pays-homage-to-zipper-engineer-gideon-sundback/): the company’s fasteners popping open; Sundback hired in 1906; “The great need was to eliminate the hooks”. Owner-saved copy for reviewers in Drive `04_Fact_Check_Sources`.
- [National Inventors Hall of Fame — How Gideon Sundback Perfected the Zipper](https://www.invent.org/blog/inventors/gideon-sundback-zipper): Sundback’s teeth with an indent and a bump; his 20 March 1917 patent; B.F. Goodrich’s 1923 boots named for the fastener’s sound.
- [Smithsonian National Museum of American History — Sundback’s Modern Slide Zipper Patent Model, 1915](https://www.si.edu/object/nmah_860486): Sundback’s 1915 slide-zipper patent model and its teeth.
- Register-approved v5 (Draft Hash `6c2ec99f9f9bd8ee5848fcb427b8e04671252f8eabe5ecc29d569af50cc4b4ce`; Claude PASS and ChatGPT PASS 28 December 2026), coded in issue #156 (card issue #144).

### Phase 2 additions (issue #148, December 2026)

Topic from the owner’s picks (Topic Candidates 2026-12-28 (owner picks), candidate 5); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is placed in `DAILY_CARD_IDS` between `ampersand-name` and `zipper-slider` (Arts → Science → Engineering) rather than at the end, because the list wraps to `venus-clocks` (Science); no two consecutive cards share a category. Category counts are now 12 Arts & Culture, 14 Engineering & Technology, 13 Science & Nature and 12 History & Society.

### 51. The hush after fresh snow

- ID: `snow-hush`; category: Science & Nature.
- Subject: Acoustics. Fresh snow is porous, compared by David Herrin (University of Kentucky) to sound-absorbing foam; open space in its six-sided crystals buffers sound, and a couple of inches absorbs roughly 60 percent of audible sound on average. Deep Dive: a smooth, hard or wind-packed surface reflects sound (Nolan Doesken, Colorado State); melting shrinks the spaces and ice can make sounds louder (MSU Extension); falling snow is quieter than rain; people staying indoors.
- Visual: Plate (scientific or natural-history plate), in The idea: Two simplified side views of snow on the ground, not to scale. Left, fresh porous snow drawn full of small open spaces, with three sound arrows ending inside it; right, smooth hard snow as a solid band, with one sound arrow bouncing back up. Caption: Simplified, not to scale. Fresh, porous snow absorbs much of the sound that reaches it; a smooth, hard surface helps reflect it.
- [University of Kentucky UKNow — The Science Behind Snow's Serenity](https://uknow.uky.edu/campus-news/science-behind-snows-serenity): Herrin’s comparison with sound-absorbing foam; roughly 60 percent absorbed by a couple of inches of snow; a pretty good sound absorber; rain falling faster and making a sound.
- [Colorado State University — Ask Tom Why (Nolan Doesken)](https://newsmediarelations.colostate.edu/inthenews/ask-tom-why/): Doesken: a smooth, hard surface over time or after strong winds helps reflect sound, and sounds may seem clearer and travel farther.
- [Michigan State University Extension — Snow science: Silent snow](https://www.canr.msu.edu/news/snow_science_silent_snow): open space in the six-sided crystal structure as a sound buffer; melting shrinking the spaces; ice reflecting sound; falling snow barely making a sound; storms; people staying indoors.
- Register-approved v2 (Draft Hash `14dc7f2b792791e50d5036b49f61ab1474185253a6bc37a0dbc15b6781f7fdba`; Claude PASS 28 December and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #148).

### Phase 2 additions (issue #153, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-28, candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `zipper-slider` (Engineering → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 12 Arts & Culture, 14 Engineering & Technology, 13 Science & Nature and 13 History & Society.

### 52. The leap years we skip

- ID: `leap-century`; category: History & Society.
- Subject: Calendars. The tropical year lasts about 365.2422 days; the Julian calendar (46 BC) averaged 365.25, about 11 minutes too long, a gap of a little more than three quarters of a day a century (USNO). Gregory XIII’s 1582 reform kept leap years every four years except century years not divisible by 400. Deep Dive: 1700, 1800 and 1900 skipped, 1600 and 2000 kept, 2100 skipped and 2400 kept; 10 days dropped; Britain’s 1752 switch and its 11 “lost” days (Royal Museums Greenwich); the 365.2425-day Gregorian average and about one day of error in 3,333 years (NASA) or 3,300 years (USNO).
- Visual: Plate (diagram), in The idea: Six circles for the century years 1600 to 2100, a century apart on a line; 1600 and 2000 filled (divisible by 400, leap years), 1700, 1800, 1900 and 2100 open (leap day skipped), with a key. Caption: Under the 1582 Gregorian rule, a century year is a leap year only if it divides evenly by 400.
- [NASA Glenn Research Center — Calendar Calculations](https://www.grc.nasa.gov/www/K-12/Numbers/Math/Mathematical_Thinking/calendar_calculations.htm): the tropical year of about 365.2422 days; the Julian calendar of 46 BC; the Gregorian rule and its 365.2425-day average; about one day of error every 3,333 years.
- [Royal Museums Greenwich — Which years are leap years and can you have leap seconds?](https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds): the century-year rule and examples; Britain and its colonies switching in 1752, with 11 days “lost” that September.
- [US Naval Observatory — Leap Years](https://aa.usno.navy.mil/faq/leap_years): the Julian year about 11 minutes too long; a little more than three quarters of a day per century; Gregory XIII’s 1582 reform and the 10 dropped days; about 3,300 years to drift a full day.
- Register-approved v4 (Draft Hash `dc22ecd4693723c254be6265245ca9d1eed8de0542c30e6bd39f1d71f611daa8`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #153).

### Phase 2 additions (issue #152, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-28, candidate 2); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `leap-century` (History → Arts → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 13 Arts & Culture, 14 Engineering & Technology, 13 Science & Nature and 13 History & Society.

### 53. The lead pencil with no lead

- ID: `pencil-lead`; category: Arts & Culture.
- Subject: Materials and word history. In the 1500s (1564, per the British Library) a deposit of unusually pure graphite turned up in Borrowdale; people took it for lead ore and called it plumbago, “lead-like”, so early pencils became lead pencils; farmers marked sheep with it. Deep Dive: government control of Borrowdale graphite; Nicolas-Jacques Conté’s graphite-and-clay core fired in a kiln (1795); the graphite–clay balance setting hardness; pencils still close to Conté’s recipe (The Met); earlier lead writing tools; graphite’s loose stacked carbon sheets sliding over one another.
- Visual: Plate (diagram), in The idea: A pencil in side view, not to scale, its core labelled graphite mixed with clay with a note that there is no lead inside; below, a magnified circle of graphite as stacked sheets, one shifted aside, labelled loose carbon sheets that slide over one another. Caption: Simplified, not to scale. A pencil's core is graphite and clay; graphite's loose carbon sheets slide over one another, leaving a mark.
- [British Library (Alan E. Cole) — The history of the pencil](https://www.bl.uk/stories/blogs/posts/the-history-of-the-pencil): Borrowdale and 1564; Conté’s 1795 pencil; earlier lead writing tools and the erroneous name.
- [KCAI Underground Art Store — The History of the Pencil: Innovation in Graphite and Wood](https://artsupplies.kcai.edu/blogs/messages-from-the-kcai-underground/the-history-of-the-pencil-innovation-in-graphite-a/): plumbago meaning lead-like; farmers marking sheep; soft, brittle graphite needing a holder and leaving a darker mark; restricted, government-controlled access; Conté mixing graphite and clay in a kiln; hardness from the mix; carbon sheets sliding over one another.
- [The Metropolitan Museum of Art — Graphite (Materials and Techniques)](https://www.metmuseum.org/en/perspectives/materials-and-techniques-drawing-graphite): pencils remarkably similar to Conté’s recipe; disk-like particles sliding past each other.
- Register-approved v2 (Draft Hash `39b7d59eafab23587c97c069de6a91d2f338db2383d191ff1194dad092065454`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #152).

### Phase 2 additions (issue #146, December 2026)

Topic from the owner’s picks (Topic Candidates 2026-12-28 (owner picks), candidate 3); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `pencil-lead` (Arts → Engineering → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 13 Arts & Culture, 15 Engineering & Technology, 13 Science & Nature and 13 History & Society.

### 54. The traffic jam with nothing in the way

- ID: `phantom-jams`; category: Engineering & Technology.
- Subject: Traffic flow. In dense traffic a small disturbance, such as hard braking, can grow into a self-sustaining jam. Sugiyama et al.’s 2008 test placed 22 cars with almost uniform spacing on a 230-metre ring at Nakanihon Automotive College at about 30 km/h; a jam formed and moved the opposite way. Deep Dive: gaps growing until cars stopped; about 40 km/h outside the jam and about 20 km/h backward for the jam; a bottleneck only a trigger; MIT mathematicians’ 2009 Physical Review E jamitons, their resemblance to detonation waves, slower than the vehicles; the team’s sudden-braking and smoother models.
- Visual: Plate (diagram or technical illustration), in The idea: Schematic top view of the 2008 ring track, not to scale: 22 dots for cars on a ring 230 metres around, a few bunched in the accent colour as the jam; an outer arrow for the cars’ direction and an inner arrow the other way for the jam, at about 20 km/h, with cars outside it at about 40 km/h. Caption: The 2008 track test, simplified and not to scale. The cars drive one way round the ring, while the jam itself moves the other way, at about 20 km/h.
- [MIT News — phantom traffic jams and jamitons (June 9, 2009)](https://news.mit.edu/2009/traffic-0609): small disturbances such as hard braking; a full, self-sustaining jam; the 2009 Physical Review E study and the jamitons; the resemblance to detonation waves.
- [MIT Department of Mathematics — Traffic Modeling: Phantom Traffic Jams and Traveling Jamitons](https://math.mit.edu/traffic/): jamitons always slower than the individual vehicles; the sudden-braking and smoother models.
- [Sugiyama et al., New Journal of Physics (2008) — Traffic jams without bottlenecks (Osaka University repository)](https://ir.library.osaka-u.ac.jp/repo/ouka/all/93262/NewJPhys_10_033001.pdf): the 230-metre circuit at Nakanihon Automotive College; 22 cars with almost uniform spacing at about 30 km/h; the jam moving backward at about 20 km/h with free cars at about 40 km/h; the bottleneck only a trigger. Owner-saved copy for reviewers in Drive `04_Fact_Check_Sources`.
- Register-approved v4 (Draft Hash `07b9eeeda99555d0061a8039af053933aef5a16c6e8c43836ddced1171319da8`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #146).

### Phase 2 additions (issue #154, December 2026)

Topic from the Gemini research inbox (Topic Candidates 2026-12-28, candidate 4); drafted by the build agent (Claude) and approved by both reviewers in the Editorial Review Register before coding. The ID is appended to `DAILY_CARD_IDS` after `phantom-jams` (Engineering → History → wrap to `venus-clocks`, Science), so no two consecutive cards share a category. Category counts are now 13 Arts & Culture, 15 Engineering & Technology, 13 Science & Nature and 14 History & Society.

### 55. Why Greenland looks so big

- ID: `mercator-greenland`; category: History & Society.
- Subject: Cartography. Gerardus Mercator’s 1569 map makes every rhumb line straight, so a straight line shows one constant compass bearing; no flat map is as true as a globe, and Mercator’s keeps angles but distorts area, grossly near the poles (USGS). Deep Dive: equal east–west and north–south stretching, so areas grow by the factor squared (about 2 at 45°, 4 at 60°, 8.6 at 70°, 33 at 80°; WorldAtlas); Greenland from about 59.8° to 83.6° N, factor 3.9 to 81.5; Africa on the equator at 1; poles at infinity; a sailors’ tool, not a teaching aid (Nature Index).
- Visual: Plate (diagram), in The idea: A simplified Mercator grid with evenly spaced meridians and the equator and 45, 60, 70 and 80 degrees north at true Mercator spacing; circles that would be equal on a globe grow toward the top; area multipliers 1, 2, about 4, 8.6 and 33. Caption: On a Mercator map the same small circle grows toward the poles; area is inflated by the multiplier shown at each latitude.
- [US Geological Survey — How are different map projections used?](https://usgs.gov/faqs/how-are-different-map-projections-used): no flat map as true as a globe; Mercator’s straight rhumb lines and true angles; distances and areas grossly distorted near the poles.
- [Nature Index (Bec Crew) — This animated map shows the true size of each country](https://www.nature.com/nature-index/news-blog/data-visualisation-animated-map-mercater-projection-true-size-countries): Mercator’s 1569 map; a tool for sailors, not a teaching aid.
- [WorldAtlas (Ryan Barrett) — Why Greenland Looks So Big On Maps](https://www.worldatlas.com/geography/why-greenland-looks-so-big-on-maps.html): equal stretching in both directions and areas growing by the factor squared; the multipliers at 45, 60, 70 and 80 degrees; Greenland’s latitudes and factors; Africa on the equator; poles at infinity.
- Register-approved v3 (Draft Hash `5543fc207f24c73e6d0a4d6cb6ad78340c13113fcfe544bea5664e100823e90b`; Claude PASS and ChatGPT PASS 29 December 2026), coded in issue #156 (card issue #154).

## Visual scope

Two retained local HTML/CSS explanatory visuals, both inside the optional Deep Dive: Venus duration bars (117, 225, 243 Earth days on one zero-based scale) and woodcut reversal (reversed block R, normal paper R). Both retain relationship-based text alternatives and captions. Since issue #27, `gps-relativity` adds a third: a register-approved orbit plate in The idea, with a numbers strip and a cover drawing. Since issue #79, `bicycle-gears` adds a fourth: a register-approved chain-drive plate in Look closer. Since issue #83, `heat-pump` adds a fifth: a register-approved refrigerant-loop plate in Look closer (not to scale). Since issue #84, `suspension-bridge` adds a sixth: a register-approved load-path plate in Look closer (not to scale). Since issue #137, `rainbow-angle` adds a seventh: a register-approved plate of the primary and secondary bows around the anti-solar point in The idea (angles approximate). Since issue #141, `gecko-feet` adds an eighth: a register-approved toe-to-tip plate in Look closer (a toe lined with setae, one seta splitting into tips, and spatula tips on a surface; not to scale). Since issue #141, `train-wheel-cones` adds a ninth: a register-approved conical-wheelset plate in Look closer (an end-on wheelset shifted toward the outer rail on a curve; taper exaggerated, not to scale). Since issue #141, `star-compass` adds a tenth: a register-approved star-compass plate in The idea (the 32-house horizon ring, with a star rising and setting in same-named houses). Since issue #141, `thunder-rumble` adds an eleventh: a register-approved sound-paths plate in Look closer (three points on a bolt whose sound reaches a listener 1st, 2nd and 3rd; not to scale). Since issue #141, `pressure-cooker` adds a twelfth: a register-approved open-pot and sealed-cooker plate in Look closer (14.7 psi and 100°C against almost 30 psi and 121°C; not to scale). Since issue #141, `wet-sand-footprint` adds a thirteenth: a register-approved two-panel wet-sand plate in The idea (packed grains before a step; looser grains and a lower water line under it; not to scale). Since issue #141, `ocean-blue` adds a fourteenth: a register-approved light-depth plate in The idea (red/orange, yellow/green and blue/violet arrows above the 200 m line; depths not to scale). Since issue #141, `meter-survey` adds a fifteenth: a register-approved meridian-survey plate in Look closer (the pole-to-equator quarter circle, with the Dunkirk–Barcelona stretch enlarged and split at Rodez; not to scale). Since issue #141, `flat-clouds` adds a sixteenth: a register-approved cloud-base plate in Look closer (rising air reaching a dashed condensation level under two flat-based cumulus clouds; not to scale). Since issue #149, `atkins-cyanotypes` adds a seventeenth: a register-approved cyanotype-process plate in The idea (a specimen on iron-salt paper in sunlight, then the washed print with the exposed paper Prussian blue and the specimen’s shape white; not to scale). Since issue #149, `mezzotint` adds an eighteenth: a register-approved plate cross-section in The idea (a plate rocked all over printing solid black, then scraped and burnished passages printing dark, half-tone and light; burr enlarged, not to scale). Since issue #143, `sink-trap` adds a nineteenth: a register-approved sink-trap cutaway in The idea (water held in the U blocks sewer gas from the wall pipe, with the vent up to the roof and the drain down to the sewer; not to scale). Since issue #156, `true-fresco` adds a twentieth: a register-approved fresco-layers plate in The idea (paint on the wet intonaco over the wall, bonded to it; not to scale). Since issue #156, `khipu-cords` adds a twenty-first: a register-approved quipu plate in The idea (a pendant cord whose 100s, 10s and 1s rows of knots read 135; not to scale). Since issue #156, `clockwise-shadow` adds a twenty-second: a register-approved two-sundial plate in The idea (the shadow turning clockwise with the sun to the south and anti-clockwise with the sun to the north; not to scale). Since issue #156, `ampersand-name` adds a twenty-third: a register-approved name-and-timeline plate in The idea (the alphabet ending in &, “and per se and” running into ampersand, and a 79 AD–1800s timeline; not to scale). Since issue #156, `zipper-slider` adds a twenty-fourth: a register-approved zipper-slider plate in The idea (two rows of teeth pressed together by the slider’s slanted edges and meshing below it; enlarged, not to scale). Since issue #156, `snow-hush` adds a twenty-fifth: a register-approved two-panel snow plate in The idea (fresh porous snow absorbing sound and a smooth, hard surface reflecting it; not to scale). Since issue #156, `leap-century` adds a twenty-sixth: a register-approved century-years plate in The idea (1600 to 2100 on a line, with 1600 and 2000 filled as leap years and 1700, 1800, 1900 and 2100 open). Since issue #156, `pencil-lead` adds a twenty-seventh: a register-approved pencil-core plate in The idea (a graphite-and-clay core with no lead, and a magnified circle of loose carbon sheets sliding over one another; not to scale). Since issue #156, `phantom-jams` adds a twenty-eighth: a register-approved ring-track plate in The idea (22 cars driving one way round the 2008 test track while the jam moves the other way at about 20 km/h; not to scale). Since issue #156, `mercator-greenland` adds a twenty-ninth: a register-approved Mercator-grid plate in The idea (same-size circles growing toward the pole, with area multipliers 1, 2, about 4, 8.6 and 33). No new visual assets, stock images, AI images, decorative diagrams, or external image requests. The other 26 cards intentionally omit visuals for the reasons above.

## Source-read limitations and independent checks

Manual verification of all links and claim support remains part of independent QA. Automated direct reads returned anti-bot challenges for UNESCO’s two inscription pages and 403 responses for Smarthistory and the Postal Museum’s production Penny Black page. Their publisher-indexed text was available; UNESCO also provides the linked puppetry information sheet, and the postal card has a Smithsonian source. The Postal Museum’s indexed staging copy was consulted but is not linked in the app. British Museum source pages also require independent browser checking; earlier v3 readbacks had tool errors.

The DOE Heat Pump Systems page was indexed but its direct read returned 404; verify it manually before release. A second, directly readable DOE-hosted Massachusetts DOER handout is included for the transfer mechanism and heating/cooling operation. No blanket claim that every citation was live-link-tested is made. Publisher pages can change independently of this static prototype. No source content or remote services are requested until the reader follows a citation.
