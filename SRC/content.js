/* Local v6 library: approved v4 text plus optional recall. */
'use strict';
const CATEGORIES = [
  "Science & Nature",
  "Engineering & Technology",
  "Arts & Culture",
  "History & Society"
];

const DAILY_CURIOSITIES = [
  {
    "id": "venus-clocks",
    "category": "Science & Nature",
    "title": "A year before a full turn",
    "question": "How can a planet’s {day last longer than its year?}",
    "tease": "Venus finishes a trip around the Sun before it completes a single turn. The answer depends on what you mean by a day.",
    "hook": "Venus goes around the Sun before it finishes one rotation. How can a planet have a day longer than its year?",
    "core": [
      "A planet has two separate motions: it spins on its axis and travels around the Sun. Venus takes about 243 Earth days to turn once, but only about 225 Earth days to complete its orbit. Its rotation is unusually slow, and it spins in the opposite direction to most planets.",
      "There is a catch in the word “day.” Here it means one rotation measured against distant stars. It does not mean the time from one sunrise to the next. On Venus, that second kind of day takes about 117 Earth days. Both measurements are useful; they answer different questions."
    ],
    "deep": [
      "Picture yourself on a turning platform that also moves around a lamp. You can make one full turn and face the same wall again. But the lamp may now be in a different direction. Facing the wall again and facing the lamp again are two different ways to count a day.",
      "Venus has the same two motions: it turns and it travels around the Sun. It turns slowly, in the opposite direction to its trip around the Sun. One full turn takes about 243 Earth days. From one sunrise to the next takes about 117. A full trip around the Sun takes about 225.",
      "So the phrase “a day longer than a year” needs a little care. It is true if a day means one full turn. It is not true if a day means the time between sunrises. The numbers describe the same planet, using different clocks."
    ],
    "sources": [
      {
        "label": "NASA Science — Venus facts (rotation, orbit, backward spin)",
        "url": "https://science.nasa.gov/venus/venus-facts/"
      },
      {
        "label": "NASA NSSDCA — Venus fact sheet (sidereal rotation, length of solar day, orbit)",
        "url": "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html"
      }
    ],
    "visual": {
      "type": "bars",
      "max": 243,
      "alt": "Three bars use the same scale in Earth days: sunrise to sunrise on Venus, 117; one orbit, 225; one full turn, 243. Rotation takes slightly longer than an orbit and about twice as long as a solar day.",
      "caption": "Approximate Earth days, on one shared scale. Bars compare durations, not distances.",
      "items": [
        {
          "label": "Sunrise to sunrise",
          "detail": "117 Earth days",
          "value": 117
        },
        {
          "label": "One orbit (a year)",
          "detail": "225 Earth days",
          "value": 225
        },
        {
          "label": "One full turn",
          "detail": "243 Earth days",
          "value": 243
        }
      ]
    },
    "recall": {
      "prompt": "Why does “a day longer than a year” need a definition of day?",
      "reveal": "Venus takes longer to complete one rotation than one orbit. Sunrise to sunrise measures a different interval, which is shorter than its year."
    }
  },
  {
    "id": "tree-ring-calendar",
    "category": "Science & Nature",
    "title": "A history written in wood",
    "question": "How can a wooden beam {hold a calendar?}",
    "tease": "The calendar inside can be older than the building around it, and the clue is not simply how many rings it has.",
    "hook": "A wooden beam can hold a calendar older than the building around it. The clue is not just how many rings it has.",
    "core": [
      "Tree rings can do more than suggest a tree’s age. Their changing widths form patterns that researchers compare across different trees. Trees growing under similar conditions may record similar sequences of wider and narrower rings. Matching those sequences can help assign calendar years to wood.",
      "This method is called dendrochronology. A sample from a living tree can overlap with older timber, which can overlap with still older wood. Together, the samples extend the record beyond any one tree’s lifetime. The useful clue is the shared pattern, rather than an isolated ring count or the apparent age of a piece of wood."
    ],
    "deep": [
      "Imagine two torn pieces of patterned ribbon. Part of the design appears on both pieces. Match that shared section and you can see how the pieces fit, even without the whole ribbon. Researchers use a similar idea when they compare tree rings.",
      "A living tree provides rings with known dates. An older wooden beam may share part of that pattern. Matching the shared rings can place the beam’s older rings on a calendar too. More overlapping samples can extend the record further into the past. The National Park Service describes how wood in old buildings can help build this record.",
      "But dating wood is only part of understanding a place. Researchers also examine buildings and objects such as pottery. The rings help answer when the wood grew. Other evidence helps explain how people used it. A ring count gives a length of time; a matching pattern helps locate that time in history."
    ],
    "sources": [
      {
        "label": "National Park Service — Tree rings and the tales they tell",
        "url": "https://www.nps.gov/articles/000/tree-rings.htm"
      },
      {
        "label": "National Park Service, Mesa Verde — Artifact gallery: Tree rings",
        "url": "https://home.nps.gov/meve/learn/education/tree-rings.htm"
      }
    ],
    "recall": {
      "prompt": "What makes a tree-ring pattern more useful for dating wood than a ring count alone?",
      "reveal": "A count gives a span of time. Matching overlapping patterns with dated samples helps place that span on a calendar."
    }
  },
  {
    "id": "coral-partners",
    "category": "Science & Nature",
    "title": "The partnership inside a coral",
    "question": "What does a coral {lose first} when it turns white?",
    "tease": "The skeleton is still there. What disappears is a tiny partner that was living inside the coral’s tissues.",
    "hook": "A coral can lose much of its color without losing its skeleton. What disappears first is a tiny partner living inside its tissues.",
    "core": [
      "Many shallow-water reef corals share their bodies with microscopic algae. The coral provides shelter and materials the algae use. With sunlight, the algae make food through photosynthesis and share some of it with their host. Much of the coral’s color comes from these algae; without them, its tissue is mostly clear.",
      "Under stress, including unusually warm water, corals can lose these algae. Their pale tissues reveal the white skeleton beneath: coral bleaching. A bleached coral is not necessarily dead, but it has lost an important food source. If conditions improve, the partnership can recover; prolonged stress makes survival harder."
    ],
    "deep": [
      "The animal and its algae remain different organisms even though they live so closely together. Coral polyps can catch food with their tentacles, while their resident algae use light. These are different ways of obtaining energy, and the relationship connects them within a small patch of living tissue.",
      "Bleaching therefore describes more than a change in appearance. The visible loss of color can signal a breakdown in that relationship. NOAA distinguishes bleaching from death: if stress eases in time, a bleached coral may take on new algae and recover; if stress lasts too long, it dies, leaving only its skeleton.",
      "Color alone is an incomplete account of a reef’s condition. The useful question is what is happening to the living partnership underneath it. This also explains why treating every white coral as already dead misses a crucial interval: the animal may still be alive, but under serious strain."
    ],
    "sources": [
      {
        "label": "NOAA — Are corals animals or plants?",
        "url": "https://oceanservice.noaa.gov/facts/coral.html"
      },
      {
        "label": "NOAA Flower Garden Banks National Marine Sanctuary — Coral bleaching",
        "url": "https://flowergarden.noaa.gov/education/bleaching.html"
      }
    ],
    "recall": {
      "prompt": "Why is a bleached coral not necessarily a dead coral?",
      "reveal": "Bleaching means the coral has lost its resident algae and an important food source. The animal may still be alive and can recover the partnership if conditions improve."
    }
  },
  {
    "id": "basalt-columns",
    "category": "Science & Nature",
    "title": "Stone columns without a stonecutter",
    "question": "Why do some lava cliffs look {carefully fitted together?}",
    "tease": "No stonecutter shaped them. Their tidy outlines began as cracks in rock that was cooling down.",
    "hook": "The sides of some lava cliffs look carefully fitted, like a bundle of stone pencils. Their regular outlines began as cracks in cooling rock.",
    "core": [
      "As a thick body of lava cools and solidifies, it contracts. The shrinking rock develops cracks that can join into a network of polygons. As cooling continues inward, the cracks extend too, dividing the rock into long columns. Geologists call this columnar jointing.",
      "Basalt often displays the pattern, including at Devils Postpile in California. Many columns have six sides, but five-sided and other shapes occur as well. They are not giant individual crystals. Their outlines record how a larger mass of rock fractured as it lost heat, without anyone cutting or stacking the pieces."
    ],
    "deep": [
      "Start with the surface where heat is escaping. Cracks begin there and advance into the rock as it cools. Columns tend to develop perpendicular to the cooling surface. A horizontal surface can therefore produce upright columns; a different cooling boundary can produce a different arrangement.",
      "The polygon at the end of a column is one view of a three-dimensional fracture pattern. Looking only at that end can make the rock resemble separate paving stones. Following the same edges down a cliff reveals how far the fractures continue through the former lava body.",
      "The National Park Service describes hexagons as common, not compulsory. That distinction matters when looking at a photograph or an exposed cliff: an irregular column is part of the natural pattern, rather than a failed version of a perfect design. The repeated forms come from cooling and contraction, with variation still visible in the result."
    ],
    "sources": [
      {
        "label": "National Park Service — Columnar jointing",
        "url": "https://www.nps.gov/subjects/volcanoes/columnar-jointing.htm"
      },
      {
        "label": "National Park Service — Devils Postpile",
        "url": "https://www.nps.gov/places/devilspostpile.htm"
      }
    ],
    "recall": {
      "prompt": "How can cooling lava produce columns without anyone cutting the rock?",
      "reveal": "Cooling rock contracts and cracks. As the cracks extend inward, their connected pattern divides the rock into columns, often but not always six-sided."
    }
  },
  {
    "id": "autumn-pigments",
    "category": "Science & Nature",
    "title": "Two ways a leaf changes color",
    "question": "Were autumn colors {hidden all summer}, or made fresh?",
    "tease": "Yellow and red do not always arrive by the same route. Some colors were already in the leaf; others are made during the change.",
    "hook": "Autumn yellow and autumn red do not always arrive by the same route. Some leaf colors were already there; others are made during the change.",
    "core": [
      "Green chlorophyll helps leaves capture light for photosynthesis. In many deciduous trees, autumn brings changes that slow its replacement and allow it to break down. Yellow and orange pigments called carotenoids, present alongside the green, become easier to see.",
      "Red has a different story. Many leaves make red or purple pigments called anthocyanins during autumn. So the familiar idea that fall simply uncovers hidden colors is only part of the explanation. The final display depends on the tree species and conditions such as light and temperature, as well as which pigments remain in each leaf."
    ],
    "deep": [
      "A yellow leaf and a red leaf can look like two versions of the same seasonal event. At the level of pigments, however, one may mainly reveal existing color while the other also contains newly produced color. Loss and production can happen during the same transition.",
      "That helps explain why a single account of autumn color often feels incomplete. Saying that green fades explains the appearance of carotenoids, but it does not explain the formation of anthocyanins. Conversely, saying that a leaf makes its autumn colors overlooks the pigments it already contained.",
      "Weather affects the display, but it does not give every tree the same palette. Species differ in the pigments they contain and produce. A useful way to look at an autumn canopy is therefore as many overlapping changes, rather than one switch that turns all green leaves into a single set of replacement colors."
    ],
    "sources": [
      {
        "label": "NOAA NESDIS — Why do leaves change color?",
        "url": "https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/why-do-leaves-change-color"
      },
      {
        "label": "Smithsonian Science Education Center — Autumn splendor",
        "url": "https://ssec.si.edu/stemvisions-blog/autumn-splendor-why-do-leaves-change-color-fall"
      },
      {
        "label": "Clemson Cooperative Extension (HGIC) — Color changes in autumn leaves",
        "url": "https://hgic.clemson.edu/factsheet/color-changes-in-autumn-leaves/"
      }
    ],
    "recall": {
      "prompt": "How do autumn yellows, oranges, reds, and purples differ in the way they appear?",
      "reveal": "Fading chlorophyll reveals yellow and orange pigments already present. Many leaves also make new red or purple pigments during autumn."
    }
  },
  {
    "id": "suspension-bridge",
    "category": "Engineering & Technology",
    "title": "How can a road hang from cables?",
    "question": "How can a road full of traffic {hang from cables}?",
    "tease": "The Golden Gate Bridge’s road hangs from cables. The trick is that each part of the bridge does a different job.",
    "hook": "The Golden Gate Bridge carries traffic on a road that hangs from cables. Where does all that weight go, and which parts pull or push?",
    "core": [
      "A suspension bridge gives weight a route to the ground. Vertical suspender ropes hold up the road deck and connect it to the large curved cables above. Those main cables pass over towers and are held at their ends by massive anchorages.",
      "The main cables are pulled tight: engineers call that tension. The towers are squeezed downward, which is called compression. Cables that pull and towers that push do different jobs. The bridge works because those jobs connect, not because every part resists force in the same way."
    ],
    "deep": [
      "Follow the weight of a car parked on the bridge. It presses on the road deck. The deck hands that load to the vertical ropes, which pull the weight up to the curving main cables. The cables place it on the tops of the two towers, and the towers carry it down to the ground.",
      "The cables’ pulling force has to be held somewhere too. At the Golden Gate, massive concrete anchorages at both ends of the bridge resist that tension, and they are embedded in bedrock. The forces carried down through the towers are resisted by concrete foundations that also extend into bedrock.",
      "This is a simplified account of the Golden Gate’s support system, not a recipe for designing a bridge. The deck’s own trusses are not strong enough to span all the way across the Golden Gate. Tracing the connected pushes and pulls explains why the sweeping cables are working parts, rather than decoration."
    ],
    "sources": [
      {
        "label": "Golden Gate Bridge District — How the bridge spans the Golden Gate",
        "url": "https://www.goldengate.org/exhibits/how-the-bridge-spans-the-golden-gate/"
      },
      {
        "label": "PBS Building Big — Suspension Bridge: Forces",
        "url": "https://www.pbs.org/wgbh/buildingbig/bridge/susp_forces.html"
      }
    ],
    "recall": {
      "prompt": "How do the cables and towers share the job of supporting a suspension bridge?",
      "reveal": "Cables carry tension, while towers carry compression. Together with anchorages and foundations, they give the load a connected route to the ground."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 290",
      "alt": "Simplified, not-to-scale side view of a suspension bridge, with the road deck shown only between the towers. The deck hangs from vertical suspender ropes attached to the curving main cable above. The cable passes over the tops of both towers and runs down to a concrete anchorage on the ground at each end. One label marks the main cable as carrying tension, the pull; another, with lines to both tower tops, marks the towers as carrying compression, the push down to the ground.",
      "caption": "Simplified, not to scale; deck shown for the main span only. The deck hangs from ropes and the ropes from the main cables; the cables bear down on the towers and pull on the anchorages.",
      "shapes": [
        {
          "el": "line",
          "x1": 0,
          "y1": 250,
          "x2": 400,
          "y2": 250,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 5,
          "y": 228,
          "width": 30,
          "height": 22,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 365,
          "y": 228,
          "width": 30,
          "height": 22,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 85,
          "y": 60,
          "width": 10,
          "height": 190,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 305,
          "y": 60,
          "width": 10,
          "height": 190,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 95,
          "y": 196,
          "width": 210,
          "height": 6,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M20 230 Q50 140 90 62 Q200 298 310 62 Q350 140 380 230",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 120,
          "y1": 117.6,
          "x2": 120,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 140,
          "y1": 144.9,
          "x2": 140,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 160,
          "y1": 164.4,
          "x2": 160,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 180,
          "y1": 176.1,
          "x2": 180,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 200,
          "y1": 180,
          "x2": 200,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 220,
          "y1": 176.1,
          "x2": 220,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 240,
          "y1": 164.4,
          "x2": 240,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 260,
          "y1": 144.9,
          "x2": 260,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 280,
          "y1": 117.6,
          "x2": 280,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 44,
          "y1": 38,
          "x2": 60,
          "y2": 124,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 300,
          "y1": 36,
          "x2": 309,
          "y2": 57,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 262,
          "y1": 36,
          "x2": 96,
          "y2": 57,
          "tone": "muted",
          "dash": true
        }
      ],
      "labels": [
        {
          "x": 10,
          "y": 30,
          "text": "Main cable: tension"
        },
        {
          "x": 200,
          "y": 222,
          "text": "Road deck",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 200,
          "y": 110,
          "text": "Suspender ropes",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 5,
          "y": 276,
          "text": "Anchorage"
        },
        {
          "x": 395,
          "y": 276,
          "text": "Anchorage",
          "anchor": "end"
        },
        {
          "x": 395,
          "y": 30,
          "text": "Towers: compression",
          "anchor": "end"
        }
      ]
    }
  },
  {
    "id": "stainless-surface",
    "category": "Engineering & Technology",
    "title": "Steel protected by its own surface",
    "question": "How can scratched steel {protect itself again?}",
    "tease": "Its protection is far thinner than a coat of paint, and nobody applies it. The metal can form it again when fresh surface meets oxygen.",
    "hook": "The protection on stainless steel is far thinner than a coat of paint. The metal can form it again when fresh surface meets oxygen.",
    "core": [
      "Stainless steel contains chromium, which helps form a thin, protective oxide film on its surface. This film limits further corrosion. It is part of the material’s response to its surroundings, rather than a separately applied layer of paint.",
      "If the surface is scratched, the protective film can form again where oxygen is available. That does not make stainless steel immune to damage. Different grades suit different environments, and conditions such as exposure to chlorides can defeat the protection. “Stainless” describes useful resistance, not a promise that the metal can never corrode under any circumstances."
    ],
    "deep": [
      "The important boundary is where metal meets its environment. A bulk piece of steel may be strong, but corrosion begins through reactions at its exposed surface. Changing what happens at that boundary can therefore make a large difference to the life of the whole object.",
      "The industry organization worldstainless calls the protective film a passive layer. Here, passive means that the surface resists further reaction. The ability to form this film again explains why a small scratch need not have the same consequence as breaking through a protective paint coating.",
      "There is still a condition attached: the surrounding environment must allow the protective layer to do its job. Material choice and exposure both matter. The interesting feature is this combination of vulnerability and renewal. A surface can protect the metal underneath while remaining dependent on the chemistry around it, rather than acting as an unbreakable shell."
    ],
    "sources": [
      {
        "label": "worldstainless — Corrosion resistance of stainless steels (training module PDF)",
        "url": "https://worldstainless.org/wp-content/uploads/2025/02/Module_05_Corrosion_Resistance_of_Stainless_Steels_en.pdf"
      },
      {
        "label": "Live Science — Why doesn’t stainless steel rust?",
        "url": "https://livescience.com/chemistry/why-doesn-t-stainless-steel-rust"
      }
    ],
    "recall": {
      "prompt": "What protects stainless steel, and why is that protection not an absolute guarantee?",
      "reveal": "A thin chromium-rich oxide film limits corrosion and can form again with oxygen. Some environments can still defeat that protective layer."
    }
  },
  {
    "id": "heat-pump",
    "category": "Engineering & Technology",
    "title": "Moving heat instead of making it",
    "question": "How can {cold outdoor air} warm a room?",
    "tease": "A heat pump’s job is moving heat, not making it. And “cold” does not mean there is no heat left to move.",
    "hook": "A machine can warm a room by taking heat from colder outdoor air. “Cold” does not mean there is no heat left to move.",
    "core": [
      "An electric heat pump uses electricity to transfer heat from one place to another. In heating mode, an air-source system takes heat from outside and releases it indoors. A circulating refrigerant absorbs and releases heat as the equipment changes its pressure and temperature.",
      "This takes work: heat does not simply flow from colder outdoors into a warmer room on its own. The electrical input runs the process. Because the machine moves heat as well as using electricity, the heat delivered indoors can exceed the electrical energy supplied. The amount depends greatly on operating conditions, especially the outdoor and indoor temperatures."
    ],
    "deep": [
      "Think about the two ends of the job rather than just the warm air leaving the indoor unit. One side absorbs heat; the other releases it. The compressor and the rest of the refrigerant circuit make that transfer possible even when the desired direction opposes the natural flow from hot to cold.",
      "Natural Resources Canada describes a heat pump as fully reversible, able to both heat and cool a home. In a reversible system, changing the direction of operation lets the indoor space give up heat instead. The room has switched roles, from the place receiving heat to the place losing it.",
      "There is no extra energy appearing from nowhere. The heat source outside the room is part of the accounting. Looking only at the electricity entering the machine leaves out the energy it collects elsewhere. That wider boundary is what makes the apparently puzzling comparison understandable."
    ],
    "sources": [
      {
        "label": "Natural Resources Canada — Heating and cooling with a heat pump",
        "url": "https://natural-resources.canada.ca/energy-efficiency/energy-star/heating-cooling-heat-pump"
      },
      {
        "label": "ENERGY STAR — How does a heat pump work?",
        "url": "https://www.energystar.gov/node/11903"
      }
    ],
    "recall": {
      "prompt": "How can a heat pump deliver more heat than the electrical energy it uses?",
      "reveal": "It transfers heat from elsewhere as well as using electricity to run the process. Counting the outside heat source explains the energy delivered indoors."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 320",
      "alt": "Simplified, not-to-scale schematic of an air-source heat pump in heating mode. A closed refrigerant loop joins an outdoor coil on the left, where heat from the cold outside air flows in, to an indoor coil on the right, where heat flows out into the room. Along the top of the loop the refrigerant leaves the outdoor coil and passes through the compressor, which uses electricity to raise the refrigerant's temperature, on its way to the indoor coil. Along the bottom it returns through the expansion device to the outdoor coil.",
      "caption": "Heating mode, simplified and not to scale. The refrigerant picks up heat from the outside air and gives it up indoors; the compressor uses electricity to raise its temperature.",
      "shapes": [
        {
          "el": "rect",
          "x": 60,
          "y": 120,
          "width": 50,
          "height": 80,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 290,
          "y": 120,
          "width": 50,
          "height": 80,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "85,120 85,70 180,70",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "220,70 315,70 315,120",
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 200,
          "cy": 70,
          "r": 20,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "315,200 315,250 210,250",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "190,250 85,250 85,200",
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 190,
          "y": 241,
          "width": 20,
          "height": 18,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "132,63 140,70 132,77",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "262,63 270,70 262,77",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "268,243 260,250 268,257",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "138,243 130,250 138,257",
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 145,
          "x2": 52,
          "y2": 145,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "44,138 52,145 44,152",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 175,
          "x2": 52,
          "y2": 175,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "44,168 52,175 44,182",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 348,
          "y1": 145,
          "x2": 390,
          "y2": 145,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "382,138 390,145 382,152",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 348,
          "y1": 175,
          "x2": 390,
          "y2": 175,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "382,168 390,175 382,182",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 10,
          "y": 24,
          "text": "Outside air"
        },
        {
          "x": 10,
          "y": 46,
          "text": "cold, but still holds heat",
          "note": true
        },
        {
          "x": 390,
          "y": 24,
          "text": "Room",
          "anchor": "end"
        },
        {
          "x": 390,
          "y": 46,
          "text": "receives the heat",
          "anchor": "end",
          "note": true
        },
        {
          "x": 200,
          "y": 112,
          "text": "Compressor",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 134,
          "text": "uses electricity",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 200,
          "y": 172,
          "text": "refrigerant loop",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 200,
          "y": 228,
          "text": "Expansion device",
          "anchor": "middle"
        },
        {
          "x": 85,
          "y": 282,
          "text": "Outdoor coil",
          "anchor": "middle"
        },
        {
          "x": 85,
          "y": 304,
          "text": "absorbs heat",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 315,
          "y": 282,
          "text": "Indoor coil",
          "anchor": "middle"
        },
        {
          "x": 315,
          "y": 304,
          "text": "releases heat",
          "anchor": "middle",
          "note": true
        }
      ]
    }
  },
  {
    "id": "qr-recovery",
    "category": "Engineering & Technology",
    "title": "Why a damaged code can still scan",
    "question": "How can a {smudged QR code} still scan?",
    "tease": "Part of the pattern can be hidden without hiding the message. The code carries more than the information you came to read.",
    "hook": "A smudge can hide part of a QR code without hiding its message. The printed pattern carries more than the information you came to read.",
    "core": [
      "A QR code includes error-correction data alongside its message. These extra mathematical clues can let a reader reconstruct information when some of the pattern is dirty or damaged. The design deliberately uses space for resilience, rather than packing every available square with new message content.",
      "DENSO WAVE describes four error-correction levels. More protection requires more space, and recovery still has limits. A damaged code is not guaranteed to scan. The key idea is that the reader can sometimes recover the intended data from the surviving pattern, instead of needing every printed part to remain perfect."
    ],
    "deep": [
      "Redundancy can be useful without being a second complete copy. Error-correction data constrains what the original message could have been. When damage stays within the method’s capabilities, those constraints help the reader recover the missing or corrupted information.",
      "There is a design tradeoff. For a given amount of message data, stronger error correction can require a larger QR code. DENSO WAVE recommends choosing a level with the expected environment in mind. A label likely to get dirty presents a different problem from a clean code displayed on a screen.",
      "This is why “some damage is recoverable” is more useful than a promise that a fixed chunk can always be removed. Recovery depends on the actual damage and the encoded protection. The extra information buys tolerance for imperfect conditions; it does not make the printed object indestructible or every scan successful."
    ],
    "sources": [
      {
        "label": "DENSO WAVE — QR Code error correction",
        "url": "https://www.qrcode.com/en/about/error_correction.html"
      },
      {
        "label": "DENSO WAVE — What is a QR Code?",
        "url": "https://www.qrcode.com/en/about/"
      }
    ],
    "recall": {
      "prompt": "What tradeoff lets a QR code survive some damage?",
      "reveal": "It uses space for error-correction data rather than only new message content. Those extra clues can help reconstruct data, but recovery has limits."
    }
  },
  {
    "id": "bicycle-gears",
    "category": "Engineering & Technology",
    "title": "An easier climb costs more turns",
    "question": "Why does a lower gear make {the same hill} feel easier?",
    "tease": "The hill has not changed. What changes is what each turn of the pedals asks of you.",
    "hook": "Shifting down on a bicycle makes a hill feel easier, but the hill has not changed. The gears change what each pedal turn asks of you.",
    "core": [
      "A bicycle chain connects the front chainring to a rear sprocket. With a smaller front chainring or a larger rear sprocket, each pedal turn drives the rear wheel through fewer turns. This lower gear turns the same pedal push into more turning force (torque) at the rear wheel.",
      "The tradeoff is distance. You need more pedal revolutions to cover the same ground. A higher gear reverses that exchange, carrying you farther per turn while demanding more pedal force under comparable conditions. Gears let the rider choose a useful balance between force and pedaling speed, but they cannot create energy."
    ],
    "deep": [
      "Count the teeth on the front chainring and on the rear sprocket. Each pedal turn moves the chain around all of the chainring’s teeth. If the front has twice as many teeth as the rear, the rear sprocket turns twice for one pedal revolution. This example assumes the usual chain drive with the rear sprocket driving the wheel.",
      "Now make the rear sprocket larger while keeping the front one unchanged. The same length of moving chain takes it through fewer turns. The wheel therefore travels less far per pedal revolution, which is the distance side of the low-gear tradeoff.",
      "Gears trade force for speed: more force comes with less speed, and the reverse. This is why a useful gear for a steep climb can feel frustrating on level ground: the rider may be turning the pedals quickly while advancing only a short distance. The mechanism has not changed; the demands of the journey have."
    ],
    "sources": [
      {
        "label": "Exploratorium — Science of Cycling: History of Drives & Gears",
        "url": "https://annex.exploratorium.edu/cycling/gears1.html"
      },
      {
        "label": "Exploratorium — Science of Cycling: Pedaling & Cadence",
        "url": "https://annex.exploratorium.edu/cycling/gears3.html"
      },
      {
        "label": "Explain that Stuff — Gears",
        "url": "https://www.explainthatstuff.com/gears.html"
      }
    ],
    "recall": {
      "prompt": "What do you give up when a lower bicycle gear makes pedaling easier?",
      "reveal": "The wheel travels less far per pedal turn. Each pedal push needs less force, but you need more pedal revolutions to cover the same ground."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 440",
      "alt": "Two chain drives, one above the other, each with the pedal chainring on the left joined by a chain to a rear sprocket on the right. In the higher gear above, the chainring has twice the rear sprocket’s teeth, so the rear sprocket turns twice for each pedal turn. In the lower gear below, the chainring is the same but the rear sprocket is larger, so it turns fewer times for each pedal turn and the wheel travels less far.",
      "caption": "Same chain, same chainring. A larger rear sprocket turns fewer times for each pedal turn, so the wheel travels less far: a lower gear.",
      "shapes": [
        {
          "el": "circle",
          "cx": 105,
          "cy": 110,
          "r": 52,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 290,
          "cy": 110,
          "r": 26,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 112.3,
          "y1": 58.5,
          "x2": 293.7,
          "y2": 84.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 112.3,
          "y1": 161.5,
          "x2": 293.7,
          "y2": 135.7,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 105,
          "cy": 110,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 290,
          "cy": 110,
          "r": 4,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 105,
          "y1": 110,
          "x2": 81,
          "y2": 144,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 69,
          "y": 144,
          "width": 24,
          "height": 7,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 105,
          "cy": 345,
          "r": 52,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 290,
          "cy": 345,
          "r": 40,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 108.4,
          "y1": 293.1,
          "x2": 292.6,
          "y2": 305.1,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 108.4,
          "y1": 396.9,
          "x2": 292.6,
          "y2": 384.9,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 105,
          "cy": 345,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 290,
          "cy": 345,
          "r": 4,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 105,
          "y1": 345,
          "x2": 81,
          "y2": 379,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 69,
          "y": 379,
          "width": 24,
          "height": 7,
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 10,
          "y": 24,
          "text": "Higher gear"
        },
        {
          "x": 105,
          "y": 186,
          "text": "Chainring",
          "anchor": "middle"
        },
        {
          "x": 290,
          "y": 186,
          "text": "Rear sprocket",
          "anchor": "middle"
        },
        {
          "x": 10,
          "y": 210,
          "text": "Twice the rear’s teeth",
          "note": true
        },
        {
          "x": 395,
          "y": 210,
          "text": "2 turns per pedal turn",
          "anchor": "end",
          "note": true
        },
        {
          "x": 10,
          "y": 258,
          "text": "Lower gear: larger rear sprocket"
        },
        {
          "x": 10,
          "y": 427,
          "text": "Same chainring",
          "note": true
        },
        {
          "x": 395,
          "y": 427,
          "text": "Fewer turns per pedal turn",
          "anchor": "end",
          "note": true
        }
      ]
    }
  },
  {
    "id": "woodcut-reversal",
    "category": "Arts & Culture",
    "title": "The picture that prints backward",
    "question": "Why would a printmaker {carve letters backward?}",
    "tease": "To print a letter facing the right way, the artist works on one surface while picturing the image that will appear on another.",
    "hook": "A printmaker wants a letter to face the right way on paper. Why might they need to carve it backward into the wood?",
    "core": [
      "A woodcut is made by carving away parts of a wooden block. The raised surface takes the ink; the cut-away areas normally stay blank on the paper. Pressing paper against the inked surface transfers the image.",
      "There is a twist: the printed image is reversed compared with the block. A letter carved as an ordinary R would print backward. To print a readable R, its shape on the block must be reversed first. This makes printmaking a task of planning what will appear after contact. The artist works on one surface while thinking about the image that will emerge on another."
    ],
    "deep": [
      "A stamp makes the reversal easy to test. Give it an arrow pointing left on its inked face. After you press it onto paper and lift it away, the printed arrow points right. The print faces you from the opposite surface. The same reversal happens when a woodcut transfers its image.",
      "The Met explains that the areas that will not receive ink are cut away. A roller or ink ball coats the remaining raised surface. Paper is then pressed against it. Two choices matter at once: which parts are left high enough to print, and which way the finished image should face.",
      "The paired letters below make the second choice visible. The reversed letter represents the inked face of the block; the normal letter represents the finished print viewed face-on. This is a simple example, not a reproduction of an artwork. It shows why lettering can reveal a reversal that a more balanced shape might conceal."
    ],
    "visual": {
      "type": "mirror",
      "alt": "Face-on comparison: the block has a horizontally reversed capital R, while the finished paper print has a normal capital R. Contact printing reverses the design.",
      "caption": "A schematic letter, viewed face-on on each surface. The block’s raised, inked shape prints in reverse.",
      "items": [
        {
          "label": "Block face",
          "detail": "Reversed design"
        },
        {
          "label": "Paper print",
          "detail": "Readable result"
        }
      ]
    },
    "sources": [
      {
        "label": "The Metropolitan Museum of Art — Woodcut: materials and techniques",
        "url": "https://www.metmuseum.org/perspectives/materials-and-techniques-printmaking-woodcut"
      },
      {
        "label": "Guggenheim Museum Bilbao — Woodcut",
        "url": "https://pro.guggenheim-bilbao.eus/en/did-you-know/woodcut"
      }
    ],
    "recall": {
      "prompt": "Why must a readable letter be reversed on a woodcut block?",
      "reveal": "Contact printing reverses the design. A backward letter on the inked block produces a readable letter on the paper."
    }
  },
  {
    "id": "ultramarine",
    "category": "Arts & Culture",
    "title": "A painted blue with a long journey",
    "question": "Where did a Renaissance painter’s {blue} begin?",
    "tease": "Some of it started as a stone, mined far away and carried along long trade routes. The color has a journey of its own.",
    "hook": "A patch of blue in a Renaissance painting may begin with a stone mined far away. The color carries a history of materials as well as images.",
    "core": [
      "Natural ultramarine is a blue pigment made from lapis lazuli. For European painters, this stone came through long-distance trade from Afghanistan. Pigments of this kind also varied widely in quality. The resulting blue could be a costly artistic material.",
      "The National Gallery shows the range of blues available to artists and how Raphael used ultramarine as a final glaze. A blue passage was not simply a selection from an unlimited color menu. Its appearance depended on the pigment available, its quality, and how the artist applied it. Looking at color can therefore open a second story about the making of a painting."
    ],
    "deep": [
      "On a finished canvas or panel, color looks like a property of the image. In the workshop, it was also a substance that had to be obtained and handled. Natural ultramarine makes that difference especially tangible: a mineral source stands behind an apparently weightless area of blue.",
      "The National Gallery’s research on Raphael identifies natural ultramarine among his pigments and discusses its use in layers of paint. A pigment’s presence alone does not tell the whole story. The layers and the materials beneath it also contribute to what the viewer sees.",
      "Following this material does not require treating every blue passage as a code with one fixed meaning. Instead, it adds another question to looking: what choices made this particular color possible here? Trade, workshop knowledge, and artistic decisions meet in the painted surface, even when the picture gives no obvious account of that journey."
    ],
    "sources": [
      {
        "label": "National Gallery — Making Colour: journey through colour",
        "url": "https://www.nationalgallery.org.uk/exhibitions/past/making-colour/journey-through-colour"
      },
      {
        "label": "National Gallery — Studying Raphael: pigments and medium",
        "url": "https://www.nationalgallery.org.uk/research/publications/studying-raphael/studying-raphael-pigments-and-medium"
      }
    ],
    "recall": {
      "prompt": "What can a painted blue reveal beyond the image it forms?",
      "reveal": "Natural ultramarine points to the stone, trade, cost, and paint layers behind the color. Materials and workshop choices help shape what the viewer sees."
    }
  },
  {
    "id": "shadow-puppetry",
    "category": "Arts & Culture",
    "title": "A whole performance behind a screen",
    "question": "How does a flat figure {come alive} on a screen?",
    "tease": "In Chinese shadow puppetry, the puppet is only one part of the craft. The rest is in the hands, the voices and the music.",
    "hook": "A flat figure can turn into a lively character on a lit screen. In Chinese shadow puppetry, movement, music, and skilled hands work together.",
    "core": [
      "Chinese shadow puppetry uses figures made from leather or paper, manipulated behind an illuminated screen. Performers move them with rods while music and singing accompany the action. The audience sees a staged world built from light, silhouettes, and sound.",
      "UNESCO lists it as intangible cultural heritage, with skills passed down in families, in troupes and from master to pupil. Making the figures is only one part of the craft. Moving their joints, voicing characters, and working with the music bring the figures into a story. A puppet on display shows an object; a performance reveals the coordinated artistic skills that make that object act."
    ],
    "deep": [
      "The screen draws a boundary between the visible story and the people producing it. On one side are figures and their movements; behind them are the hands controlling the rods. Music and voices supply things a silhouette cannot convey by itself.",
      "UNESCO’s account includes both the making of puppets and the skills of performance. It also describes knowledge passed through families and troupes. This is a useful distinction when thinking about cultural heritage: preserving a physical figure and sustaining the ability to perform with it are related, but different, tasks.",
      "Watching a character move invites attention to that relationship. A joint has no expression on its own. Its timing within a gesture, alongside a voice or musical phrase, gives the movement a role in the scene. The artwork unfolds through performance, rather than being fully contained in the material object before the show begins."
    ],
    "sources": [
      {
        "label": "UNESCO — Chinese shadow puppetry",
        "url": "https://ich.unesco.org/en/RL/chinese-shadow-puppetry-00421"
      },
      {
        "label": "UNESCO — Representative List of the Intangible Cultural Heritage of Humanity 2010–2011 (PDF)",
        "url": "https://ich.unesco.org/doc/src/17331-EN.pdf"
      }
    ],
    "recall": {
      "prompt": "What does a shadow-puppet performance preserve that a displayed puppet alone cannot show?",
      "reveal": "Movement, voices, music, and timing bring the figure into a story. The tradition includes learned performance skills as well as the crafted object."
    }
  },
  {
    "id": "washoku",
    "category": "Arts & Culture",
    "title": "A food tradition larger than a recipe",
    "question": "What can’t a recipe {tell you} about food?",
    "tease": "In washoku, Japanese food culture, much of what a community passes on lives in choosing, making and sharing food, not only in the final plate.",
    "hook": "A recipe can tell you what goes into a dish. It cannot, by itself, explain everything a community passes on through preparing and sharing food.",
    "core": [
      "Washoku is a Japanese food culture that includes knowledge and practices around producing, preparing, and eating food. UNESCO links it to respect for nature and notes that it is especially visible at New Year. The heritage is broader than a fixed menu or one famous dish.",
      "In the New Year practices described by UNESCO, special foods are prepared and shared, with dishes carrying symbolic meanings. More broadly, UNESCO notes that knowledge is passed down at shared family mealtimes, as well as through teachers and community groups. The food matters, but so do choosing it, making it, and gathering around it. A tradition can live in these relationships as much as in the final plate."
    ],
    "deep": [
      "Consider what a written recipe preserves well: ingredients, quantities, and a sequence of actions. Now consider what may be learned by taking part in a celebration: when preparations begin, who works together, and why a dish belongs to that occasion. These are different kinds of knowledge.",
      "UNESCO describes washoku as a social practice and highlights New Year as a setting where it is especially visible. The focus is not a claim that every Japanese household cooks or celebrates in exactly the same way. It identifies a body of knowledge and customs that people pass on.",
      "This changes the question from “Which food counts?” to “What practices are being continued?” A finished dish can be described on its own, but its cultural place may depend on occasion, meaning, and shared understanding. Learning about a food tradition therefore means paying attention to the activity around the food as well."
    ],
    "sources": [
      {
        "label": "UNESCO — Washoku, traditional dietary cultures of the Japanese, notably for the celebration of New Year",
        "url": "https://ich.unesco.org/en/RL/00869"
      },
      {
        "label": "UNESCO — Intergovernmental Committee decision 8.COM 8.17 (2013): inscription of washoku",
        "url": "https://ich.unesco.org/en/decisions/8.COM/8.17"
      }
    ],
    "recall": {
      "prompt": "Why does preserving a recipe preserve only part of a food tradition?",
      "reveal": "A recipe records ingredients and actions. A food tradition also includes occasions, shared meals, meanings, and knowledge learned through participation."
    }
  },
  {
    "id": "gothic-light",
    "category": "Arts & Culture",
    "title": "Making room for colored light",
    "question": "Why did Gothic churches {make room for colored light?}",
    "tease": "A stained-glass window does more than fill a gap in a wall. The building’s structure helped make space for it.",
    "hook": "A Gothic church window does more than fill a gap in a wall. Its colored light belongs to a larger artistic idea about the space inside.",
    "core": [
      "Gothic builders combined pointed arches, ribbed vaults, and external supports to create interiors with larger windows. Stained glass could then occupy more of the building’s enclosing surface. Structure helped make room for a different experience of light.",
      "In medieval Christian churches, these windows also carried religious images and meanings. The V&A notes that large windows showing scenes from the Bible and the lives of saints could animate a sacred space with glimmering colored light. The glass was neither a separate picture gallery nor merely a way to brighten a room. It joined architecture and imagery, shaping how the interior was seen and understood."
    ],
    "deep": [
      "Look at the window as part of the room, not just as an image held in a frame. Light passes through its colored glass into the same space occupied by the viewer. The building gives the image a scale and setting that a small independent object cannot provide.",
      "Columbia’s study of Amiens shows how pointed arches, ribbed vaults, and exterior supports opened the interior to brilliant light filtering through stained glass. The V&A describes windows filled with biblical scenes and saints. Structure, imagery, and colored light could reinforce one another in the religious experience of the space.",
      "That reading does not mean every Gothic building has the same arrangement or that every visitor responds alike. It offers a historically grounded way to connect choices that might otherwise seem separate. The large opening, the stained glass, and the proportions of the room belong to a shared artistic setting, rather than three unrelated items on a checklist."
    ],
    "sources": [
      {
        "label": "Columbia University Media Center for Art History — The Gothic structural revolution (Life of a Cathedral: Amiens)",
        "url": "https://projects.mcah.columbia.edu/amiens-arthum/node/3597.html"
      },
      {
        "label": "Victoria and Albert Museum — Stained glass: an introduction",
        "url": "https://www.vam.ac.uk/articles/stained-glass-an-introduction"
      }
    ],
    "recall": {
      "prompt": "How do stained-glass windows work with a Gothic church’s interior?",
      "reveal": "Colored light, religious imagery, and open interior space reinforce one another. The windows belong to the experience of the building, not just its decoration."
    }
  },
  {
    "id": "rosetta-scripts",
    "category": "History & Society",
    "title": "One message, three scripts",
    "question": "How did {saying the same thing three times} help recover lost writing?",
    "tease": "Repeating one decree might look redundant. On the Rosetta Stone, that repetition gave scholars a way into writing whose meaning had been lost.",
    "hook": "The Rosetta Stone repeats a decree in three scripts. That repetition helped scholars read writing whose meaning had been lost for many centuries.",
    "core": [
      "The Rosetta Stone carries a decree in Egyptian hieroglyphs, Egyptian Demotic, and Ancient Greek. Three scripts does not mean three unrelated languages: hieroglyphs and Demotic are two ways of writing Egyptian. Scholars could still read the Greek, giving them a way into the other inscriptions.",
      "The stone mattered because the versions conveyed the same decree. A readable text provided something to compare with the unfamiliar writing. It was a key to decipherment, rather than an instant translation device. Repetition, which might seem redundant at first glance, made the object unusually useful for recovering a system of writing from the ancient world."
    ],
    "deep": [
      "The Rosetta Stone repeats an official message in three kinds of writing. Hieroglyphs suited a message from priests. Demotic was used for everyday Egyptian writing. Greek was used by the administration. As the British Museum explains, the same stone brought these different uses of writing together.",
      "Scholars could read the Greek version. That gave them a guide to what the other versions said, but it did not explain every sign. They still had to work out how the writing worked. Having the same message in a known script made that difficult task more approachable.",
      "Imagine three copies of a notice, with only one in writing you can read. You might look for repeated groups of signs and compare where they occur. You would still need to check each guess. This is much simpler than the real historical work, but it shows why repetition mattered: the known text gave clues to the unknown ones."
    ],
    "sources": [
      {
        "label": "British Museum on Google Arts & Culture — The Rosetta Stone (object)",
        "url": "https://artsandculture.google.com/asset/the-rosetta-stone/DgH6pMM1guUUPA"
      },
      {
        "label": "British Museum on Google Arts & Culture — The Rosetta Stone (story)",
        "url": "https://artsandculture.google.com/story/the-rosetta-stone-the-british-museum/OQVRt6m8dEG4rw?hl=en"
      }
    ],
    "recall": {
      "prompt": "Why did repeating a decree in different scripts help scholars decipher it?",
      "reveal": "The readable Greek version provided a comparison for unfamiliar writing. It offered clues, while scholars still had to work out and check how the scripts worked."
    }
  },
  {
    "id": "ming-banknote",
    "category": "History & Society",
    "title": "Coins pictured on paper money",
    "question": "Why would paper money {picture a string of coins?}",
    "tease": "A Ming banknote shows the older kind of money it could stand for. The picture was part of how the paper made its claim.",
    "hook": "A Ming banknote pictures a string of 1,000 coins on its surface. Why would paper money show the metal money it could stand for?",
    "core": [
      "A Ming dynasty banknote in the British Museum gives its value as one string (guan) of 1,000 bronze cash coins. Its printed coin imagery connects the paper to a familiar monetary unit. The sheet is light, but the value it names comes from a world of metal money.",
      "This was not the beginning of paper money in China; earlier dynasties had already used it. The Ming note is a surviving example of how an issued document could express monetary value. Its printed words and images show an authority presenting a claim, rather than the paper itself containing an equivalent quantity of valuable metal."
    ],
    "deep": [
      "The picture of coins makes an abstract relationship visible. Someone looking at the note encounters a familiar form of money, even though the object in their hands is paper. The image helps explain the denomination without turning the sheet into the metal it depicts.",
      "The British Museum’s description also describes the decline in value of Ming paper currency. A denomination printed on a note and what people will actually exchange for it need not remain the same. The surviving object records an official claim; it does not, by itself, prove how well that claim held up in daily transactions.",
      "Those two ways of reading the note belong together. One asks what its design says. The other asks how the currency worked in society. An object can be carefully made to express authority while its practical acceptance depends on circumstances beyond the printed border."
    ],
    "sources": [
      {
        "label": "Smarthistory — Ming banknote (British Museum)",
        "url": "https://smarthistory.org/?p=56036"
      },
      {
        "label": "British Museum — Great Ming Circulating Treasure Note (Google Arts & Culture)",
        "url": "https://artsandculture.google.com/asset/great-ming-circulating-treasure-note/iAFKr9bi4LqIRA"
      },
      {
        "label": "Columbia University, Asia for Educators — Song dynasty paper money",
        "url": "https://afe.easia.columbia.edu/songdynasty-module/econ-rev-money.html"
      }
    ],
    "recall": {
      "prompt": "What distinction matters between a banknote’s printed value and its use in society?",
      "reveal": "The note states an official value, but what people will exchange for it can differ. Its design expresses a claim, not proof of stable acceptance."
    }
  },
  {
    "id": "carnegie-libraries",
    "category": "History & Society",
    "title": "The library gift with an ongoing cost",
    "question": "What did a town {owe} for its Carnegie library?",
    "tease": "The gift paid for a building. It did not pay to keep the doors open.",
    "hook": "A town could receive money for a Carnegie library building and still need to make a lasting financial promise. The gift did not run the library.",
    "core": [
      "Andrew Carnegie’s library grants often paid for a building on condition that a community supplied a site and committed to supporting the library. The National Park Service reproduces an agreement requiring local funding for continuing operation. The arrangement separated construction from the cost of keeping a public service available.",
      "That distinction explains why a donated building was only part of the project. A library needed ongoing support after its doors opened. The community’s commitment was built into the grant conditions, linking a private contribution to a continuing public responsibility rather than treating the opening day as the finished task."
    ],
    "deep": [
      "The National Park Service’s teaching materials include a form of local resolution: the community promises annual support in return for the building grant. This turns a general intention to welcome a library into a commitment about what happens after construction.",
      "A building is easy to point to. Continuing service is less visible because it depends on repeated work and expenditure. Thinking about those two costs separately helps explain why the grant could be generous and conditional at the same time. The conditions addressed a problem that the construction money alone could not solve.",
      "This is a specific historical funding arrangement, rather than a verdict on how every library should be financed. It makes a broader institutional question concrete: who will keep a service going once the initial gift has been spent? The answer was part of the project from the outset, not an afterthought added when the building was complete."
    ],
    "sources": [
      {
        "label": "National Park Service — Carnegie Libraries: The Future Made Bright",
        "url": "https://home.nps.gov/articles/carnegie-libraries-the-future-made-bright-teaching-with-historic-places.htm"
      },
      {
        "label": "Carnegie — Libraries and the history of library funding",
        "url": "https://carnegie.org/our-work/libraries/"
      }
    ],
    "recall": {
      "prompt": "Why did a gift for a library building still require a community commitment?",
      "reveal": "Construction funding did not pay for continuing service. The community had to provide a site and ongoing support to keep the library operating."
    }
  },
  {
    "id": "penny-black",
    "category": "History & Society",
    "title": "When receiving a letter came with a bill",
    "question": "Why did {receiving a letter} once come with a bill?",
    "tease": "In Britain before postal reform, the person who got the letter usually paid. A small adhesive stamp helped change that.",
    "hook": "In Britain before postal reform, a letter could arrive with postage still to pay. The familiar stamp helped move payment to the start of the journey.",
    "core": [
      "Before Britain’s postal reforms, charges commonly depended on distance and the number of sheets, and recipients often paid. Reforms associated with Rowland Hill introduced simpler charges based on weight. In 1840, the Penny Black adhesive postage stamp made prepayment visible on the letter itself.",
      "The small label was part of a larger change in how the postal service worked. A sender could pay before dispatch, and the attached stamp showed that postage had been paid. Its importance was not just the printed portrait: it helped turn a payment into something that could travel with the message."
    ],
    "deep": [
      "From the recipient’s point of view, paying to receive a letter and opening one whose postage is already paid are different experiences. From the postal service’s point of view, payment made before dispatch can be represented on the item being carried. The stamp connects those two sides of the transaction.",
      "The Postal Museum’s gallery guide places the Penny Black alongside uniform penny postage, rather than presenting it as an isolated invention. Changes to rates and the basis of charging mattered alongside the adhesive label. The Smithsonian likewise treats it as part of a transformation in the mail.",
      "Following the payment reveals a less obvious history inside an everyday object. The label’s job was administrative as well as visual: it provided evidence that could move with a letter. A small addition to the envelope helped make a changed service understandable to the people sending, carrying, and receiving it."
    ],
    "sources": [
      {
        "label": "The Postal Museum — Large-print gallery guide, Zone 2",
        "url": "https://www.postalmuseum.org/wp-content/uploads/2025/05/2025-TPM-Large-Print-Guide-Zone-2-B.pdf"
      },
      {
        "label": "Smithsonian National Postal Museum — The world’s first postage stamps",
        "url": "https://postalmuseum.si.edu/exhibition/the-queen%E2%80%99s-own-postal-reforms-that-transformed-the-mail/the-worlds-first-postage-stamps"
      },
      {
        "label": "Smithsonian National Postal Museum — Great Britain",
        "url": "https://postalmuseum.si.edu/exhibition/international-philately-europe-northern-europe/great-britain"
      }
    ],
    "recall": {
      "prompt": "What did a postage stamp let travel with a letter besides the message?",
      "reveal": "Evidence that postage had already been paid. The stamp helped move payment from the recipient at delivery to the sender before dispatch."
    }
  },
  {
    "id": "roman-amphorae",
    "category": "History & Society",
    "title": "A shipping container made of clay",
    "question": "What can a {broken Roman jar} still tell us?",
    "tease": "Its wine or oil is long gone. The clay can still hold clues about a journey, and about the trade around it.",
    "hook": "A broken Roman jar can say something about a journey its contents no longer survive to tell. Ordinary packaging has become evidence of trade.",
    "core": [
      "Roman transport amphorae carried goods such as wine and olive oil. Their shapes varied, and some bore stamps or painted inscriptions. Their markings make them evidence of production and movement, not only objects worth displaying.",
      "At the Roman villa of Loupian in southern France, workshops made amphorae for wine. The French Ministry of Culture describes painted labels that could record information such as the wine, capacity, or owner. A container could therefore carry information as well as a product. Once the contents were gone, the ceramic could still preserve clues about the commercial world around it."
    ],
    "deep": [
      "An amphora’s shape alone does not tell every part of its story. Amphorae often carried a maker’s stamp and painted notes naming shippers, origin, date or contents, though paint survives only in favourable conditions. Such details give researchers things to compare across finds.",
      "Loupian adds another kind of evidence: about a hundred stamps reading “MAF”, with identical marks found at Ostia, the port of Rome. Shape, markings, and the place where an object was found answer different questions. A useful account draws on them together rather than assuming one broken jar supplies a complete shipping itinerary.",
      "This is a reason to pay attention to ordinary objects in a museum. A prestigious sculpture may tell us about artistic choices and patronage; a transport jar can point toward goods being packed and moved. Its value as evidence comes partly from a practical job that was finished long before anyone placed it in a collection."
    ],
    "sources": [
      {
        "label": "French Ministry of Culture — Amphorae for the wine trade",
        "url": "https://archeologie.culture.gouv.fr/villa/en/amphorae-wine-trade"
      },
      {
        "label": "Roman Inscriptions of Britain — Amphorae: painted inscriptions",
        "url": "https://romaninscriptionsofbritain.org/instrumentum/2492"
      }
    ],
    "recall": {
      "prompt": "How can an empty transport jar remain useful evidence of trade?",
      "reveal": "Its shape, markings, and find location provide different clues about production and movement. Researchers combine them rather than treating one jar as a complete itinerary."
    }
  },
  {
    "id": "gps-relativity",
    "category": "Engineering & Technology",
    "title": "Clocks designed to tick slow",
    "question": "Why would anyone launch a clock that’s {wrong on purpose?}",
    "tease": "Before launch, the atomic clocks on GPS satellites are made to tick slightly slow. In orbit, that deliberate error almost exactly cancels out.",
    "hook": "Before a GPS satellite is launched, its atomic clocks are made to tick slightly slower than clocks on the ground. In orbit, that deliberate error almost exactly cancels out.",
    "core": [
      "GPS satellites orbit about 20,000 kilometers up, moving at roughly 14,000 kilometers per hour. Both facts affect their onboard atomic clocks. Because a satellite moves fast relative to the ground, special relativity predicts its clocks fall behind ground clocks by about 7 microseconds a day.",
      "Because the satellite is farther from Earth’s mass, general relativity predicts the opposite: its clocks run ahead by about 45 microseconds a day. Gravity wins, leaving a net gain of about 38 microseconds daily. So the clocks are designed to tick at a slightly lower frequency, which lets them keep pace with the ground once in orbit."
    ],
    "deep": [
      "Thirty-eight millionths of a second sounds tiny. The difficulty is that a receiver works out its distance from each satellite as the speed of light multiplied by the time the signal took to arrive. A tiny timing error becomes a large error in distance.",
      "Richard Pogge, in notes for his Astronomy 162 course, estimates that without the relativistic correction, errors in position would accumulate at about 10 kilometers each day. The physicist Neil Ashby, writing in Physics Today, puts the build-up at more than 11 kilometers in a day, quickly making the system useless.",
      "Pogge notes that GPS engineers included these relativistic effects when they designed and deployed the system. Ashby describes a “factory offset”: nowadays the rate of every orbiting GPS clock is adjusted before launch. When the first GPS satellite was launched in 1977, there was uncertainty about the effect’s size, and even its sign, so its clock was run in orbit for three weeks to measure its rate. The result agreed with the relativistic calculation to better than 1%."
    ],
    "sources": [
      {
        "label": "Richard W. Pogge — Real-World Relativity: The GPS Navigation System (Astronomy 162 course notes)",
        "url": "https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html"
      },
      {
        "label": "Physics Today (Neil Ashby) — Relativity and the Global Positioning System",
        "url": "https://physicstoday.aip.org/features/relativity-and-the-global-positioning-system"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 420 310",
      "placement": "idea",
      "cover": true,
      "alt": "Not-to-scale drawing: Earth, with a ground clock on its surface, and a GPS satellite carrying an atomic clock on a dashed orbit about 20,000 kilometers up, moving at about 14,000 kilometers per hour. The satellite’s speed makes its clock fall behind ground clocks; being farther from Earth’s mass makes it run ahead by more.",
      "caption": "Not to scale. Speed and gravity pull the satellite’s clock in opposite directions; gravity’s effect is larger, so the clock is designed to tick slow.",
      "shapes": [
        {
          "el": "circle",
          "cx": 100,
          "cy": 250,
          "r": 50,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M100 60 A190 190 0 0 1 290 250",
          "tone": "muted",
          "dash": true
        },
        {
          "el": "circle",
          "cx": 135,
          "cy": 215,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 139,
          "y1": 211,
          "x2": 222,
          "y2": 128,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "rect",
          "x": 225,
          "y": 107,
          "width": 18,
          "height": 18,
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 205,
          "y": 111,
          "width": 16,
          "height": 10,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 247,
          "y": 111,
          "width": 16,
          "height": 10,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 248,
          "y1": 136,
          "x2": 282,
          "y2": 170,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "270,170 282,170 282,158",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 100,
          "y": 256,
          "text": "Earth",
          "anchor": "middle"
        },
        {
          "x": 155,
          "y": 242,
          "text": "Ground clock"
        },
        {
          "x": 268,
          "y": 100,
          "text": "Satellite clock"
        },
        {
          "x": 172,
          "y": 162,
          "text": "≈ 20,000 km up",
          "anchor": "end",
          "note": true
        },
        {
          "x": 298,
          "y": 152,
          "text": "≈ 14,000 km/h",
          "note": true
        }
      ],
      "numbers": [
        {
          "value": "−7",
          "unit": "µs/day",
          "label": "Speed: the satellite’s clock falls behind ground clocks."
        },
        {
          "value": "+45",
          "unit": "µs/day",
          "label": "Gravity: farther from Earth’s mass, it runs ahead."
        },
        {
          "value": "≈10",
          "unit": "km/day",
          "label": "Position error building up if left uncorrected."
        }
      ]
    },
    "recall": {
      "prompt": "Why are GPS satellite clocks set to tick slightly slow before launch?",
      "reveal": "In orbit, weaker gravity makes them run ahead by more than their speed makes them fall behind. The offset cancels that net gain so they keep time with ground clocks."
    }
  },
  {
    "id": "true-fresco",
    "category": "Arts & Culture",
    "title": "Painting before the wall dries",
    "question": "Why did fresco painters {race the drying plaster?}",
    "tease": "Some of the great wall paintings of the past were made against a deadline. The wet plaster that set the deadline is also what bonded the painting to the wall.",
    "hook": "Some of the great wall paintings of the past were made against a deadline. Each section had to be painted while its plaster was still wet, a method that bonds the fresco to the wall.",
    "core": [
      "Fresco takes its name from the Italian word for fresh, because the plaster goes on the wall while still wet. In buon fresco, the paint is applied to wet intonaco, the final layer of very smooth plaster. The National Gallery in London says this method bonds the fresco to the wall.",
      "That creates a deadline. Painters spread fresh plaster over just the area they could finish that day, and each of these day-sized sections is called a giornata. A Florence museum guide gives the reason: the surface had to stay wet for the whole of the painting."
    ],
    "deep": [
      "Beneath that final layer sit others. The next-to-last layer is called the arriccio, and the outline of the design is drawn on it. The Florence guide describes the painter working on the wet plaster with ground pigments mixed with water.",
      "Drying brought a second problem. As the plaster dries, its lime goes through a chemical reaction called carbonation, and the heat this gives off can burn plant-based pigments. So not all pigments could be used on wet plaster.",
      "Some work had to wait until the wall was dry. Painting on dry plaster is called a secco. Touching up was often needed after the plaster had dried, to perfect details, and blues, including extremely costly ultramarine as well as azurite, also had to be painted a secco. The National Gallery notes that secco paint goes on top of buon fresco that has dried, or on a dry intonaco."
    ],
    "sources": [
      {
        "label": "The National Gallery, London — Glossary: fresco",
        "url": "https://www.nationalgallery.org.uk/paintings/glossary/fresco"
      },
      {
        "label": "Museo Galileo, Florence — Fresco",
        "url": "https://brunelleschi.imss.fi.it/benozzogozzoli/technics/Fresco.html"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 340",
      "placement": "idea",
      "alt": "Simplified, not-to-scale side view of a fresco. A brick wall forms the base. On its face lies a thin band of wet intonaco, the very smooth final layer of plaster, and a stroke of paint runs along the top of that wet layer. A bracket beside the paint, the plaster and the wall marks that this method bonds the fresco to the wall. Above the drawing, the word fresco is glossed as coming from the Italian for fresh.",
      "caption": "Paint goes onto the wet final layer of plaster. Simplified and not to scale; the layers under the intonaco, such as the arriccio, are left out.",
      "shapes": [
        {
          "el": "rect",
          "x": 20,
          "y": 196,
          "width": 210,
          "height": 100,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M20 221 L230 221 M20 246 L230 246 M20 271 L230 271 M80 196 L80 221 M160 196 L160 221 M40 221 L40 246 M120 221 L120 246 M200 221 L200 246 M80 246 L80 271 M160 246 L160 271 M40 271 L40 296 M120 271 L120 296 M200 271 L200 296",
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 20,
          "y": 176,
          "width": 210,
          "height": 20,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M136 188 Q144 184 152 188 M160 190 Q168 186 176 190 M204 188 Q212 184 220 188",
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 20,
          "y": 174,
          "width": 110,
          "height": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 34,
          "y1": 118,
          "x2": 52,
          "y2": 170,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 290,
          "y1": 148,
          "x2": 186,
          "y2": 184,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "path",
          "d": "M236 176 L246 176 L246 296 L236 296",
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 30,
          "text": "Fresco",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 58,
          "text": "from the Italian for fresh",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 22,
          "y": 108,
          "text": "Paint"
        },
        {
          "x": 378,
          "y": 108,
          "text": "Wet intonaco",
          "anchor": "end"
        },
        {
          "x": 378,
          "y": 136,
          "text": "the very smooth final layer",
          "anchor": "end",
          "note": true
        },
        {
          "x": 20,
          "y": 324,
          "text": "Wall"
        },
        {
          "x": 256,
          "y": 232,
          "text": "bonds to",
          "note": true
        },
        {
          "x": 256,
          "y": 256,
          "text": "the wall",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why did a fresco painter plaster only one day’s area at a time?",
      "reveal": "The paint had to go onto wet plaster, a method that bonds the fresco to the wall. So only as much plaster as could be painted in one day was spread at a time."
    }
  },
  {
    "id": "petrichor",
    "category": "Science & Nature",
    "title": "The smell waiting on the ground",
    "question": "Where does the {earthy smell of rain} really come from?",
    "tease": "After a dry spell, the first light rain brings an earthy scent. It comes from the ground, released as the drops land.",
    "hook": "After a dry spell, the first light rain often brings a rich, earthy smell. It comes from the ground: falling drops strike soil and plants and release compounds that have collected there.",
    "core": [
      "In 1964, Australian scientists gave this combination of scents a name: petrichor. Today it is understood to come largely from two ingredients: aromatic oils produced by plants, and a compound called geosmin. During dry spells, oils and other compounds from decaying plant matter collect on rock and soil surfaces.",
      "Geosmin is made by bacteria that live in soil. People are remarkably sensitive to it: we can notice just a few parts per trillion in the air. Rain lifts these compounds off the ground and carries them to our noses."
    ],
    "deep": [
      "How does a raindrop throw a smell into the air? In 2015, researchers at MIT used high-speed cameras to film drops landing on different surfaces. When a drop hits a porous surface such as soil, it traps tiny air bubbles.",
      "Those bubbles rise and burst out of the drop, like bubbles in a glass of champagne. The bursts release a fizz of aerosols: tiny particles that drift away on the air. The researchers think these particles carry the scent compounds. The team published the work in Nature Communications.",
      "Light and moderate rain released far more aerosols than heavy rain, and sandy or clay soils released lots of them. The most aerosols came when drops were neither too fast nor too slow, on a surface neither too wet nor too dry. EarthDate draws on this work to say the scent is strongest after light rain on sandy soils, though the study measured aerosols, not smell. That earthy smell is the smell of the ground; the researchers’ hypothesis is that bursting bubbles carry it into the air."
    ],
    "sources": [
      {
        "label": "EarthDate (Switch Energy Alliance) — The Scent of Rain",
        "url": "https://www.earthdate.org/episodes/the-scent-of-rain"
      },
      {
        "label": "MIT News — Rainfall can release aerosols, study finds",
        "url": "https://news.mit.edu/2015/rainfall-can-release-aerosols-0114"
      }
    ],
    "recall": {
      "prompt": "Where does the earthy smell of rain on dry ground come from?",
      "reveal": "Plant oils collect on dry ground, and soil bacteria make geosmin as the ground gets damp. Raindrops trap tiny air bubbles that burst, likely carrying those compounds into the air."
    }
  },
  {
    "id": "exchequer-tallies",
    "category": "History & Society",
    "title": "The receipts that burned Parliament",
    "question": "How did {old wooden receipts} burn down Parliament?",
    "tease": "In 1834, most of the old Houses of Parliament burned. The fire began with wooden records from an accounting system the government had used for centuries.",
    "hook": "In 1834, most of the old Houses of Parliament in London burned down. The fire began with a pile of wooden receipts the government had used for centuries and no longer needed.",
    "core": [
      "Since medieval times, the Exchequer, a government office based at Westminster, had recorded payments on tally sticks: pieces of notched wood. Each stick was split in two, so that both sides of an agreement kept a matching record of what had been paid. When the two halves were later matched, they showed that the accounts “tallied.”",
      "The use of tallies was finally abolished in 1826, centuries after it began. That left Westminster with a large amount of obsolete wooden accounts, and someone had to get rid of them."
    ],
    "deep": [
      "On 16 October 1834, two large cartloads of the old tallies were burned, unsupervised, in the heating furnaces below the House of Lords chamber. The History of Parliament calls the burning “ill-advised.”",
      "Burning so much wood there proved disastrous. Throughout the day, a chimney fire smouldered under the floor of the Lords chamber. Warning signs were persistently ignored. A few minutes after six in the evening, a doorkeeper’s wife returning from an errand finally spotted the flames, and the fire spread through the old palace.",
      "The fire destroyed most of the medieval buildings. The Prime Minister later called it “one of the greatest instances of stupidity upon record.” The episode is a reminder that ending a system is not the same as clearing it away: an accounting method that had already been abolished still had to be disposed of, and the careless way it was done cost Parliament most of its medieval home."
    ],
    "sources": [
      {
        "label": "The History of Parliament — Burning the House down: the fire of 1834",
        "url": "https://historyofparliament.com/2013/10/16/the-fire-of-1834/"
      },
      {
        "label": "Science Museum Group — Medieval Exchequer tally sticks",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co60506/medieval-exchequer-tally-sticks"
      }
    ],
    "recall": {
      "prompt": "How did old wooden accounting records cause the 1834 fire at Westminster?",
      "reveal": "Obsolete Exchequer tally sticks were burned in the heating furnaces below the House of Lords. A chimney fire smouldered under the floor and then spread through the old palace."
    }
  },
  {
    "id": "manuscript-gold",
    "category": "Arts & Culture",
    "title": "Gold that sparkles as pages turn",
    "question": "How can gold in medieval manuscripts {look thick yet be tissue-thin?}",
    "tease": "Gold on a medieval page can look thick. It may be a tissue-thin sheet of hammered metal, laid over layers of red earth.",
    "hook": "Illumination, from the Latin for “to light up,” describes the glow of colors on a manuscript page, especially gold and silver. That gold reached the page in two different forms.",
    "core": [
      "The first was shell gold: powdered metal mixed with glue and applied like paint. Mussel and oyster shells often served as containers for the mixture, which gave it its name. The second was gold leaf, metal hammered into tissue-thin sheets and laid onto the page.",
      "Leaf could be stuck straight onto bare parchment with an adhesive such as egg glair. More often, the illuminator first laid down a ground of Armenian bole, a red earth usually mixed with gypsum. It gave the thin leaf a firm base, and several layers of it could make the gold look thick."
    ],
    "deep": [
      "The Getty Museum describes the order of work. The artist first made an outline drawing with leadpoint or quill and ink. Next, the areas meant for gold were painted with a sticky substance, such as bole, which the Getty calls a refined red clay, or gum ammoniac, a sap.",
      "The gold leaf was then laid down and burnished, or rubbed, to make a shiny surface that sparkles as the pages are turned. Finally, the illuminator applied the paints. Their pigments were usually mixed with egg white to form a kind of paint called tempera.",
      "The finish could differ too. One Fitzwilliam Museum example has ornament in a frame’s corners painted with shell gold, creating a matt effect. Gold leaf, by contrast, was often polished to a brilliant shine, and its surface could be enhanced further with incised or punched patterns."
    ],
    "sources": [
      {
        "label": "The Fitzwilliam Museum, Cambridge — ILLUMINATED: Painting with metals",
        "url": "https://www.fitzmuseum.cam.ac.uk/illuminated/lab/overview-of-artists-techniques/painting-with-metals/type/technique"
      },
      {
        "label": "The Fitzwilliam Museum — COLOUR: Painting in gold and silver",
        "url": "https://colour-illuminated.fitzmuseum.cam.ac.uk/explore/painting-in-gold-and-silver"
      },
      {
        "label": "J. Paul Getty Museum — The Making of a Medieval Book",
        "url": "https://getty.edu/art/exhibitions/making"
      }
    ],
    "recall": {
      "prompt": "What could several layers of bole under gold leaf do?",
      "reveal": "Bole, a red earth usually mixed with gypsum, gave the thin gold leaf a firm ground. Applying several layers of it could make the gold look thick."
    }
  },
  {
    "id": "fresnel-lens",
    "category": "Engineering & Technology",
    "title": "Glass that sent a light to the horizon",
    "question": "How did glass prisms help {lighthouse beams reach the horizon?}",
    "tease": "An open flame loses nearly 97% of its light. A Fresnel lens, with its hundreds of glass prisms, loses a maximum of 20%.",
    "hook": "An open flame loses nearly 97% of its light. In 1822, Augustin Fresnel completed a lens design whose light could shine all the way to the horizon.",
    "core": [
      "Early lighthouse lenses were thick, excessively heavy, and of poor quality glass. A light with a reflector placed behind it loses 60–80% of its light. Before Fresnel’s lens, the brightest lighthouse beams could be seen only from 8–12 miles away.",
      "Fresnel’s lens resembles a giant beehive: multi-faceted glass prisms mounted in a brass framework. Most Fresnel lenses contain hundreds of glass prisms. The prisms reflect and refract, or bend, the light, and his design refracted it both horizontally and vertically, producing a much stronger beam. A Fresnel lens loses a maximum of 20% of its light, and its beam could reach more than 20 miles."
    ],
    "deep": [
      "The lens also changed what a light could do. Before the Fresnel lens, most lighthouses had only solid, steady lights. A Fresnel lens may be fixed, showing a steady light all around the horizon, or revolving, producing a flash. The number of flashes per minute depends on the number of flash panels and the speed at which the lens revolves.",
      "Originally, a clockwork type mechanism rotated the lens, and before automation it had to be wound by hand every few hours. The lens could produce an almost unlimited combination of patterns. The first order lens at Bodie Island Lighthouse is on for 2.5 seconds, off for 2.5, on for 2.5, then off for 22.5.",
      "Lenses came in sizes called orders. A first order lens can be 12 feet in height and more than 6 feet in diameter. A sixth order lens is only about one foot wide and was used in harbors and channels."
    ],
    "sources": [
      {
        "label": "National Park Service, Cape Hatteras National Seashore — The Fresnel lens",
        "url": "https://www.nps.gov/caha/learn/historyculture/fresnellens.htm?pagewanted=all"
      },
      {
        "label": "National Park Service — Fresnel lens",
        "url": "https://www.nps.gov/articles/fresnel-lens.htm"
      }
    ],
    "recall": {
      "prompt": "How does a Fresnel lens make a lighthouse beam stronger?",
      "reveal": "Its glass prisms reflect and refract the lamp’s light, focusing it into a single beam. It loses at most 20% of the light, compared with 60–80% for a light with a reflector."
    }
  },
  {
    "id": "jacquard-cards",
    "category": "History & Society",
    "title": "The loom that read punched cards",
    "question": "How did a silk loom {follow a pattern punched into cards?}",
    "tease": "Jacquard's loom read its patterns from a chain of punch cards. Whether each hole was punched decided whether a hook was raised or lowered.",
    "hook": "In 1801, Joseph Marie Jacquard demonstrated a loom that enabled unskilled workers to weave complex patterns in silk. It followed patterns coded on large punched cards.",
    "core": [
      "At that time, two people were needed on each loom. Jacquard did not invent a whole new loom but a head that attaches to the loom. It was controlled by a chain of punch cards laced together in a sequence, with one complete card corresponding to one row of the design.",
      "Each hole position in the card corresponded to a hook, which could either be raised or lowered, depending on whether the hole was punched. The hook raised or lowered the harness that carried and guided the thread. The sequence of raised and lowered threads created the pattern. The draw boy was no longer needed."
    ],
    "deep": [
      "A complex pattern woven by the loom needed tens of thousands of individually punched cards. But once made, the cards could be used many times to create identical fabric. One silk Jacquard portrait from 1839 was woven with 24,000 punched cards.",
      "After the 1801 demonstration, it took Jacquard several more years to perfect the device and make it commercially successful. The loom was fiercely opposed by silk-weavers in Paris, who rightly saw it would put many of them out of work. It became standard throughout the industrializing world for weaving luxury fabrics.",
      "Charles Babbage's un-built Analytical Engine was envisioned in 1837. Babbage decided that its input would be stored on punch cards, modeled after Jacquard's system. Later, Herman Hollerith built an electro-mechanical tabulator to analyze statistical information stored on punched cards for the U.S. Census of 1890."
    ],
    "sources": [
      {
        "label": "Computer History Museum — The Punched Card's Pedigree",
        "url": "https://www.computerhistory.org/revolution/story/4"
      },
      {
        "label": "Computer History Museum, The Storage Engine — 1801: Punched cards control Jacquard loom",
        "url": "https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/"
      },
      {
        "label": "IEEE Spectrum — The Jacquard Loom: A Driver of the Industrial Revolution",
        "url": "https://spectrum.ieee.org/the-jacquard-loom-a-driver-of-the-industrial-revolution"
      }
    ],
    "recall": {
      "prompt": "In a Jacquard loom, what did one punched card stand for?",
      "reveal": "One complete card corresponded to one row of the design. Each hole position matched a hook that was raised or lowered depending on whether the hole was punched."
    }
  },
  {
    "id": "train-wheel-cones",
    "category": "Engineering & Technology",
    "title": "Wheels shaped to take a curve",
    "question": "How do train wheels {get around curves without a differential?}",
    "tease": "Both wheels on a train axle turn together, yet the outer rail of a curve is longer. The answer is in the shape of the wheels.",
    "hook": "Most railway cars use solid axles attached to both wheels, called a wheelset. A solid axle means both wheels turn at the same rate, even where the track curves.",
    "core": [
      "When a train track curves, the inner rail of the track is shorter than the outer rail. Solid-axled wheelsets with cylindrical wheels would always experience some degree of slipping around a turn.",
      "The wheels are actually conical: wider on the inside next to the flange, and gently narrowing toward the outside. In a curve, the outer wheel rides on the thicker part of its tread, while the inner wheel rides toward its edge, which has a smaller circumference. Turning at the same rate, the outer wheel travels further with each rotation. When a train is turning, it is momentarily running on wheels that are effectively two different sizes."
    ],
    "deep": [
      "A wheelset with conical wheels will naturally tend to self-center itself between two rails. In a Science Buddies activity, two cups taped with their tops facing each other, so each cup is widest on the inside, should stay on a sloped track even when off-centered, automatically correcting its course toward the center.",
      "Flanges, the lip on the inside of each wheel, can keep a train from derailing even if one wheel lifts off the track. But a flange is a big surface that creates a lot of friction around every curve.",
      "The tapered wheels also give a wheelset a gentle sinusoidal side-to-side motion. When speed amplifies that motion, it is called hunting behavior. It's worst with empty cars, and usually only happens at higher speeds. One standard in the US uses a 1:20 taper, so the outside diameter is roughly a quarter inch, or 6 millimeters, less than the inside diameter. Most vehicles have a differential gearbox to deal with this challenge of navigating curves; train cars just use some clever geometry."
    ],
    "sources": [
      {
        "label": "Practical Engineering — Why Are Rails Shaped Like That?",
        "url": "https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that"
      },
      {
        "label": "Science Buddies — Train Wheel Science",
        "url": "https://www.sciencebuddies.org/stem-activities/train-wheel-science"
      }
    ],
    "recall": {
      "prompt": "On a curve, why does the outer train wheel travel further than the inner one?",
      "reveal": "The wheels are conical. The outer wheel rides on the thicker part of its tread and the inner wheel on a smaller circumference, so turning at the same rate, the outer one goes further."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "alt": "Not to scale, taper exaggerated. Seen end-on, a solid axle joins two conical wheels, each widest on the inside next to its flange and narrowing toward the outside. On a curve the wheelset has shifted toward the outer rail, on the right: the outer wheel rests on its rail near the flange, on its larger diameter, while the inner wheel, on the left, rests near its outer edge, on its smaller diameter.",
      "caption": "On a curve the wheelset shifts toward the outer rail, so the outer wheel rolls on a larger diameter than the inner one. Taper exaggerated; not to scale.",
      "shapes": [
        {
          "el": "line",
          "x1": 30,
          "y1": 300,
          "x2": 370,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 95,
          "y1": 249,
          "x2": 95,
          "y2": 296,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 80,
          "y1": 296,
          "x2": 110,
          "y2": 296,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 297,
          "y1": 249,
          "x2": 297,
          "y2": 296,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 282,
          "y1": 296,
          "x2": 312,
          "y2": 296,
          "tone": "ink"
        },
        {
          "el": "ellipse",
          "cx": 95,
          "cy": 243,
          "rx": 12,
          "ry": 6,
          "tone": "ink"
        },
        {
          "el": "ellipse",
          "cx": 297,
          "cy": 243,
          "rx": 11,
          "ry": 6,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 84,
          "y1": 170,
          "x2": 344,
          "y2": 160.5,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 84,106 L 144,90 L 152,74 L 152,266 L 144,250 L 84,234 Z",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 344,96.5 L 284,80.5 L 276,64.5 L 276,256.5 L 284,240.5 L 344,224.5 Z",
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 95,
          "cy": 237,
          "r": 3.5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 297,
          "cy": 237,
          "r": 3.5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 184,
          "y1": 150,
          "x2": 240,
          "y2": 150,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "232,144 240,150 232,156",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 22,
          "text": "Inner wheel"
        },
        {
          "x": 20,
          "y": 44,
          "text": "smaller diameter",
          "note": true
        },
        {
          "x": 380,
          "y": 22,
          "text": "Outer wheel",
          "anchor": "end"
        },
        {
          "x": 380,
          "y": 44,
          "text": "larger diameter",
          "note": true,
          "anchor": "end"
        },
        {
          "x": 214,
          "y": 138,
          "text": "shifted",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 214,
          "y": 196,
          "text": "solid axle",
          "anchor": "middle"
        },
        {
          "x": 270,
          "y": 288,
          "text": "flange",
          "anchor": "end"
        },
        {
          "x": 95,
          "y": 326,
          "text": "inner rail",
          "anchor": "middle"
        },
        {
          "x": 297,
          "y": 326,
          "text": "outer rail",
          "anchor": "middle"
        }
      ]
    }
  },
  {
    "id": "antikythera-gears",
    "category": "History & Society",
    "title": "Bronze gears that modeled the sky",
    "question": "What was a {2,000-year-old set of bronze gears} built to show?",
    "tease": "Greek sponge divers found it in a shipwreck. Inside its fragments were gears that tracked the Sun, the Moon and the planets.",
    "hook": "The Antikythera mechanism was discovered in a Roman-era shipwreck in 1901 by Greek sponge divers near the small Mediterranean island of Antikythera. It is a hand-powered device built around bronze gears.",
    "core": [
      "Only about a third of the mechanism has survived, split into 82 fragments that include 30 surviving bronze gears. Bits of wood found on the fragments suggest it was housed in a wooden case, similar in size to a mantel clock, with a knob or handle on the side for winding it.",
      "Trains of interlocking gearwheels drove at least seven hands: one for the Sun, one for the Moon and one for each of the five planets visible to the naked eye. A rotating black and silver ball showed the phase of the Moon. Another dial showed the timing of lunar and solar eclipses."
    ],
    "deep": [
      "X-ray data from 2005 revealed thousands of text characters hidden inside the fragments, unread for nearly 2,000 years. Inscriptions on the back cover include a description of the cosmos display.",
      "Like a clock, the case would’ve had a large circular face with rotating hands. Two numbers in the X-rays of the front cover, 462 years and 442 years, accurately represent cycles of Venus and Saturn. A dial also displayed the timing of major athletic festivals, including the Olympics.",
      "Researchers at University College London call it the most complex piece of engineering to have survived from the ancient world. Smithsonian magazine puts it more strongly: nothing else like this has ever been discovered from antiquity, and nothing as sophisticated, or even close, appears again for more than a thousand years. The device is kept at the National Archaeological Museum in Athens."
    ],
    "sources": [
      {
        "label": "UCL News (2021) — Experts recreate a mechanical Cosmos for the world's first computer",
        "url": "https://www.ucl.ac.uk/news/2021/mar/experts-recreate-mechanical-cosmos-worlds-first-computer"
      },
      {
        "label": "Smithsonian Magazine — Decoding the Antikythera Mechanism, the First Computer",
        "url": "https://www.smithsonianmag.com/history/decoding-antikythera-mechanism-first-computer-180953979"
      }
    ],
    "recall": {
      "prompt": "What did the hands of the Antikythera mechanism show?",
      "reveal": "Gear trains drove at least seven hands: one for the Sun, one for the Moon and one for each of the five planets visible to the naked eye."
    }
  },
  {
    "id": "atkins-cyanotypes",
    "category": "Arts & Culture",
    "title": "Seaweed pictures printed by the sun",
    "question": "How did a botanical artist {illustrate a book with sunlight?}",
    "tease": "Anna Atkins placed algae directly on light-sensitive paper and let sunlight make the picture.",
    "hook": "In 1843, Anna Atkins self-published Photographs of British Algae: Cyanotype Impressions. It was the first book to be both illustrated and printed using photography, and Atkins produced every print herself.",
    "core": [
      "Her method was the cyanotype, a process invented in 1842 by Sir John Herschel, who was also a family acquaintance. Its paper is made sensitive to light by a coating containing iron salts.",
      "Atkins laid algae straight onto the treated paper and left it out in the sun. A print is exposed to light for between 10 and 40 minutes. Exposure to daylight produces a Prussian blue image that is insoluble. Washing in water then fixes the picture, leaving each specimen as a white shape on a cyan blue ground."
    ],
    "deep": [
      "Her plates follow the names in William Harvey's unillustrated Manual of British Algae (1841), and she labeled each plate in her own hand. The book was distributed in parts to selected recipients between 1843 and 1853. The Natural History Museum's volumes have 411 plates each. There are thought to be only 20 known copies of the book, 15 of which are substantially complete.",
      "For most of the 1800s, women faced limits on working in science as a profession. Botany, however, was a subject that was accessible to all. Cyanotypes were also a much cheaper way to make printed images than the then-new photography.",
      "For a long time, architects used the same process to copy their line drawings as blueprints. The Metropolitan Museum of Art describes Atkins's book as uniting rational science with art."
    ],
    "sources": [
      {
        "label": "Natural History Museum — Anna Atkins's cyanotypes: The first book of photographs",
        "url": "https://www.nhm.ac.uk/discover/anna-atkins-cyanotypes-the-first-book-of-photographs"
      },
      {
        "label": "The Met — Anna Atkins, Photographs of British Algae: Cyanotype Impressions",
        "url": "https://www.metmuseum.org/art/collection/search/286656"
      },
      {
        "label": "V&A Blog — A blueprint for the future: Cyanotypes by Anna Atkins",
        "url": "https://www.vam.ac.uk/blog/caring-for-our-collections/a-blueprint-for-the-future-cyanotypes-by-anna-atkins"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 345",
      "placement": "idea",
      "alt": "Schematic, not to scale. Two sheets of cyanotype paper side by side. Left, in sunlight: a seaweed specimen, drawn solid, lies directly on paper coated with iron salts, with the Sun shining on both for 10 to 40 minutes. Right, after washing in water: the paper the light reached is Prussian blue, shown as hatching, and the shape the alga covered is left white, a white negative of the specimen.",
      "caption": "Where sunlight reaches the iron-salt paper, it turns Prussian blue. After a wash in water, the shape the alga covered stays white. Schematic, not to scale.",
      "shapes": [
        {
          "el": "circle",
          "cx": 150,
          "cy": 96,
          "r": 12,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 168,
          "y1": 96,
          "x2": 176,
          "y2": 96,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 162.7,
          "y1": 108.7,
          "x2": 168.4,
          "y2": 114.4,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 150,
          "y1": 114,
          "x2": 150,
          "y2": 122,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 137.3,
          "y1": 108.7,
          "x2": 131.6,
          "y2": 114.4,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 132,
          "y1": 96,
          "x2": 124,
          "y2": 96,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 137.3,
          "y1": 83.3,
          "x2": 131.6,
          "y2": 77.6,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 150,
          "y1": 78,
          "x2": 150,
          "y2": 70,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 162.7,
          "y1": 83.3,
          "x2": 168.4,
          "y2": 77.6,
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 20,
          "y": 130,
          "width": 165,
          "height": 180,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 215,
          "y": 130,
          "width": 165,
          "height": 180,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 100,
          "y": 162,
          "width": 4,
          "height": 120,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 78,
          "y": 191,
          "width": 24,
          "height": 3,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 102,
          "y": 207,
          "width": 24,
          "height": 3,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 78,
          "y": 231,
          "width": 24,
          "height": 3,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 102,
          "y": 251,
          "width": 24,
          "height": 3,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 82,
          "y": 271,
          "width": 20,
          "height": 3,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 102,
          "cy": 160,
          "rx": 10,
          "ry": 16,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 78,
          "cy": 192,
          "rx": 16,
          "ry": 9,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 126,
          "cy": 208,
          "rx": 16,
          "ry": 9,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 78,
          "cy": 232,
          "rx": 16,
          "ry": 9,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 126,
          "cy": 252,
          "rx": 16,
          "ry": 9,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 82,
          "cy": 272,
          "rx": 13,
          "ry": 8,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 297,
          "cy": 160,
          "rx": 10,
          "ry": 16,
          "tone": "muted"
        },
        {
          "el": "ellipse",
          "cx": 273,
          "cy": 192,
          "rx": 16,
          "ry": 9,
          "tone": "muted"
        },
        {
          "el": "ellipse",
          "cx": 321,
          "cy": 208,
          "rx": 16,
          "ry": 9,
          "tone": "muted"
        },
        {
          "el": "ellipse",
          "cx": 273,
          "cy": 232,
          "rx": 16,
          "ry": 9,
          "tone": "muted"
        },
        {
          "el": "ellipse",
          "cx": 321,
          "cy": 252,
          "rx": 16,
          "ry": 9,
          "tone": "muted"
        },
        {
          "el": "ellipse",
          "cx": 277,
          "cy": 272,
          "rx": 13,
          "ry": 8,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 295,
          "y": 162,
          "width": 4,
          "height": 120,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 273,
          "y": 191,
          "width": 24,
          "height": 3,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 297,
          "y": 207,
          "width": 24,
          "height": 3,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 273,
          "y": 231,
          "width": 24,
          "height": 3,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 297,
          "y": 251,
          "width": 24,
          "height": 3,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 277,
          "y": 271,
          "width": 20,
          "height": 3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 135,
          "x2": 377,
          "y2": 135,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 140,
          "x2": 377,
          "y2": 140,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 145,
          "x2": 290.4,
          "y2": 145,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 303.6,
          "y1": 145,
          "x2": 377,
          "y2": 145,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 150,
          "x2": 287,
          "y2": 150,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 307,
          "y1": 150,
          "x2": 377,
          "y2": 150,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 155,
          "x2": 285.5,
          "y2": 155,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 308.5,
          "y1": 155,
          "x2": 377,
          "y2": 155,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 160,
          "x2": 285,
          "y2": 160,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 309,
          "y1": 160,
          "x2": 377,
          "y2": 160,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 165,
          "x2": 285.5,
          "y2": 165,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 308.5,
          "y1": 165,
          "x2": 377,
          "y2": 165,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 170,
          "x2": 287,
          "y2": 170,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 307,
          "y1": 170,
          "x2": 377,
          "y2": 170,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 175,
          "x2": 290.4,
          "y2": 175,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 303.6,
          "y1": 175,
          "x2": 377,
          "y2": 175,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 180,
          "x2": 293,
          "y2": 180,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 180,
          "x2": 377,
          "y2": 180,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 185,
          "x2": 259.1,
          "y2": 185,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 286.9,
          "y1": 185,
          "x2": 293,
          "y2": 185,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 185,
          "x2": 377,
          "y2": 185,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 190,
          "x2": 255.3,
          "y2": 190,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 190,
          "x2": 377,
          "y2": 190,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 195,
          "x2": 255.7,
          "y2": 195,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 195,
          "x2": 377,
          "y2": 195,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 200,
          "x2": 260.6,
          "y2": 200,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 285.4,
          "y1": 200,
          "x2": 293,
          "y2": 200,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 200,
          "x2": 308.6,
          "y2": 200,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 333.4,
          "y1": 200,
          "x2": 377,
          "y2": 200,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 205,
          "x2": 293,
          "y2": 205,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 338.3,
          "y1": 205,
          "x2": 377,
          "y2": 205,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 210,
          "x2": 293,
          "y2": 210,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 338.7,
          "y1": 210,
          "x2": 377,
          "y2": 210,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 215,
          "x2": 293,
          "y2": 215,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 215,
          "x2": 307.1,
          "y2": 215,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 334.9,
          "y1": 215,
          "x2": 377,
          "y2": 215,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 220,
          "x2": 293,
          "y2": 220,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 220,
          "x2": 377,
          "y2": 220,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 225,
          "x2": 259.1,
          "y2": 225,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 286.9,
          "y1": 225,
          "x2": 293,
          "y2": 225,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 225,
          "x2": 377,
          "y2": 225,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 230,
          "x2": 255.3,
          "y2": 230,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 230,
          "x2": 377,
          "y2": 230,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 235,
          "x2": 255.7,
          "y2": 235,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 235,
          "x2": 377,
          "y2": 235,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 240,
          "x2": 260.6,
          "y2": 240,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 285.4,
          "y1": 240,
          "x2": 293,
          "y2": 240,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 240,
          "x2": 377,
          "y2": 240,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 245,
          "x2": 293,
          "y2": 245,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 245,
          "x2": 307.1,
          "y2": 245,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 334.9,
          "y1": 245,
          "x2": 377,
          "y2": 245,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 250,
          "x2": 293,
          "y2": 250,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 338.7,
          "y1": 250,
          "x2": 377,
          "y2": 250,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 255,
          "x2": 293,
          "y2": 255,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 338.3,
          "y1": 255,
          "x2": 377,
          "y2": 255,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 260,
          "x2": 293,
          "y2": 260,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 260,
          "x2": 308.6,
          "y2": 260,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 333.4,
          "y1": 260,
          "x2": 377,
          "y2": 260,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 265,
          "x2": 266.3,
          "y2": 265,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 287.7,
          "y1": 265,
          "x2": 293,
          "y2": 265,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 265,
          "x2": 377,
          "y2": 265,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 270,
          "x2": 262.3,
          "y2": 270,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 270,
          "x2": 377,
          "y2": 270,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 275,
          "x2": 262.7,
          "y2": 275,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 275,
          "x2": 377,
          "y2": 275,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 280,
          "x2": 268,
          "y2": 280,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 286,
          "y1": 280,
          "x2": 293,
          "y2": 280,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 301,
          "y1": 280,
          "x2": 377,
          "y2": 280,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 285,
          "x2": 377,
          "y2": 285,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 290,
          "x2": 377,
          "y2": 290,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 295,
          "x2": 377,
          "y2": 295,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 300,
          "x2": 377,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 218,
          "y1": 305,
          "x2": 377,
          "y2": 305,
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 40,
          "text": "1. In sunlight"
        },
        {
          "x": 20,
          "y": 62,
          "text": "on iron-salt paper",
          "note": true
        },
        {
          "x": 380,
          "y": 40,
          "text": "2. Washed in water",
          "anchor": "end"
        },
        {
          "x": 380,
          "y": 62,
          "text": "white shape on blue",
          "note": true,
          "anchor": "end"
        },
        {
          "x": 20,
          "y": 334,
          "text": "10 to 40 minutes",
          "note": true
        },
        {
          "x": 380,
          "y": 334,
          "text": "hatching = blue",
          "note": true,
          "anchor": "end"
        }
      ]
    },
    "recall": {
      "prompt": "What made the background of Anna Atkins's algae prints blue?",
      "reveal": "Her paper was coated with a light-sensitive solution made with iron salts. Daylight produced an insoluble Prussian blue image, and washing in water left each specimen as a white negative."
    }
  },
  {
    "id": "rainbow-angle",
    "category": "Science & Nature",
    "title": "Why a rainbow sits at one angle",
    "question": "Why does a primary rainbow sit {about 42 degrees from your head's shadow?}",
    "tease": "A primary rainbow forms around the shadow of your head, about 42 degrees out.",
    "hook": "You need the sun to your back and the rain in front of you. The rainbow forms a circular arc around the anti-solar point, located at the shadow of your head.",
    "core": [
      "Inside a raindrop, the light path involves refraction and a single reflection. Of all the rays that can enter the raindrop, one has the smallest angle of deviation. Rays near this minimum-deviation path form a concentrated, strong beam about 42° from the anti-solar point.",
      "The colors run from blue along the inner portion of the bow to red on the outside edge. The primary rainbow forms between about 40° and 42° from the anti-solar point. With the sun more than 42° up, the whole rainbow circle is below the horizon. Near sunset, the bow can make a complete half-circle, its highest point standing 42° above the horizon."
    ],
    "deep": [
      "Seen from the observer, the anti-solar point is the spot on the celestial sphere exactly opposite the Sun. It is 180° away from the Sun. While the Sun is up, this point lies below the horizon; once the Sun has set, it rises above it.",
      "The secondary rainbow involves two reflections inside the falling droplets. It sits roughly 10° farther from the anti-solar point than the primary bow, is about double its width, and shows its colors in the opposite order.",
      "Between the two bows, the sky should look slightly darker than it does just beyond the secondary bow. This dark region is called Alexander's dark band. The name honors Alexander of Aphrodisias, the earliest person known to have commented on it. He was the head of the Lyceum from 198 to 211 A.D."
    ],
    "sources": [
      {
        "label": "National Weather Service, Flagstaff — rainbow explainer",
        "url": "https://www.weather.gov/fgz/Rainbow"
      },
      {
        "label": "HyperPhysics, Georgia State University — Primary and Secondary Rainbows",
        "url": "https://hyperphysics.gsu.edu/hbase/atmos/rbowpri.html"
      },
      {
        "label": "Paris Observatory, An Etymological Dictionary of Astronomy and Astrophysics — antisolar point",
        "url": "https://dictionary.obspm.fr/terms/antisolar-point/"
      },
      {
        "label": "American Meteorological Society, Glossary of Meteorology — Alexander's dark band",
        "url": "https://glossary.ametsoc.org/wiki/Alexander%27s_dark_band"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 320",
      "placement": "idea",
      "alt": "Simplified view looking away from a low sun, toward rain. The horizon runs across the picture, and just below it, at the shadow of the viewer's head, is the anti-solar point. The drawing shows the right half of each bow. The primary rainbow is an arc centred on that point, about 40° to 42° out, with red on its outside edge and blue on its inside. About 10° further out is a wider secondary bow with its colors reversed. The band of sky between the two bows is Alexander's dark band.",
      "caption": "Looking away from a low sun; right half of each bow shown. Each bow is part of a circle around the anti-solar point; below the horizon, the rest of the circle is hidden. Simplified: angles approximate, colors not shown.",
      "shapes": [
        {
          "el": "line",
          "x1": 10,
          "y1": 230,
          "x2": 390,
          "y2": 230,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 40,104.2 A 145.8 145.8 0 0 1 184.4,230",
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M 40,115 A 135 135 0 0 1 173.5,230",
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M 40,136.6 A 113.4 113.4 0 0 1 151.6,230",
          "tone": "accent"
        },
        {
          "el": "path",
          "d": "M 40,142 A 108 108 0 0 1 146.1,230",
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 40,
          "y1": 250,
          "x2": 96.7,
          "y2": 151.8,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "circle",
          "cx": 40,
          "cy": 250,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "line",
          "x1": 192,
          "y1": 40,
          "x2": 88,
          "y2": 118.1,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 192,
          "y1": 122,
          "x2": 127.8,
          "y2": 162.2,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 192,
          "y1": 180,
          "x2": 135.9,
          "y2": 194.7,
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 198,
          "y": 44,
          "text": "Secondary bow"
        },
        {
          "x": 198,
          "y": 66,
          "text": "about 10° further out",
          "note": true
        },
        {
          "x": 198,
          "y": 88,
          "text": "colors reversed",
          "note": true
        },
        {
          "x": 198,
          "y": 122,
          "text": "Alexander's",
          "note": true
        },
        {
          "x": 198,
          "y": 144,
          "text": "dark band",
          "note": true
        },
        {
          "x": 198,
          "y": 178,
          "text": "Primary bow, 40°–42°"
        },
        {
          "x": 198,
          "y": 200,
          "text": "red outside,",
          "note": true
        },
        {
          "x": 198,
          "y": 222,
          "text": "blue inside",
          "note": true
        },
        {
          "x": 84,
          "y": 212,
          "text": "≈ 42°",
          "note": true
        },
        {
          "x": 390,
          "y": 254,
          "text": "Horizon",
          "anchor": "end",
          "note": true
        },
        {
          "x": 20,
          "y": 284,
          "text": "Anti-solar point"
        },
        {
          "x": 20,
          "y": 306,
          "text": "the shadow of your head",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why can't you see a rainbow when the sun is high in the sky?",
      "reveal": "The primary rainbow forms about 42° from the anti-solar point, at the shadow of your head. With the sun more than 42° up, the whole rainbow circle is below the horizon."
    }
  },
  {
    "id": "gas-filled-bulb",
    "category": "Engineering & Technology",
    "title": "Why light bulbs were filled with gas",
    "question": "Why were light bulbs {filled with gas?}",
    "tease": "Tungsten bulbs would blacken as evaporated tungsten coated the inside of the bulb. Irving Langmuir's fix was to add gas and coil the filament.",
    "hook": "General Electric's new tungsten filament light bulbs had a problem: the lamps would blacken or grow dim as the inside of the bulb became coated with evaporated tungsten.",
    "core": [
      "An incandescent bulb's filament produces light when heated by an electrical current. Since the 1830s, scientists working on the lamp had tinkered with the filament and with the bulb's atmosphere: whether air is vacuumed out of the bulb or it is filled with an inert gas to prevent the filament from oxidizing and burning out.",
      "Irving Langmuir, a researcher at General Electric, found that the presence of nitrogen slowed the evaporation process. He suggested filling the bulbs with nitrogen, and later argon, and twisting the filament into a spiral form to inhibit the vaporization of tungsten."
    ],
    "deep": [
      "Langmuir's investigations of the hot tungsten filament also showed that thin filaments radiated heat faster than thick filaments, while coiled tungsten wire radiated heat as if it were a solid rod.",
      "The U.S. Department of Energy says that in 1913, Irving Langmuir figured out that placing an inert gas like nitrogen inside the bulb doubled its efficiency. His improved device was patented on April 18, 1916. The American Physical Society writes that it soon made the Nernst lamp and others like it virtually obsolete, and is the basis for the design still used today.",
      "Langmuir was awarded the Nobel Prize in chemistry in 1932, the first nonacademic chemist to be so honored. By the 1950s, researchers had only figured out how to convert about 10 percent of the energy the incandescent bulb used into light, and began to focus on other lighting solutions."
    ],
    "sources": [
      {
        "label": "APS News — This Month in Physics History: April 18, 1916: Langmuir Patents the Incandescent Lamp",
        "url": "https://www.aps.org/apsnews/2003/04/this-month-in-physics-history"
      },
      {
        "label": "U.S. Department of Energy — The History of the Light Bulb",
        "url": "https://www.energy.gov/articles/history-light-bulb"
      }
    ],
    "recall": {
      "prompt": "What two changes did Irving Langmuir suggest to stop tungsten bulbs from blackening?",
      "reveal": "Filling the bulbs with nitrogen, and later argon, and twisting the filament into a spiral form to inhibit the vaporization of tungsten."
    }
  },
  {
    "id": "thunder-rumble",
    "category": "Science & Nature",
    "title": "Why thunder rolls instead of snapping",
    "question": "Why does thunder {rumble instead of just snapping?}",
    "tease": "A nearby lightning strike sounds like a sharp crack. Then the sound rolls on as a continuous rumble.",
    "hook": "Thunder is the acoustic shock wave resulting from the extreme heat generated by a lightning flash. Close by, it sounds like a loud bang, crack or snap. Then it rolls into a rumble.",
    "core": [
      "Lightning can be as hot as 54,000°F (30,000°C), and it heats the air around its channel to that temperature in a fraction of a second. The heated air swells so abruptly that it squeezes the air ahead into a shock front, much like a sonic boom.",
      "Every section of a lightning channel makes its own shock wave. With a nearby strike, the thunder's duration is very short. Then shock waves from more distant points along the bolt arrive, and the combination gives thunder its continuous rumble."
    ],
    "deep": [
      "NOAA's National Severe Storms Laboratory describes the same process in more detail. The air in the channel is heated to above 50,000°F in only a few millionths of a second. That air has no time to expand, so it is at very high pressure. It then expands outward, compressing the air around it. The disturbance is a shock wave for the first 10 yards, after which it becomes an ordinary sound wave.",
      "Each point along the channel produces its own shock wave and sound wave, so what you hear as thunder is an accumulation of many sound waves.",
      "Temperature matters too. Sound waves move faster in warm air than in cool air. Typically, air temperature decreases with height, and thunder will normally have an audible range of up to 10 miles (16 km). When the air temperature instead increases with height, called an inversion, sound waves are refracted, bent back toward the earth. This is more common in winter, when thunderstorms develop in warm air above a cooler surface air mass."
    ],
    "sources": [
      {
        "label": "National Weather Service JetStream — The Sound of Thunder",
        "url": "https://www.weather.gov/source/zhu/ZHU_Training_Page/lightning_stuff/lightning2/thunder.html"
      },
      {
        "label": "NOAA National Severe Storms Laboratory — Severe Weather 101: Lightning FAQ",
        "url": "https://nssl.noaa.gov/education/svrwx101/lightning/faq"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 330",
      "alt": "A cloud with a jagged lightning bolt running down to the ground on the left, and a listener standing on the ground on the right. Three dots mark points along the bolt, each with a dashed sound path to the listener. The lowest point is nearest, and its sound arrives first, marked 1st; the middle point is farther, 2nd; the highest point is farthest, 3rd. Together these arrivals make the rumble. Simplified and not to scale.",
      "caption": "Only three points along the bolt are shown. Sound from the nearest point reaches the listener first; waves from farther points arrive later, and together they make the rumble. Simplified and not to scale.",
      "shapes": [
        {
          "el": "path",
          "d": "M 20,60 C 8,42 32,22 55,32 C 66,12 104,12 115,32 C 136,24 162,40 150,60 Z",
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "85,60 70,100 95,130 75,175 100,210 80,250 95,300",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 300,
          "x2": 390,
          "y2": 300,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 70,
          "cy": 100,
          "r": 4,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 75,
          "cy": 175,
          "r": 4,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 80,
          "cy": 250,
          "r": 4,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 74,
          "y1": 103,
          "x2": 342,
          "y2": 268,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 79,
          "y1": 177,
          "x2": 342,
          "y2": 270,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 84,
          "y1": 251,
          "x2": 342,
          "y2": 271,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "circle",
          "cx": 350,
          "cy": 268,
          "r": 6,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 350,
          "y1": 274,
          "x2": 350,
          "y2": 299,
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 62,
          "y": 106,
          "text": "3rd",
          "anchor": "end",
          "note": true
        },
        {
          "x": 66,
          "y": 181,
          "text": "2nd",
          "anchor": "end",
          "note": true
        },
        {
          "x": 70,
          "y": 256,
          "text": "1st",
          "anchor": "end",
          "note": true
        },
        {
          "x": 160,
          "y": 40,
          "text": "Lightning channel"
        },
        {
          "x": 160,
          "y": 62,
          "text": "a shock wave forms",
          "note": true
        },
        {
          "x": 160,
          "y": 84,
          "text": "at each point",
          "note": true
        },
        {
          "x": 160,
          "y": 114,
          "text": "1st, 2nd, 3rd"
        },
        {
          "x": 160,
          "y": 136,
          "text": "order the sound arrives",
          "note": true
        },
        {
          "x": 390,
          "y": 322,
          "text": "Listener",
          "anchor": "end"
        }
      ]
    },
    "recall": {
      "prompt": "Why does thunder become a long rumble rather than a single crack?",
      "reveal": "A shock wave forms at each point along the lightning bolt. Waves from more distant parts of the bolt arrive later, and together they make the continuous rumble."
    }
  },
  {
    "id": "mezzotint",
    "category": "Arts & Culture",
    "title": "A print that begins as solid black",
    "question": "How does a mezzotint {make a picture without lines?}",
    "tease": "A roughened mezzotint plate first prints solid black. The artist then smooths parts of it so they hold less ink and print lighter.",
    "hook": "A mezzotint builds its image from shifting tones of light and dark rather than from lines. The work starts from a copperplate that would print solid black.",
    "core": [
      "First, the artist or an assistant roughens the copperplate all over with a rocker, a broad, curved tool with a toothed edge, made just for mezzotint. Printed at this point, the plate would give a solid, velvety black.",
      "Next, the artist takes a scraper and a burnisher to chosen parts of the burr, flattening them so they catch less ink or none. Smoother and more polished areas hold less ink, so they appear lighter in the print. The name comes from the Italian mezzo (“half”) and tinta (“tone”): a mezzotint presents halftones."
    ],
    "deep": [
      "Mezzotint is a kind of intaglio print. Moved rhythmically and repeatedly across the plate, the rocker yields an overall texture, or burr, that will catch the ink. To print it, the artist or a specialist printer inks the plate and runs it through an intaglio press with a sheet of damp paper.",
      "Mezzotint first appeared in Amsterdam, then a center of printmaking, in the second quarter of the 1600s. Two amateur artists, Ludwig von Siegen, a German lieutenant-colonel, and Rupert of the Rhine, an exiled Bohemian prince, seem to have found it independently at almost the same time.",
      "Mezzotints found a notably appreciative audience in London, where the technique had a golden age in the middle and later years of the eighteenth century. Its main use was to reproduce oil paintings as prints. But a plate’s roughened surface deteriorates rapidly from repeated printing, so each plate gives only a small number of truly first-rate impressions."
    ],
    "sources": [
      {
        "label": "The Metropolitan Museum of Art — The Printed Image in the West: Mezzotint",
        "url": "https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint"
      },
      {
        "label": "Victoria and Albert Museum — What is print?",
        "url": "https://www.vam.ac.uk/articles/what-is-print"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 362",
      "placement": "idea",
      "alt": "Schematic, not to scale; the burr is enlarged. Two cross-sections of the same mezzotint copperplate, each with a strip below it showing how it prints. Top: after rocking, the whole surface is a rough, jagged burr, and the strip below is solid black. Bottom: after scraping and burnishing, the left third keeps its full burr and prints dark, the middle third is partly smoothed and prints a half-tone, and the right third is smoothed flat and prints light.",
      "caption": "Rocked all over, the plate would print solid black. The more a passage is scraped and burnished smooth, the less ink it holds and the lighter it prints. Schematic; burr enlarged, not to scale.",
      "shapes": [
        {
          "el": "rect",
          "x": 20,
          "y": 110,
          "width": 250,
          "height": 26,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "20,100 24.0,110 28.0,100 32.0,110 36.0,100 40.0,110 44.0,100 48.0,110 52.0,100 56.0,110 60.0,100 64.0,110 68.0,100 72.0,110 76.0,100 80.0,110 84.0,100 88.0,110 92.0,100 96.0,110 100.0,100 104.0,110 108.0,100 112.0,110 116.0,100 120.0,110 124.0,100 128.0,110 132.0,100 136.0,110 140.0,100 144.0,110 148.0,100 152.0,110 156.0,100 160.0,110 164.0,100 168.0,110 172.0,100 176.0,110 180.0,100 184.0,110 188.0,100 192.0,110 196.0,100 200.0,110 204.0,100 208.0,110 212.0,100 216.0,110 220.0,100 224.0,110 228.0,100 232.0,110 236.0,100 240.0,110 244.0,100 248.0,110 252.0,100 256.0,110 260.0,100 264.0,110 268.0,100",
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 20,
          "y": 146,
          "width": 250,
          "height": 16,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 20,
          "y": 274,
          "width": 250,
          "height": 26,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "20,264.0 24.0,274.0 28.0,264.0 32.0,274.0 36.0,264.0 40.0,274.0 44.0,264.0 48.0,274.0 52.0,264.0 56.0,274.0 60.0,264.0 64.0,274.0 68.0,264.0 72.0,274.0 76.0,264.0 80.0,274.0 84.0,264.0 88.0,274.0 92.0,264.0 96.0,274.0 100.0,264.0 104.0,274.0",
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "104,270.0 108.0,274.0 112.0,270.0 116.0,274.0 120.0,270.0 124.0,274.0 128.0,270.0 132.0,274.0 136.0,270.0 140.0,274.0 144.0,270.0 148.0,274.0 152.0,270.0 156.0,274.0 160.0,270.0 164.0,274.0 168.0,270.0 172.0,274.0 176.0,270.0 180.0,274.0 184.0,270.0",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 186,
          "y1": 274,
          "x2": 270,
          "y2": 274,
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 20,
          "y": 310,
          "width": 83,
          "height": 16,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "rect",
          "x": 103,
          "y": 310,
          "width": 84,
          "height": 16,
          "tone": "muted",
          "fill": true
        },
        {
          "el": "rect",
          "x": 187,
          "y": 310,
          "width": 83,
          "height": 16,
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 40,
          "text": "1. Rocked all over"
        },
        {
          "x": 20,
          "y": 62,
          "text": "a rough burr everywhere",
          "note": true
        },
        {
          "x": 280,
          "y": 129,
          "text": "plate",
          "note": true
        },
        {
          "x": 280,
          "y": 160,
          "text": "print",
          "note": true
        },
        {
          "x": 145,
          "y": 184,
          "text": "prints solid black",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 20,
          "y": 226,
          "text": "2. Scraped and burnished"
        },
        {
          "x": 20,
          "y": 248,
          "text": "smoothed in places",
          "note": true
        },
        {
          "x": 280,
          "y": 293,
          "text": "plate",
          "note": true
        },
        {
          "x": 280,
          "y": 324,
          "text": "print",
          "note": true
        },
        {
          "x": 61,
          "y": 348,
          "text": "dark",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 145,
          "y": 348,
          "text": "half-tone",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 229,
          "y": 348,
          "text": "light",
          "note": true,
          "anchor": "middle"
        }
      ]
    },
    "recall": {
      "prompt": "Why do the smoothed parts of a mezzotint plate print lighter?",
      "reveal": "Smoother and more polished areas hold less ink, so they appear lighter in the print."
    }
  },
  {
    "id": "khipu-cords",
    "category": "History & Society",
    "title": "Records kept in knotted string",
    "question": "How did the Inca {keep records without an alphabet?}",
    "tease": "The Inca kept their records on colored cords. A knot's meaning came from its kind and its place on the cord, with numbers written in base ten.",
    "hook": "The Inca had no alphabet. In its place, they tied knots in colored cords, and those cords kept count of censuses and of the tribute communities sent to Cuzco.",
    "core": [
      "Harvard Library describes the quipu (khipu in Quechua) as a way of keeping information that Incan and Andean mountain peoples used for centuries. By the 9th century at the latest, they were using the cords for numerical records, such as farmstock, debts, and taxes owed or paid.",
      "Each quipu has a main strand at the top with colored cords hanging down from it. A knot's meaning depended on its kind and its position, and numbers followed a base-ten system. With these cords, the empire tallied censuses and the tribute that distant communities sent to the capital, Cuzco."
    ],
    "deep": [
      "The cords were made of cotton or animal fiber and dyed many colors. In Incan quipus, knots tied at intervals along a cord marked decimal places. Specialists known as khipu kamayuq, or Quipucamayoc, both made the cords and read them.",
      "An NEH article calls quipus essential tools for the empire's officials and clerks, a record-keeping language of the state. Anthropologist Gary Urton and others think some quipus may hold even more complex codes.",
      "During Spanish colonization of the Incan and Andean homelands in the mid-1500s, thousands of quipus were destroyed. Only a handful of quipu readings were written down by the Spanish. Scholars still debate whether quipus recorded only numbers. Many have never been translated, and some may have told stories or preserved history. Urton calls the hoped-for key a “Rosetta quipu,” and the search for one continues."
    ],
    "sources": [
      {
        "label": "Harvard Library — Long Before the W-2, There Was the Quipu: Accounting Systems of Incan and Andean Peoples",
        "url": "https://library.harvard.edu/about/news/2023-04-12/long-w-2-there-was-quipu-accounting-systems-incan-and-andean-peoples"
      },
      {
        "label": "National Endowment for the Humanities — Quipus, The Inca Language of Knots",
        "url": "https://www.neh.gov/project/quipus-inca-language-knots"
      },
      {
        "label": "Smarthistory (Kylie E. Quave) — The Inka khipu",
        "url": "https://smarthistory.org/?p=62478"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 350",
      "placement": "idea",
      "alt": "Schematic quipu, not to scale. A main cord runs across the top, and pendant cords hang straight down from it, drawn in different tones to stand for different colors. One highlighted cord carries three rows of knots. In the highest row, one single knot stands for 100. In the middle row, a cluster of three single knots stands for 30. In the lowest row, farthest from the main cord, one long knot of five turns stands for 5. Read together, the cord records 135. The other cords are drawn without knots.",
      "caption": "On a numerical quipu, rows of knots on a pendant cord follow base ten, and the lowest row, farthest from the main cord, holds the ones. Schematic, not to scale.",
      "shapes": [
        {
          "el": "line",
          "x1": 20,
          "y1": 40,
          "x2": 380,
          "y2": 40,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 43,
          "x2": 380,
          "y2": 43,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 40,
          "y1": 43,
          "x2": 40,
          "y2": 290,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 80,
          "y1": 43,
          "x2": 80,
          "y2": 300,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 320,
          "y1": 43,
          "x2": 320,
          "y2": 290,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 345,
          "y1": 43,
          "x2": 345,
          "y2": 290,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 370,
          "y1": 43,
          "x2": 370,
          "y2": 290,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 80,
          "cy": 100,
          "r": 6,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 80,
          "cy": 158,
          "r": 6,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 80,
          "cy": 172,
          "r": 6,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 80,
          "cy": 186,
          "r": 6,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 80,
          "cy": 245,
          "rx": 7,
          "ry": 22,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 74.4,
          "y1": 232,
          "x2": 85.6,
          "y2": 232,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 73.1,
          "y1": 241,
          "x2": 86.9,
          "y2": 241,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 73.2,
          "y1": 250,
          "x2": 86.8,
          "y2": 250,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 74.6,
          "y1": 259,
          "x2": 85.4,
          "y2": 259,
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 28,
          "text": "main cord",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 66,
          "text": "colored pendant cords",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 100,
          "y": 105,
          "text": "100s row: 1 knot = 100"
        },
        {
          "x": 100,
          "y": 177,
          "text": "10s row: 3 knots = 30"
        },
        {
          "x": 100,
          "y": 250,
          "text": "1s row: long knot = 5"
        },
        {
          "x": 100,
          "y": 272,
          "text": "(five turns)",
          "note": true
        },
        {
          "x": 60,
          "y": 330,
          "text": "this cord reads 135"
        }
      ]
    },
    "recall": {
      "prompt": "What two things about a knot let a quipu encode information?",
      "reveal": "Its kind and where it sat on the cord. Read together, they could record numbers in a base-ten system."
    }
  },
  {
    "id": "ocean-blue",
    "category": "Science & Nature",
    "title": "A blue the sea makes itself",
    "question": "Why does the ocean {stay blue beneath the surface?}",
    "tease": "The sea's surface can mirror the sky. Dive below it, where the water is no longer reflecting the sky, and the blue is still there.",
    "hook": "The sea's surface does reflect the sky, and it can turn gray in a storm or pink at sunrise. Below the surface, that explanation fails, yet the blue remains.",
    "core": [
      "The color comes from the water itself. Sunlight holds the whole range of visible colors, and each has its own wavelength. Red light's waves are long, while blue and violet have the shortest of all.",
      "Water acts as a filter on that mixture. It absorbs the longest wavelengths first, so most red and orange light is gone once you are more than a few meters down. Yellow and green disappear next. Blue and violet reach the deepest, and particles in the water scatter them, so the water itself seems to be blue."
    ],
    "deep": [
      "Not all seawater looks blue. Silt and sand, washed in from land or lifted off the seafloor by waves, send back more of the longer wavelengths and tint the water brown. Where phytoplankton are plentiful, the sea can look green or even red. These tiny algae carry molecules such as chlorophyll, which absorb some wavelengths and reflect others.",
      "Clear shallows often look turquoise, because light gets all the way to the bottom and bounces off the sand. Where the water is very shallow, some green light is left too, giving the blue-green seen around islands and reefs.",
      "Farther down, the light itself runs out. NOAA says hardly any gets past 656 feet (200 meters), and none goes beyond 3,280 feet (1,000 meters). Many deep-sea creatures are black or red. A red surface absorbs blue light, so in the faint light from above, these animals are effectively invisible."
    ],
    "sources": [
      {
        "label": "Woods Hole Oceanographic Institution — Why is the ocean blue?",
        "url": "https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-the-ocean-blue/"
      },
      {
        "label": "NOAA National Ocean Service — Why is the ocean blue?",
        "url": "https://oceanservice.noaa.gov/facts/oceanblue.html"
      }
    ],
    "recall": {
      "prompt": "Why does the ocean still look blue when you are underwater?",
      "reveal": "Water absorbs the longest wavelengths first, so red and orange fade near the surface. Blue light reaches deeper and is scattered by particles, so the water itself seems blue."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "placement": "idea",
      "alt": "Not to scale. Sunlight enters the sea at the surface. Three downward arrows of different lengths show how far colors of light travel: red and orange stop first, mostly gone a few meters down; yellow and green go next; blue and violet reach deepest. A dashed line far below marks 200 meters, past which hardly any light penetrates.",
      "caption": "Water absorbs the longest wavelengths first, so blue and violet light reach deepest. Depths not to scale.",
      "shapes": [
        {
          "el": "path",
          "d": "M 20,60 Q 42.5,52 65,60 T 110,60 T 155,60 T 200,60 T 245,60 T 290,60 T 335,60 T 380,60",
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 250,
          "y1": 66,
          "x2": 250,
          "y2": 110,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "244,101 250,110 256,101",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 310,
          "y1": 66,
          "x2": 310,
          "y2": 185,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "304,176 310,185 316,176",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 370,
          "y1": 66,
          "x2": 370,
          "y2": 304,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "364,295 370,304 376,295",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 312,
          "x2": 380,
          "y2": 312,
          "tone": "muted",
          "dash": true
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 38,
          "text": "sunlight"
        },
        {
          "x": 380,
          "y": 38,
          "text": "sea surface",
          "anchor": "end"
        },
        {
          "x": 238,
          "y": 106,
          "text": "red, orange",
          "anchor": "end"
        },
        {
          "x": 238,
          "y": 128,
          "text": "mostly gone",
          "anchor": "end",
          "note": true
        },
        {
          "x": 238,
          "y": 150,
          "text": "a few meters down",
          "anchor": "end",
          "note": true
        },
        {
          "x": 298,
          "y": 181,
          "text": "yellow, green",
          "anchor": "end"
        },
        {
          "x": 298,
          "y": 203,
          "text": "next to go",
          "anchor": "end",
          "note": true
        },
        {
          "x": 358,
          "y": 258,
          "text": "blue, violet",
          "anchor": "end"
        },
        {
          "x": 358,
          "y": 280,
          "text": "reach deepest",
          "anchor": "end",
          "note": true
        },
        {
          "x": 380,
          "y": 338,
          "text": "200 m: hardly any light below",
          "anchor": "end",
          "note": true
        }
      ]
    }
  },
  {
    "id": "seurat-dots",
    "category": "Arts & Culture",
    "title": "Colors meant to mix in the eye",
    "question": "Why did Seurat paint {in separate dots of color?}",
    "tease": "Up close, Seurat's La Grande Jatte breaks into dots and dashes of color. He and his circle believed the eye, not the palette, should do the mixing.",
    "hook": "Stand close to Georges Seurat's A Sunday on La Grande Jatte—1884 and its figures come apart into dots and dashes, with complementary colors placed next to one another.",
    "core": [
      "Seurat set the example for a circle of painters known as the Neo-Impressionists. They gave up the spontaneity of Impressionism for a measured way of painting based on science and optics. Writers on color theory, among them Charles Henry and Eugène Chevreul, encouraged them. The painters came to believe that separate, interwoven touches of pigment would look more vibrant to a viewer than colors blended beforehand on a palette.",
      "The approach was known as mélange optique, or optical mixture. The painters felt that such careful work would make light seem to shimmer on the canvas. Two terms came into use: Divisionism, for separating color into individual strokes, and Pointillism, for applying precise dots."
    ],
    "deep": [
      "The critic Félix Fénéon first used the name Neo-Impressionism in Paris in 1886, at the eighth and final Impressionist exhibition. He was describing paintings by Seurat, Paul Signac, Camille Pissarro and Camille's son Lucien. The Met calls La Grande Jatte a virtual manifesto for the technique.",
      "The painting is about ten feet wide. Seurat prepared for it with many smaller sketches, painted and drawn, and several larger canvases. Two years after starting, he went back to it, building up the silhouettes of some figures and putting in new ones. The Art Institute of Chicago dates the work 1884–86 and its added border 1888–89.",
      "Seurat died early, in 1891, and Signac took up the cause. Signac said the separated elements would come back together as brilliantly colored lights. Others borrowed the method later. In the early twentieth century, Fauve artists turned to it for purity of color, and the abstract painters Mondrian and Kandinsky practiced Pointillism too."
    ],
    "sources": [
      {
        "label": "The Met, Heilbrunn Timeline of Art History — Georges Seurat (1859–1891) and Neo-Impressionism",
        "url": "https://www.metmuseum.org/essays/georges-seurat-1859-1891-and-neo-impressionism"
      },
      {
        "label": "Art Institute of Chicago — A Sunday on La Grande Jatte — 1884",
        "url": "https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884"
      }
    ],
    "recall": {
      "prompt": "What did Seurat and the Neo-Impressionists expect separate touches of color to do?",
      "reveal": "Mix in the observer's eye (mélange optique, or optical mixture), giving a greater vibrancy of color than mixing pigments on the palette."
    }
  },
  {
    "id": "pressure-cooker",
    "category": "Engineering & Technology",
    "title": "Cooking hotter than boiling water",
    "question": "How does a pressure cooker {get water hotter than boiling?}",
    "tease": "At sea level, an open pot of water tops out at 100°C (212°F). In a pressure cooker, trapped steam lets water boil at up to about 121°C (250°F).",
    "hook": "At sea level, water in an ordinary pot boils at 100°C (212°F), and liquid water can't get any hotter than its boiling point. A pressure cooker gets around that limit by raising the pressure.",
    "core": [
      "When the sealed cooker heats up, its water eventually turns to steam. The steam has no way out, so it gathers above the food. Packing in all those water molecules pushes up the pressure inside.",
      "An open pot works at normal air pressure, 14.7 pounds per square inch (psi). A pressure cooker can add 15 psi more, bringing the total to almost 30 psi, where water boils at 121°C (250°F). Most cooking reactions, such as breaking down tough meat tissue or softening vegetable starch, tend to go faster when it is hotter."
    ],
    "deep": [
      "Because the cooker is sealed, food stays moist and rice can be cooked with less water. Still, adding water is an important precaution: most cookers' instructions list a minimum amount.",
      "Air pressure drops as you climb above sea level, and lower pressure means a lower boiling point. On a mountain, a simmering pot stays below 100°C (212°F), so food takes longer to cook.",
      "Home canning runs into the same limit. At sea level, water in a boiling-water canner never gets above 212°F, however long it boils. A sealed pressure canner traps steam so the water can get hotter, and only pressure canners reach the 240°F needed to kill a deadly pathogen. Above 1,000 feet, the pressure has to be adjusted to reach the right temperatures.",
      "Modern cookers, whether electric or stovetop, have mechanisms that stop too much pressure from building up. They are far safer than the cookers of decades past, which had a habit of exploding."
    ],
    "sources": [
      {
        "label": "Exploratorium — Pressure Cooking",
        "url": "https://www.exploratorium.edu/food/pressure-cooking"
      },
      {
        "label": "University of Illinois Extension — Pressure Canners",
        "url": "https://extension.illinois.edu/food-preservation/pressure-canners"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "alt": "Two cooking vessels at sea level, one above the other. At the top, an open pot of water has nothing over it, so it works at normal air pressure, 14.7 psi, and its water boils at 100°C (212°F). Below it, a sealed pressure cooker holds food in water under a closed lid; steam that cannot escape gathers above the food, the pressure rises to almost 30 psi, and the water boils at 121°C (250°F).",
      "caption": "At sea level. The open pot works at normal air pressure; the sealed cooker traps its steam, raising the pressure and the boiling point. Simplified and not to scale.",
      "shapes": [
        {
          "el": "polyline",
          "points": "20,40 20,140 130,140 130,40",
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 80,
          "x2": 130,
          "y2": 80,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 175,
          "x2": 380,
          "y2": 175,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "polyline",
          "points": "20,230 20,330 130,330 130,230",
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 12,
          "y": 218,
          "width": 126,
          "height": 12,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 290,
          "x2": 130,
          "y2": 290,
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 42,
          "y": 268,
          "width": 66,
          "height": 34,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 36,268 q 5,-7 0,-14 q -5,-7 0,-14",
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M 75,266 q 5,-7 0,-14 q -5,-7 0,-14",
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M 114,268 q 5,-7 0,-14 q -5,-7 0,-14",
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 75,
          "y": 115,
          "text": "water",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 150,
          "y": 50,
          "text": "Open pot"
        },
        {
          "x": 150,
          "y": 72,
          "text": "normal air pressure",
          "note": true
        },
        {
          "x": 150,
          "y": 96,
          "text": "14.7 psi"
        },
        {
          "x": 150,
          "y": 120,
          "text": "boils at 100°C (212°F)"
        },
        {
          "x": 150,
          "y": 236,
          "text": "Sealed cooker"
        },
        {
          "x": 150,
          "y": 258,
          "text": "steam trapped above food",
          "note": true
        },
        {
          "x": 150,
          "y": 282,
          "text": "almost 30 psi"
        },
        {
          "x": 150,
          "y": 306,
          "text": "boils at 121°C (250°F)"
        },
        {
          "x": 75,
          "y": 288,
          "text": "food",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 75,
          "y": 322,
          "text": "water",
          "anchor": "middle",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why can water in a pressure cooker get hotter than 100°C?",
      "reveal": "Steam trapped in the sealed cooker can push the pressure up to almost 30 psi, and at that pressure water boils at 121°C (250°F)."
    }
  },
  {
    "id": "gecko-feet",
    "category": "Science & Nature",
    "title": "Feet that stick without glue",
    "question": "How can a gecko {stick without any glue?}",
    "tease": "Gecko feet have no glue, no suction and no sticky glands. Their grip comes from the shape of millions of tiny hairs.",
    "hook": "Geckos stick to surfaces without suction, glue or static electricity. And they lack glands on the surfaces of their feet. So what holds them on?",
    "core": [
      "A gecko’s toes are lined with millions of tiny hairs called setae, with up to 500,000 on a single foot. Each seta has hundreds of tips, called spatulae, each only 200 billionths of a meter wide.",
      "In 2002, researchers reported the first direct experimental evidence that gecko setae stick by van der Waals forces, which are weak molecular attractions. Live gecko toes stuck equally well to strongly hydrophobic and strongly hydrophilic surfaces. That led the team to rule out explanations that depend on a highly polar surface, including capillary adhesion."
    ],
    "deep": [
      "Weak forces can still add up. A UC Berkeley news release about the work offered two comparisons: one seta can lift an ant’s weight, and a million setae, a patch that would easily fit on a dime, could lift a 45-pound child.",
      "Letting go matters as much as holding on. A UC Berkeley history of the research notes that a seta is non-adhesive unless first dragged parallel to the surface, and that it detaches at angles greater than 30 degrees.",
      "The researchers concluded that evolution’s central design principle for sticky hairs is geometry, not surface chemistry: the size and shape of the tips determine the stickiness. In the news release, one of them credited geometry with letting a gecko hold up its whole body by one toe. The team’s preliminary physical models, minute artificial hair tips that were still rudimentary, provided proof of concept that humans can fabricate dry, adhesive microstructures."
    ],
    "sources": [
      {
        "label": "Autumn et al. (2002), PNAS — Evidence for van der Waals adhesion in gecko setae (PubMed Central)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC129431"
      },
      {
        "label": "UC Berkeley News (2002) — Gecko feet and van der Waals forces",
        "url": "https://newsarchive.berkeley.edu/news/media/releases/2002/08/26_gecko.html"
      },
      {
        "label": "UC Berkeley EECS — History of Synthetic Gecko Adhesive Research",
        "url": "https://people.eecs.berkeley.edu/~ronf/Gecko/gecko-history.html"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 380",
      "alt": "Three views, each a magnified part of the one above. At the top, a gecko toe whose underside is lined with tiny hairs called setae. In the middle, one seta, a hair that splits at its end into many tips. At the bottom, a few of those tips, the spatulae, each ending in a pad that rests on a surface, where van der Waals forces hold it. Simplified and not to scale.",
      "caption": "Each view magnifies part of the one before it: a toe, one of its hairs (a seta), and that hair's tips (spatulae). Simplified and not to scale; only a few hairs and tips are drawn.",
      "shapes": [
        {
          "el": "path",
          "d": "M 20,80 L 170,80 C 175,58 150,30 95,30 C 45,30 20,55 20,80 Z",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 28,80 L 28,88 M 36,80 L 36,88 M 44,80 L 44,88 M 52,80 L 52,88 M 60,80 L 60,88 M 68,80 L 68,88 M 76,80 L 76,88 M 84,80 L 84,88 M 92,80 L 92,88 M 100,80 L 100,88 M 108,80 L 108,88 M 116,80 L 116,88 M 124,80 L 124,88 M 132,80 L 132,88 M 140,80 L 140,88 M 148,80 L 148,88 M 156,80 L 156,88 M 164,80 L 164,88",
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 120,
          "cy": 86,
          "r": 10,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 113,
          "y1": 94,
          "x2": 70,
          "y2": 120,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 127,
          "y1": 94,
          "x2": 125,
          "y2": 120,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "path",
          "d": "M 95,126 C 92,150 100,170 98,190",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 98,190 L 78,212 M 98,190 L 88,214 M 98,190 L 98,215 M 98,190 L 108,214 M 98,190 L 118,212",
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 98,
          "cy": 208,
          "r": 16,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 88,
          "y1": 222,
          "x2": 50,
          "y2": 246,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 108,
          "y1": 222,
          "x2": 150,
          "y2": 246,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "path",
          "d": "M 100,252 L 55,321 M 100,252 L 82,321 M 100,252 L 118,321 M 100,252 L 145,321",
          "tone": "accent"
        },
        {
          "el": "ellipse",
          "cx": 55,
          "cy": 324,
          "rx": 10,
          "ry": 3,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 82,
          "cy": 324,
          "rx": 10,
          "ry": 3,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 118,
          "cy": 324,
          "rx": 10,
          "ry": 3,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "ellipse",
          "cx": 145,
          "cy": 324,
          "rx": 10,
          "ry": 3,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 328,
          "x2": 180,
          "y2": 328,
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 196,
          "y": 44,
          "text": "Toe"
        },
        {
          "x": 196,
          "y": 66,
          "text": "lined with hairs (setae)",
          "note": true
        },
        {
          "x": 196,
          "y": 88,
          "text": "up to 500,000 per foot",
          "note": true
        },
        {
          "x": 196,
          "y": 146,
          "text": "One seta"
        },
        {
          "x": 196,
          "y": 168,
          "text": "splits into hundreds",
          "note": true
        },
        {
          "x": 196,
          "y": 190,
          "text": "of tips",
          "note": true
        },
        {
          "x": 196,
          "y": 262,
          "text": "Spatulae (the tips)"
        },
        {
          "x": 196,
          "y": 284,
          "text": "each 200 billionths",
          "note": true
        },
        {
          "x": 196,
          "y": 306,
          "text": "of a meter wide",
          "note": true
        },
        {
          "x": 196,
          "y": 340,
          "text": "van der Waals forces"
        },
        {
          "x": 196,
          "y": 362,
          "text": "hold them to the surface",
          "note": true
        },
        {
          "x": 20,
          "y": 352,
          "text": "Surface",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "What holds a gecko’s foot to a surface?",
      "reveal": "Van der Waals forces, weak molecular attractions, acting through millions of tiny hairs called setae and their hundreds of tips. Geckos use no glue, suction or foot glands."
    }
  },
  {
    "id": "wet-sand-footprint",
    "category": "Science & Nature",
    "title": "Why wet sand dries under your foot",
    "question": "Why does wet beach sand {turn dry when you step on it?}",
    "tease": "Wet sand around your foot dries out as you put weight on it. The pressure makes the sand expand and lets the water drain away.",
    "hook": "You can observe a strange property of sand when walking on a beach. The wet sand around your foot dries out as you put your weight on it.",
    "core": [
      "The effect is called dilatancy, and it happens in granular materials such as sand. Osborne Reynolds first described it in 1885: densely packed grains have to spread apart before they can flow or change shape. The grains need that extra room to move past one another. There is a minimum packing density at which this spreading becomes necessary.",
      "On the beach, the pressure of your foot deforms the sand, and that makes the sand expand. That allows the water to drain away, so the sand around your foot looks dry."
    ],
    "deep": [
      "Reynolds, an engineer, came to dilatancy through research on the luminiferous ether, which he pictured as a mass of rigid grains touching one another.",
      "In February 1886 he demonstrated the effect before the Royal Society of Great Britain. He filled a rubber balloon with buckshot, filled the voids with water, and connected the balloon to a water-filled glass tube. When he squeezed the balloon, the buckshot shifted into a looser arrangement, so the empty spaces between the pellets grew. That drew water into the balloon and lowered the water level in the tube.",
      "In a modified test, the balloon could neither take in nor expel water. When Reynolds attempted to squeeze it, the balloon quickly became so rigid that he could squeeze it no further. In modern geotechnical terms, dilatancy in the dense buckshot made the pore water pressure drop. Wet beach sand under a visitor's heel behaves the same way."
    ],
    "sources": [
      {
        "label": "H. M. Jaeger and Sidney R. Nagel — Physics of the Granular State (Science, 1992)",
        "url": "https://pdodds.w3.uvm.edu/teaching/courses/2009-08UVM-300/docs/others/1992/jaeger1992a.pdf"
      },
      {
        "label": "ASCE Geo-Institute — An ethereal discovery: the connection between soil mechanics and the dawn of relativity in physics",
        "url": "https://www.geoinstitute.org/news/ethereal-discovery-connection-between-soil-mechanics-and-dawn-relativity-physics"
      }
    ],
    "recall": {
      "prompt": "Why does wet sand around your foot dry out when you step on it?",
      "reveal": "The pressure of your foot makes the sand expand, which lets the water drain away. A densely packed material has to spread for its grains to move."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "placement": "idea",
      "alt": "Not to scale; grains enlarged. Two close-ups of wet beach sand side by side. Left, before the step: round grains densely packed, with water, shown as hatching below a water line, filling the gaps between them up to the surface. Right, under the weight of a foot, shown as an arrow pressing down: the grains have spread apart into a looser arrangement, so the sand takes up more room, and the water line has dropped below the top grains, leaving the surface dry.",
      "caption": "Under your weight the packed grains spread apart, and the water drains away from the surface. Schematic; grains enlarged, not to scale.",
      "shapes": [
        {
          "el": "line",
          "x1": 16,
          "y1": 218,
          "x2": 187,
          "y2": 218,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 228,
          "x2": 187,
          "y2": 228,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 238,
          "x2": 187,
          "y2": 238,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 248,
          "x2": 187,
          "y2": 248,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 258,
          "x2": 187,
          "y2": 258,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 268,
          "x2": 187,
          "y2": 268,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 278,
          "x2": 187,
          "y2": 278,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 288,
          "x2": 187,
          "y2": 288,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 298,
          "x2": 187,
          "y2": 298,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 308,
          "x2": 187,
          "y2": 308,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 318,
          "x2": 187,
          "y2": 318,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 328,
          "x2": 187,
          "y2": 328,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 268,
          "x2": 372,
          "y2": 268,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 278,
          "x2": 372,
          "y2": 278,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 288,
          "x2": 372,
          "y2": 288,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 298,
          "x2": 372,
          "y2": 298,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 308,
          "x2": 372,
          "y2": 308,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 318,
          "x2": 372,
          "y2": 318,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 328,
          "x2": 372,
          "y2": 328,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 16,
          "y1": 214,
          "x2": 187,
          "y2": 214,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 212,
          "y1": 265,
          "x2": 372,
          "y2": 265,
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 30,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 52,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 96,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 118,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 140,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 162,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 41,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 63,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 85,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 107,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 129,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 151,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 173,
          "cy": 301,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 30,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 52,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 96,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 118,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 140,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 162,
          "cy": 282,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 41,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 63,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 85,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 107,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 129,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 151,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 173,
          "cy": 263,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 30,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 52,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 96,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 118,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 140,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 162,
          "cy": 244,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 41,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 63,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 85,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 107,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 129,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 151,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 173,
          "cy": 225,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 320,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 298,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 276,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 254,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 232,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 226,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 248,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 270,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 292,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 314,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 336,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 358,
          "cy": 210,
          "r": 11,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 292,
          "y1": 84,
          "x2": 292,
          "y2": 180,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "284,170 292,180 300,170",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 40,
          "text": "Before the step"
        },
        {
          "x": 20,
          "y": 62,
          "text": "densely packed, wet",
          "note": true
        },
        {
          "x": 380,
          "y": 40,
          "text": "Under the foot",
          "anchor": "end"
        },
        {
          "x": 380,
          "y": 62,
          "text": "grains spread apart",
          "note": true,
          "anchor": "end"
        },
        {
          "x": 302,
          "y": 136,
          "text": "weight",
          "note": true
        },
        {
          "x": 20,
          "y": 354,
          "text": "water fills the gaps",
          "note": true
        },
        {
          "x": 380,
          "y": 354,
          "text": "water drains away",
          "note": true,
          "anchor": "end"
        }
      ]
    }
  },
  {
    "id": "painted-statues",
    "category": "Arts & Culture",
    "title": "The color missing from marble statues",
    "question": "Were ancient marble statues {meant to look white?}",
    "tease": "Greek and Roman sculpture was once bright with paint, gold and silver. Time and cleaning took most of it, but traces can still be found.",
    "hook": "Greek and Roman sculpture was once rich with paint, gilding, silvering and inlay. By the time Roman marbles were rediscovered in the Renaissance, long burial had left them almost bare of color.",
    "core": [
      "Getty says ancient statues were typically painted. On some marbles, paint and gilding covered the whole figure and hid the stone. On others, color was used sparingly, to pick out details such as hair, eyes and lips.",
      "Why does so little survive? Burial, aging and harsh cleaning all wore the color away, and so did early modern restoration. Yet many works still hold evidence of it. Researchers look with microscopes, take ultraviolet and infrared photographs, and analyze the materials. What they find is fragmentary and has changed over time, so nobody can be certain exactly how a statue looked."
    ],
    "deep": [
      "Other clues come from outside the statues. Ancient wall paintings and vessels show sculptures in vivid color, and Greek and Latin texts mention the art of painting figures. Paint was not the only decoration, either: Greek and Roman sculpture was also gilded, silvered and inlaid.",
      "One painted head shown in a 2008 Getty exhibition is terracotta, not marble. It keeps traces of bright blue on its beard, reddish brown on its hair, and pink on its lips and face. Getty experts identified the blue as Egyptian blue, one of the earliest pigments made by people. The unusual coloring suggests a supernatural figure, probably a god.",
      "White stone had admirers too. Romans prized white marble for its translucency, its uniformity and the fine detail it could take. They also quarried colored marbles from across the Roman world."
    ],
    "sources": [
      {
        "label": "The Metropolitan Museum of Art — Polychromy of Roman Marble Sculpture",
        "url": "https://www.metmuseum.org/essays/polychromy-of-roman-marble-sculpture"
      },
      {
        "label": "J. Paul Getty Museum — The Color of Life (Getty Villa Exhibitions)",
        "url": "https://www.getty.edu/art/exhibitions/color_of_life/"
      }
    ],
    "recall": {
      "prompt": "Why do ancient marble statues look white today?",
      "reveal": "Most of their color is gone. Burial, aging, restoration and cleaning wore away the paint and gilding, though many works still keep traces."
    }
  },
  {
    "id": "meter-survey",
    "category": "History & Society",
    "title": "The first meter came up short",
    "question": "What if the first meter {missed its own target?}",
    "tease": "To create a new unit of length, France set out to measure the Earth. The bar that fixed the meter missed its mark, and was kept anyway.",
    "hook": "In 1792, two astronomers set out to survey the distance from Dunkirk to Barcelona. Their work led to the meter, and to a platinum bar that was 0.2 millimeters too short.",
    "core": [
      "France wanted measures that would last for all times and all peoples, so the meter was taken from the Earth itself. It was to be one ten-millionth of the distance from the North Pole to the equator, on a line through Paris. Pierre Méchain and Jean-Baptiste Delambre were sent to survey between Dunkirk and Barcelona.",
      "About seven years later, the result became a bar of platinum. Only afterward did it emerge that scientists had miscalculated the curvature of the Earth, leaving the bar slightly short. Its length was kept as the meter anyway, and later definitions were chosen to stay close to it."
    ],
    "deep": [
      "The route was split into two unequal parts. Delambre took the longer northern one, from Dunkirk to Rodez, and Méchain went from Rodez to Barcelona. They worked by triangulation, taking sightings with a very accurate new instrument, the Borda repeating circle.",
      "Revolution and war made the task harder than expected. Delambre was arrested in September 1792, because his authorization came from a king who had himself been arrested. Soon he was arrested again, when his instruments made him look like a spy. In December 1793 the Committee of Public Safety removed him from the project, and he was not reinstated until May 1795. By June 1799, both men had reported and the platinum bar was made.",
      "The meter no longer depends on a metal bar. In 1960 it was redefined by counting wavelengths of radiation. Since 1983 it has been the distance light travels in a vacuum in 1/299,792,458 of a second."
    ],
    "sources": [
      {
        "label": "National Institute of Standards and Technology — Meter (SI Redefinition)",
        "url": "https://www.nist.gov/si-redefinition/meter"
      },
      {
        "label": "MacTutor History of Mathematics, University of St Andrews — Jean Baptiste Joseph Delambre",
        "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Delambre/"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 340",
      "alt": "Schematic, not to scale. A quarter circle runs from the North Pole at the top left down to the equator at the bottom right: the pole-to-equator line through Paris, one ten-millionth of which was to be the meter. A short stretch partway along it is the Dunkirk to Barcelona survey, also drawn enlarged at the right as a north-to-south line. Rodez divides it into two unequal parts: the longer northern part, from Dunkirk to Rodez, was Delambre’s, and the shorter southern part, from Rodez to Barcelona, was Méchain’s.",
      "caption": "Schematic, not to scale. The survey measured one stretch of the pole-to-equator line, shown enlarged at right; Rodez split it into two unequal parts.",
      "shapes": [
        {
          "el": "line",
          "x1": 20,
          "y1": 300,
          "x2": 190,
          "y2": 300,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 20,
          "y1": 300,
          "x2": 20,
          "y2": 130,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "path",
          "d": "M 20,130 A 170 170 0 0 1 190,300",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 127,167.9 A 170 170 0 0 1 148.3,188.5",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 127,
          "y1": 167.9,
          "x2": 250,
          "y2": 30,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 148.3,
          "y1": 188.5,
          "x2": 250,
          "y2": 270,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 250,
          "y1": 30,
          "x2": 250,
          "y2": 190,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 250,
          "y1": 190,
          "x2": 250,
          "y2": 270,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 250,
          "cy": 30,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 250,
          "cy": 190,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 250,
          "cy": 270,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 20,
          "cy": 130,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 127,
          "cy": 167.9,
          "r": 3,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 148.3,
          "cy": 188.5,
          "r": 3,
          "tone": "accent",
          "fill": true
        }
      ],
      "labels": [
        {
          "x": 20,
          "y": 118,
          "text": "North Pole"
        },
        {
          "x": 190,
          "y": 326,
          "text": "Equator",
          "anchor": "middle"
        },
        {
          "x": 10,
          "y": 30,
          "text": "Pole-to-equator line"
        },
        {
          "x": 10,
          "y": 52,
          "text": "through Paris",
          "note": true
        },
        {
          "x": 10,
          "y": 74,
          "text": "goal: 1 m =",
          "note": true
        },
        {
          "x": 10,
          "y": 96,
          "text": "1/10,000,000",
          "note": true
        },
        {
          "x": 261,
          "y": 35,
          "text": "Dunkirk"
        },
        {
          "x": 261,
          "y": 100,
          "text": "Delambre"
        },
        {
          "x": 261,
          "y": 122,
          "text": "longer, north",
          "note": true
        },
        {
          "x": 261,
          "y": 195,
          "text": "Rodez"
        },
        {
          "x": 261,
          "y": 226,
          "text": "Méchain"
        },
        {
          "x": 261,
          "y": 248,
          "text": "shorter, south",
          "note": true
        },
        {
          "x": 261,
          "y": 275,
          "text": "Barcelona"
        }
      ]
    },
    "recall": {
      "prompt": "Why was the platinum bar that set the meter too short?",
      "reveal": "Scientists had miscalculated the curvature of the Earth. The bar was 0.2 millimeters short, but its length was kept as the meter."
    }
  },
  {
    "id": "flat-clouds",
    "category": "Science & Nature",
    "title": "The flat floor under a puffy cloud",
    "question": "Why do so many puffy clouds {have flat bottoms?}",
    "tease": "The top of a cumulus cloud billows. Its base often looks level, because rising air starts to condense at nearly the same height.",
    "hook": "Large cumulus clouds can look like cauliflowers: lumpy on top, yet flat underneath. Nothing solid is holding up that level base. So what draws the line?",
    "core": [
      "These clouds form when air near the ground rises. Pressure drops with height, so the climbing air expands, and expanding cools it. As it cools, its relative humidity goes up.",
      "At a certain height, the air has cooled to its dew point. Its relative humidity is now 100 percent, and invisible water vapor begins to condense into tiny droplets. Meteorologists call that height the lifting condensation level. Temperature and dew point near the ground tend to be fairly even. So the rising air reaches this level at much the same height, and the cloud bases look level."
    ],
    "deep": [
      "Air can start rising for several reasons. Sunlight warms the ground, which warms the air touching it. Air can also be pushed up over hills, or lifted when a cold air mass wedges beneath a warmer one.",
      "Water vapor also needs something to condense on. Tiny particles of salt, dust and smoke, called condensation nuclei, do that job. The droplets are so small that they fall very slowly. In still air, an average droplet from a cloud base at 1,650 feet (500 meters) would need more than 10 hours to reach the ground.",
      "Above the base, condensation gives off heat. That warms the rising air and makes it more buoyant than its surroundings, so it keeps climbing. More vapor condenses on the way up, building the billowing top.",
      "The flat base isn’t a hard edge, though. It looks very flat from the ground. Fly through it during takeoff or landing, and you can see that the boundary isn’t sharp."
    ],
    "sources": [
      {
        "label": "The Weather Guys, University of Wisconsin–Madison — Why are clouds relatively flat on the bottom?",
        "url": "https://wxguys.ssec.wisc.edu/2025/01/07/flat-bottom-clouds"
      },
      {
        "label": "National Weather Service training page — Cloud Development",
        "url": "https://www.weather.gov/source/zhu/ZHU_Training_Page/clouds/cloud_development/clouds.htm"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 330",
      "alt": "Simplified side view, not to scale. Air rises from the sun-warmed ground in upward arrows, expanding and cooling as it climbs. A dashed horizontal line marks the condensation level, where the rising air reaches its dew point. Two cumulus clouds sit side by side with lumpy, billowing tops, and both have flat bases resting on that same dashed line, because the rising air reaches its dew point at about the same height. Above the base, condensation gives off heat, so the air keeps climbing.",
      "caption": "Simplified, not to scale. Rising air reaches its dew point at about the same height, so neighbouring clouds share a level base.",
      "shapes": [
        {
          "el": "line",
          "x1": 10,
          "y1": 290,
          "x2": 390,
          "y2": 290,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 170,
          "x2": 390,
          "y2": 170,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "path",
          "d": "M 195,170 L 285,170 A 18 18 0 0 0 274.2,143 A 21.6 21.6 0 0 0 240,102.5 A 19.8 19.8 0 0 0 207.6,141.2 A 16.2 16.2 0 0 0 195,170 Z",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 300,170 L 390,170 A 18 18 0 0 0 379.2,143 A 21.6 21.6 0 0 0 345,114.2 A 19.8 19.8 0 0 0 312.6,141.2 A 16.2 16.2 0 0 0 300,170 Z",
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 240,
          "y1": 282,
          "x2": 240,
          "y2": 182,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "233,190 240,182 247,190",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 345,
          "y1": 282,
          "x2": 345,
          "y2": 182,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "338,190 345,182 352,190",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 10,
          "y": 40,
          "text": "Condensation gives off heat,",
          "note": true
        },
        {
          "x": 10,
          "y": 62,
          "text": "so the air keeps climbing",
          "note": true
        },
        {
          "x": 10,
          "y": 162,
          "text": "Condensation level"
        },
        {
          "x": 10,
          "y": 190,
          "text": "air reaches dew point",
          "note": true
        },
        {
          "x": 10,
          "y": 236,
          "text": "Rising air"
        },
        {
          "x": 10,
          "y": 258,
          "text": "expands and cools",
          "note": true
        },
        {
          "x": 10,
          "y": 314,
          "text": "Sunlight warms the ground",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why do many cumulus clouds have flat bases?",
      "reveal": "Rising air expands and cools. Where it reaches its dew point, water vapor condenses into cloud. That height varies little nearby, so the bases look level."
    }
  },
  {
    "id": "star-compass",
    "category": "History & Society",
    "title": "Steering by stars, waves and birds",
    "question": "How does a wayfinder {find an island with no instruments?}",
    "tease": "No compass, no watch, no speedometer. On a wayfinding voyage, the navigation all has to be done in the navigator's head.",
    "hook": "Navigator Nainoa Thompson describes wayfinding with no speedometer, no compass and no watch. Everything, he says, has to be done in your head.",
    "core": [
      "His main tool is the star compass, a mental construct and not physical like a western compass. It divides the visual horizon into 32 houses, each separated by 11.25 degrees of arc. Thompson says he uses about 220 stars, memorizing where they come up and where they go down.",
      "The sun is used when it is low on the horizon, when its path is narrow. When the sun gets too high, he steers by the waves. When it is cloudy and the sun and stars are hidden, all he can do is rely on the ocean waves."
    ],
    "deep": [
      "The star compass gives direction, not position. You only know where you are by memorizing where you sailed from, which means keeping constant track of speed, direction and time. Thompson calls the memorization process very difficult.",
      "Tahiti is a hard target to hit from 2,500 miles away, so the target is a box four hundred miles wide that holds many islands. Find one of them, and Tahiti is only about 170 to 180 miles away.",
      "Near land, birds help. The noio, or brown tern, and the manu o ku, or white tern, are land-based birds that fish at sea by day and sleep on islands at night. When the sun gets low, the manu o ku flies straight home, and its path points toward the island. Wave patterns also change when an island is near. Thompson credits the star compass, with its Hawaiian names, to his mentor, Mau Piailug."
    ],
    "sources": [
      {
        "label": "Polynesian Voyaging Society — The Star Compass, by Nainoa Thompson",
        "url": "https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-navigation/the-star-compass/"
      },
      {
        "label": "PBS Wayfinders — Wayfinding, by Nainoa Thompson",
        "url": "https://www.pbs.org/wayfinders/wayfinding2.html"
      }
    ],
    "recall": {
      "prompt": "What does a wayfinder's star compass divide the horizon into?",
      "reveal": "32 houses, each 11.25 degrees apart. Thompson memorizes where about 220 stars come up and go down."
    },
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "placement": "idea",
      "alt": "A circle stands for the visual horizon, marked with 32 evenly spaced ticks, one for each house, 11.25 degrees apart. The four longer ticks, at the top, right, bottom and left, are the cardinal points: North, East, South and West. A star rises at a house in the northeast; its dashed path runs west to the matching house in the northwest, where it sets in the house with the same name.",
      "caption": "The star compass: 32 houses around the horizon. A star sets in the house with the same name as the one it rose in, on the opposite side.",
      "shapes": [
        {
          "el": "circle",
          "cx": 200,
          "cy": 190,
          "r": 120,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 200,
          "y1": 84,
          "x2": 200,
          "y2": 56,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 222,
          "y1": 79.2,
          "x2": 224.8,
          "y2": 65.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 243.2,
          "y1": 85.6,
          "x2": 248.6,
          "y2": 72.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 262.8,
          "y1": 96,
          "x2": 270.6,
          "y2": 84.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 279.9,
          "y1": 110.1,
          "x2": 289.8,
          "y2": 100.2,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 294,
          "y1": 127.2,
          "x2": 305.6,
          "y2": 119.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 304.4,
          "y1": 146.8,
          "x2": 317.3,
          "y2": 141.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 310.8,
          "y1": 168,
          "x2": 324.6,
          "y2": 165.2,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 306,
          "y1": 190,
          "x2": 334,
          "y2": 190,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 310.8,
          "y1": 212,
          "x2": 324.6,
          "y2": 214.8,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 304.4,
          "y1": 233.2,
          "x2": 317.3,
          "y2": 238.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 294,
          "y1": 252.8,
          "x2": 305.6,
          "y2": 260.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 279.9,
          "y1": 269.9,
          "x2": 289.8,
          "y2": 279.8,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 262.8,
          "y1": 284,
          "x2": 270.6,
          "y2": 295.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 243.2,
          "y1": 294.4,
          "x2": 248.6,
          "y2": 307.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 222,
          "y1": 300.8,
          "x2": 224.8,
          "y2": 314.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 200,
          "y1": 296,
          "x2": 200,
          "y2": 324,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 178,
          "y1": 300.8,
          "x2": 175.2,
          "y2": 314.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 156.8,
          "y1": 294.4,
          "x2": 151.4,
          "y2": 307.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 137.2,
          "y1": 284,
          "x2": 129.4,
          "y2": 295.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 120.1,
          "y1": 269.9,
          "x2": 110.2,
          "y2": 279.8,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 106,
          "y1": 252.8,
          "x2": 94.4,
          "y2": 260.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 95.6,
          "y1": 233.2,
          "x2": 82.7,
          "y2": 238.6,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 89.2,
          "y1": 212,
          "x2": 75.4,
          "y2": 214.8,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 94,
          "y1": 190,
          "x2": 66,
          "y2": 190,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 89.2,
          "y1": 168,
          "x2": 75.4,
          "y2": 165.2,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 95.6,
          "y1": 146.8,
          "x2": 82.7,
          "y2": 141.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 106,
          "y1": 127.2,
          "x2": 94.4,
          "y2": 119.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 120.1,
          "y1": 110.1,
          "x2": 110.2,
          "y2": 100.2,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 137.2,
          "y1": 96,
          "x2": 129.4,
          "y2": 84.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 156.8,
          "y1": 85.6,
          "x2": 151.4,
          "y2": 72.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 178,
          "y1": 79.2,
          "x2": 175.2,
          "y2": 65.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 291.8,
          "y1": 123.3,
          "x2": 108.2,
          "y2": 123.3,
          "tone": "accent",
          "dash": true
        },
        {
          "el": "polyline",
          "points": "118.2,117.3 109.2,123.3 118.2,129.3",
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 299.8,
          "cy": 123.3,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 100.2,
          "cy": 123.3,
          "r": 5,
          "tone": "accent",
          "fill": true
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 46,
          "text": "North",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 346,
          "text": "South",
          "anchor": "middle"
        },
        {
          "x": 342,
          "y": 196,
          "text": "East"
        },
        {
          "x": 58,
          "y": 196,
          "text": "West",
          "anchor": "end"
        },
        {
          "x": 10,
          "y": 24,
          "text": "32 houses,",
          "note": true
        },
        {
          "x": 10,
          "y": 46,
          "text": "11.25° apart",
          "note": true
        },
        {
          "x": 311.8,
          "y": 111.3,
          "text": "rises"
        },
        {
          "x": 200,
          "y": 111.3,
          "text": "star’s path",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 88.2,
          "y": 111.3,
          "text": "sets in the",
          "anchor": "end"
        },
        {
          "x": 88.2,
          "y": 133.3,
          "text": "same house",
          "anchor": "end"
        }
      ]
    }
  },
  {
    "id": "tube-map",
    "category": "Engineering & Technology",
    "title": "The Tube map that set geography aside",
    "question": "Why does the London Tube map {ignore real distances?}",
    "tease": "On the London Tube map, the city center is blown up and the outer reaches are squeezed. That distortion is deliberate.",
    "hook": "The London Underground map does not follow the geography of the city. Since Harry Beck's 1933 design, lines have largely run horizontally, vertically or at 45 degrees, with the center magnified and outer reaches compressed.",
    "core": [
      "London's first maps showing the whole Underground as one system appeared in 1908, as posters and folding pocket maps. Later designers began to bend geography, enlarging the dense central area and straightening the lines. Harry Beck had been a draughtsman for the Underground since 1924.",
      "During a spell out of work in 1931, Beck worked on a diagram built on the order of stations, the direction of each line and the places where lines cross, not on real distances. He used only horizontal, vertical and 45-degree lines and spaced the station dots evenly, enlarging the center and squeezing the outer reaches."
    ],
    "deep": [
      "The Underground's publicity office turned down his unsolicited design in 1931. Beck tried again the next year, and in 1932 the design was accepted, though with some lingering doubts. Beck himself was an outsider, coming from a technical rather than a creative background.",
      "The first pocket map came out in January 1933, with a note on the cover inviting comments from users. Maps were usually printed in batches of 10,000 to 20,000 at the time, but 750,000 copies of Beck's map were printed in the first run. The map was an instant success.",
      "Transport for London describes the result as a template for transport maps around the world. Beck stayed the map's main designer from 1933 to 1959. In a 2006 national contest, it was voted the second-favourite British design of the 20th century. Today's map still largely keeps Beck's principles."
    ],
    "sources": [
      {
        "label": "London Transport Museum — Transforming the Tube map: Harry Beck’s iconic design",
        "url": "https://www.ltmuseum.co.uk/collections/stories/design/transforming-tube-map-harry-becks-iconic-design"
      },
      {
        "label": "Transport for London — Original 1933 Tube map",
        "url": "https://tfl.gov.uk/corporate/about-tfl/culture-and-heritage/art-and-design/harry-becks-tube-map"
      }
    ],
    "recall": {
      "prompt": "What did Harry Beck's Tube map show instead of real distances?",
      "reveal": "The order of stations, the direction of each line and where lines cross, drawn only with horizontal, vertical and 45-degree lines."
    }
  },
  {
    "id": "roman-concrete",
    "category": "Engineering & Technology",
    "title": "The white specks in Roman concrete",
    "question": "Could specks in Roman concrete {help explain why it lasts?}",
    "tease": "Small white chunks in Roman concrete were once put down to sloppy mixing. Lab tests suggest that lumps like these can help cracks seal themselves.",
    "hook": "Many modern concrete structures have crumbled within a few decades. Rome’s Pantheon, dedicated in 128 C.E., is still intact, and so is its unreinforced concrete dome.",
    "core": [
      "Roman concrete often contains bright white specks of lime, on the scale of millimeters. They are called lime clasts, and they used to be dismissed as signs of careless mixing or poor raw materials. In 2023, a team from MIT, Harvard and laboratories in Italy and Switzerland proposed that the specks helped the concrete heal itself.",
      "When tiny cracks form, they can preferentially run through the lime clasts. Water that gets in can react with the lime to make a solution saturated with calcium. That solution can then recrystallize as calcium carbonate and fill the crack."
    ],
    "deep": [
      "The way the concrete was mixed may be the key. It had been assumed that Roman builders first combined their lime with water, a step known as slaking. The study found evidence that they used quicklime, a more reactive form, either alongside slaked lime or in its place. The team calls this hot mixing: quicklime gives off heat as it reacts. That heat speeds up the chemistry, so the concrete takes less time to cure and set.",
      "To test the idea, the team made new hot-mixed samples, cracked them on purpose and ran water through the gaps. The cracks healed and the water stopped flowing. In a matching piece made without quicklime, the water kept running.",
      "Lime was not the only important ingredient. Builders also used volcanic ash from around Pozzuoli, on the Bay of Naples, which was shipped across the empire. As of January 2023, the team was working to bring a modified cement to market."
    ],
    "sources": [
      {
        "label": "MIT News — Riddle solved: Why was Roman concrete so durable?",
        "url": "https://news.mit.edu/2023/roman-concrete-durability-lime-casts-0106"
      },
      {
        "label": "Science Advances, via DSpace@MIT — Hot mixing: Mechanistic insights into the durability of ancient Roman concrete (abstract)",
        "url": "https://dspace.mit.edu/handle/1721.1/147056"
      }
    ],
    "recall": {
      "prompt": "How might lime clasts help Roman concrete heal its cracks?",
      "reveal": "Water in a crack reacts with the lime to make a calcium-rich solution. It can recrystallize as calcium carbonate and fill the gap."
    }
  },
  {
    "id": "sink-trap",
    "category": "Engineering & Technology",
    "title": "The bend that keeps the sewer out",
    "question": "How does a bend in a pipe {keep sewer gas out?}",
    "tease": "The water sitting under a sink is not left over. It is there on purpose.",
    "hook": "Under a sink, the drainpipe dips down into a U shape, then climbs back up before heading into the wall. That bend is called a trap.",
    "core": [
      "Its job is to hold a little water in the bend after the sink drains. That water blocks gas from the sewer, which would otherwise rise into the house through the sink. A toilet has a trap too; there, you can see the water exposed on one side of it.",
      "The idea is old. In 1775, Alexander Cumming, a Scottish watchmaker, received the first UK patent for a flushing toilet. His invention centred on an S-shaped trap in the toilet’s pipe, with water resting in the bend."
    ],
    "deep": [
      "Water flowing down toward the sewer can create a pressure difference between the two sides of a trap. The sewer side of the bend can end up at lower pressure than the sink side. That can siphon the water down the pipe and leave the trap empty.",
      "So the drainage pipes in a home’s walls lead upward as well as down. With air free to reach both sides of the trap, both stay at the local atmospheric pressure, and siphoning is no longer an issue. Some of the pipes sticking out of a roof are these vents. They also let sewer gases escape and disperse high above the house.",
      "Cumming’s S-shaped pipe was later adapted into the U-bend; the Science Museum credits Thomas Crapper with that change. A trap like this is called a P trap."
    ],
    "sources": [
      {
        "label": "University of Houston, The Engines of Our Ingenuity — Traps and Vents (episode 3110)",
        "url": "https://engines.egr.uh.edu/episode/3110"
      },
      {
        "label": "The National Archives (UK) — Innovations in toilet design",
        "url": "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-topic/business-finance-and-innovation/toilet-design/"
      },
      {
        "label": "Science Museum Blog — A flushing story",
        "url": "https://blog.sciencemuseum.org.uk/a-flushing-story/"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 340",
      "placement": "idea",
      "alt": "Schematic cutaway of a sink trap, not to scale. The drain from the sink runs down into a U-shaped bend, climbs back up and turns sideways into a drainpipe in the wall. Water, shown as hatching, fills the bottom of the U. Sewer gas, shown as a dashed arrow, comes from the pipe in the wall and stops at the water's surface. The pipe in the wall leads down to the sewer and up, as a vent, to the roof.",
      "caption": "The water held in the bend blocks sewer gas, and the vent lets air reach both sides of the trap so that water is not siphoned away. Schematic, not to scale.",
      "shapes": [
        {
          "el": "polyline",
          "points": "40,30 70,60 160,60 190,30",
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M100,60 L100,190 A45,45 0 0 0 190,190 L190,150 L260,150",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M130,60 L130,190 A15,15 0 0 0 160,190 L160,120 L260,120",
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 260,
          "y1": 20,
          "x2": 260,
          "y2": 120,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 260,
          "y1": 150,
          "x2": 260,
          "y2": 330,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 290,
          "y1": 20,
          "x2": 290,
          "y2": 330,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 102,
          "y1": 156,
          "x2": 128,
          "y2": 156,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 162,
          "y1": 156,
          "x2": 188,
          "y2": 156,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 102,
          "y1": 164,
          "x2": 128,
          "y2": 164,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 162,
          "y1": 164,
          "x2": 188,
          "y2": 164,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 102,
          "y1": 172,
          "x2": 128,
          "y2": 172,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 162,
          "y1": 172,
          "x2": 188,
          "y2": 172,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 102,
          "y1": 180,
          "x2": 128,
          "y2": 180,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 162,
          "y1": 180,
          "x2": 188,
          "y2": 180,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 102,
          "y1": 188,
          "x2": 128,
          "y2": 188,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 162,
          "y1": 188,
          "x2": 188,
          "y2": 188,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 102.4,
          "y1": 196,
          "x2": 129.3,
          "y2": 196,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 160.7,
          "y1": 196,
          "x2": 187.6,
          "y2": 196,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 104.2,
          "y1": 204,
          "x2": 137.6,
          "y2": 204,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 152.4,
          "y1": 204,
          "x2": 185.8,
          "y2": 204,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 107.7,
          "y1": 212,
          "x2": 182.3,
          "y2": 212,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 113.5,
          "y1": 220,
          "x2": 176.5,
          "y2": 220,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 122.9,
          "y1": 228,
          "x2": 167.1,
          "y2": 228,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "line",
          "x1": 100,
          "y1": 150,
          "x2": 130,
          "y2": 150,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 160,
          "y1": 150,
          "x2": 190,
          "y2": 150,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "250,135 175,135 175,143",
          "tone": "ink",
          "dash": true
        },
        {
          "el": "polyline",
          "points": "169,137 175,145 181,137",
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 275,
          "y1": 62,
          "x2": 275,
          "y2": 24,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "268,32 275,22 282,32",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 275,
          "y1": 292,
          "x2": 275,
          "y2": 326,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "268,318 275,328 282,318",
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 115,
          "y": 52,
          "text": "sink",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 225,
          "y": 110,
          "text": "sewer gas",
          "note": true,
          "anchor": "middle"
        },
        {
          "x": 300,
          "y": 40,
          "text": "vent pipe"
        },
        {
          "x": 300,
          "y": 62,
          "text": "to the roof",
          "note": true
        },
        {
          "x": 300,
          "y": 322,
          "text": "to sewer",
          "note": true
        },
        {
          "x": 145,
          "y": 266,
          "text": "water held in the bend",
          "anchor": "middle"
        },
        {
          "x": 145,
          "y": 288,
          "text": "seals the pipe",
          "note": true,
          "anchor": "middle"
        }
      ]
    },
    "recall": {
      "prompt": "What does the water held in a sink trap do?",
      "reveal": "It seals the drain. With that water in place, gas from the sewer cannot rise into the house through the sink."
    }
  },
  {
    "id": "clockwise-shadow",
    "category": "History & Society",
    "title": "Clock hands that may follow a shadow",
    "question": "Why do clock hands turn {the way they do?}",
    "tease": "There is nothing natural or inevitable about the way clock hands turn. A likely explanation involves an older timekeeper: the sundial.",
    "hook": "Clock hands turn in the direction we call clockwise. Nothing forces them to, and clocks can be built to run the other way. The direction probably comes from sundials.",
    "core": [
      "When the sun crosses the southern sky from east to west, a sundial's shadow turns in the direction we now call clockwise.",
      "Brendan McWilliams, writing in The Irish Times, said it seems reasonable to assume that the first clockmakers took on this familiar pattern when they found other ways to measure and show the time. Country Life describes the claim this way: mechanical clocks were new and fighting for acceptance, so the easy path was to copy the sundial's shadow. That meant copying both how the hands moved and the order of the hours around the face. Country Life adds that there is no way to prove it."
    ],
    "deep": [
      "In the antipodes, on the far side of the world, the sun still rises in the east and goes down in the west. When the sun is to the north, McWilliams noted, a sundial's shadow can move anti-clockwise.",
      "Country Life argues that clockwise became the norm mainly because clockmaking was almost entirely the work of northern countries. It wonders whether clocks would turn the other way if inventors in the Southern Hemisphere had got there first.",
      "A few clocks do run the other way. Country Life names Paolo Uccello's clock in Florence's Duomo and the Hebrew-lettered clock on Prague's Jewish Town Hall. In 2014, the new clock on the building of Bolivia's national congress in La Paz was given anti-clockwise hands. Country Life calls them relatively rare exceptions. McWilliams noted that anti-clockwise clocks are occasionally found in pubs, as a novelty."
    ],
    "sources": [
      {
        "label": "The Irish Times — Why clocks are designed to rotate the way they do (Brendan McWilliams)",
        "url": "https://www.irishtimes.com/news/why-clocks-are-designed-to-rotate-the-way-they-do-1.334397"
      },
      {
        "label": "Country Life — Curious Questions: Why do clocks go clockwise? (Martin Fone)",
        "url": "https://countrylife.co.uk/luxury/curious-questions-why-do-clocks-go-clockwise-213343"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 400",
      "placement": "idea",
      "alt": "Two simplified sundials seen from above, north at the top, west on the left and east on the right; not to scale. Left, the sun is to the south, below the dial, and the shadow falls north from the centre. An arrow curving over the top of the dial from west to east shows the shadow turning clockwise. Right, the sun is to the north, above the dial, and the shadow falls south. The arrow curves under the dial from west to east, anti-clockwise.",
      "caption": "Simplified, not to scale. With the sun to the south, a sundial’s shadow turns clockwise; with the sun to the north, it turns anti-clockwise.",
      "shapes": [
        {
          "el": "circle",
          "cx": 100,
          "cy": 215,
          "r": 62,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 154,
          "y1": 215,
          "x2": 162,
          "y2": 215,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 146.8,
          "y1": 242,
          "x2": 153.7,
          "y2": 246,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 127,
          "y1": 261.8,
          "x2": 131,
          "y2": 268.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 100,
          "y1": 269,
          "x2": 100,
          "y2": 277,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 73,
          "y1": 261.8,
          "x2": 69,
          "y2": 268.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 53.2,
          "y1": 242,
          "x2": 46.3,
          "y2": 246,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 46,
          "y1": 215,
          "x2": 38,
          "y2": 215,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 53.2,
          "y1": 188,
          "x2": 46.3,
          "y2": 184,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 73,
          "y1": 168.2,
          "x2": 69,
          "y2": 161.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 100,
          "y1": 161,
          "x2": 100,
          "y2": 153,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 127,
          "y1": 168.2,
          "x2": 131,
          "y2": 161.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 146.8,
          "y1": 188,
          "x2": 153.7,
          "y2": 184,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 100,
          "cy": 215,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 100,
          "cy": 305,
          "r": 9,
          "tone": "gold",
          "fill": true
        },
        {
          "el": "line",
          "x1": 100,
          "y1": 215,
          "x2": 100,
          "y2": 173,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 24,215 A 76 76 0 0 1 176,215",
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "170,207 176,215 182,207",
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 300,
          "cy": 225,
          "r": 62,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 354,
          "y1": 225,
          "x2": 362,
          "y2": 225,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 346.8,
          "y1": 252,
          "x2": 353.7,
          "y2": 256,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 327,
          "y1": 271.8,
          "x2": 331,
          "y2": 278.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 300,
          "y1": 279,
          "x2": 300,
          "y2": 287,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 273,
          "y1": 271.8,
          "x2": 269,
          "y2": 278.7,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 253.2,
          "y1": 252,
          "x2": 246.3,
          "y2": 256,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 246,
          "y1": 225,
          "x2": 238,
          "y2": 225,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 253.2,
          "y1": 198,
          "x2": 246.3,
          "y2": 194,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 273,
          "y1": 178.2,
          "x2": 269,
          "y2": 171.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 300,
          "y1": 171,
          "x2": 300,
          "y2": 163,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 327,
          "y1": 178.2,
          "x2": 331,
          "y2": 171.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 346.8,
          "y1": 198,
          "x2": 353.7,
          "y2": 194,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 300,
          "cy": 225,
          "r": 4,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 300,
          "cy": 135,
          "r": 9,
          "tone": "gold",
          "fill": true
        },
        {
          "el": "line",
          "x1": 300,
          "y1": 225,
          "x2": 300,
          "y2": 267,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 224,225 A 76 76 0 0 0 376,225",
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "370,233 376,225 382,233",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 100,
          "y": 30,
          "text": "Sun to the south",
          "anchor": "middle"
        },
        {
          "x": 100,
          "y": 54,
          "text": "shadow turns",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 100,
          "y": 76,
          "text": "clockwise",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 300,
          "y": 30,
          "text": "Sun to the north",
          "anchor": "middle"
        },
        {
          "x": 300,
          "y": 54,
          "text": "shadow turns",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 300,
          "y": 76,
          "text": "anti-clockwise",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 30,
          "y": 220,
          "text": "W",
          "anchor": "middle"
        },
        {
          "x": 170,
          "y": 220,
          "text": "E",
          "anchor": "middle"
        },
        {
          "x": 230,
          "y": 230,
          "text": "W",
          "anchor": "middle"
        },
        {
          "x": 370,
          "y": 230,
          "text": "E",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 372,
          "text": "seen from above, north at top",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 200,
          "y": 394,
          "text": "not to scale",
          "anchor": "middle",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why do clock hands most likely turn clockwise?",
      "reveal": "Probably because early clocks followed sundials. When the sun crosses the southern sky, a sundial's shadow moves clockwise. The historical link remains unproven."
    }
  },
  {
    "id": "ampersand-name",
    "category": "Arts & Culture",
    "title": "How & got its name",
    "question": "Why is the & symbol {called an ampersand?}",
    "tease": "The symbol began as a Latin word written as one character. Its name came much later, from the way schoolchildren once recited the alphabet.",
    "hook": "The & sign is far older than its name. The shape goes back to Roman times. The word ampersand grew out of a classroom habit, from when & was taught with the alphabet.",
    "core": [
      "The shape began as a ligature: two or more letters joined into a single character. Someone joined the letters e and t, which spell et, the Latin word for “and.” One early example is graffiti in Pompeii, so it was written no later than the eruption of Mount Vesuvius in 79 AD.",
      "Children learning their ABCs once recited & as an extra character after Z; Dictionary.com places this in the early 1800s. Ending with “X, Y, Z, and” would have been confusing. So they said “and per se and”: in effect, “& on its own is the word and.” Run together, the phrase became one word: ampersand."
    ],
    "deep": [
      "Per se means “by itself.” From the late Middle Ages, it was attached to single letters that also served as words, such as A and I. Saying “per se” made it clear that you meant the letter, not the word.",
      "Merriam-Webster dates the earliest known English use of the word ampersand to the late 18th century. Dictionary.com puts it another way: the shape is more than 1,500 years older than its name. Dictionary.com calls a word that comes from a mistaken pronunciation a mondegreen.",
      "In the first century, Roman scribes writing in cursive linked the E and the T. The Pompeii graffiti is anonymous. Merriam-Webster adds that a 19th-century alphabet was very likely to have a 27th member: &. The symbol also turns up in “&c,” another way of writing etc."
    ],
    "sources": [
      {
        "label": "Merriam-Webster — How the & Came by its Name",
        "url": "https://www.merriam-webster.com/grammar/the-history-of-ampersand"
      },
      {
        "label": "Dictionary.com — What Character Was Removed From The Alphabet?",
        "url": "https://www.dictionary.com/e/ampersand/"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "placement": "idea",
      "alt": "A simple diagram in three parts. At the top, the end of an old schoolroom alphabet: X, Y, Z, and then &. In the middle, the recited phrase “and per se and” with an arrow down to the single word ampersand, showing how the phrase ran together. At the bottom, a short vertical timeline with three dots, not to scale: by 79 AD, an & in graffiti at Pompeii; the late 1700s, the earliest known English use of the word; the 1800s, when ABCs ended with &.",
      "caption": "The shape is ancient; the name came from reciting it at the end of the alphabet. Timeline not to scale.",
      "shapes": [
        {
          "el": "rect",
          "x": 120,
          "y": 22,
          "width": 160,
          "height": 44,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 200,
          "y1": 126,
          "x2": 200,
          "y2": 160,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "193,152 200,160 207,152",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 60,
          "y1": 244,
          "x2": 60,
          "y2": 316,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 244,
          "r": 6,
          "tone": "gold",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 280,
          "r": 6,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 316,
          "r": 6,
          "tone": "accent",
          "fill": true
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 50,
          "text": "X   Y   Z   &",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 88,
          "text": "how ABCs once ended",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 200,
          "y": 116,
          "text": "“and per se and”",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 184,
          "text": "ampersand",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 204,
          "text": "the phrase runs together",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 80,
          "y": 249,
          "text": "by 79 AD: & in Pompeii graffiti",
          "anchor": "start"
        },
        {
          "x": 80,
          "y": 285,
          "text": "late 1700s: word first known",
          "anchor": "start"
        },
        {
          "x": 80,
          "y": 321,
          "text": "1800s: ABCs end with &",
          "anchor": "start"
        }
      ]
    },
    "recall": {
      "prompt": "Where does the name ampersand come from?",
      "reveal": "Children reciting the alphabet ended it with &, called “and per se and”: & by itself is the word and. Slurred together, the phrase became ampersand."
    }
  },
  {
    "id": "zipper-slider",
    "category": "Engineering & Technology",
    "title": "The sliding wedges that close a zipper",
    "question": "How does one small slider {lock a zipper shut?}",
    "tease": "Tug the two sides of a closed zipper and it holds. Move the slider down and it comes apart easily.",
    "hook": "Each tooth on a zipper combines a hook and a hollow. When the zipper is closed, each hook on one side sits in a hollow on the other side.",
    "core": [
      "The slider that joins them is a set of wedges. As it moves up, the two rows of teeth have to enter at a set angle, and the slider’s slanted inner edges squeeze them together. The rows are offset from each other, so each hollow drops onto a hook in turn.",
      "Once joined, the teeth are very difficult to pull apart. The slider opens them instead. Moving down, a wedge shaped like a plow pushes on the sloped edges of the hooks and tips each tooth off the one below it."
    ],
    "deep": [
      "On August 29, 1893, Whitcomb Judson of Chicago received a patent for a fastener he called the clasp-locker. It was a series of separate clasps. He showed it at the World’s Fair in Chicago that year, but the public mostly ignored it. The fasteners sold by the company he helped start tended to pop open under stress.",
      "In 1906, that company hired an engineer named Gideon Sundback. “The great need was to eliminate the hooks,” he later said. His design gave each tooth an indent and a bump, so the teeth could lock together and be joined again by the slider. He received a patent for it on March 20, 1917.",
      "The word came later, from footwear. In 1923 the B.F. Goodrich company began selling rubber boots that used the fastener, and it named them after the sound the fastener made: the Zipper."
    ],
    "sources": [
      {
        "label": "HowStuffWorks — The Track",
        "url": "https://science.howstuffworks.com/innovation/everyday-innovations/zipper2.htm"
      },
      {
        "label": "Lemelson-MIT — Whitcomb Judson",
        "url": "https://lemelson.mit.edu/resources/whitcomb-judson"
      },
      {
        "label": "Scientific American — Google Pays Homage to Zipper Engineer Gideon Sundback",
        "url": "https://www.scientificamerican.com/blog/observations/google-pays-homage-to-zipper-engineer-gideon-sundback/"
      },
      {
        "label": "National Inventors Hall of Fame — How Gideon Sundback Perfected the Zipper",
        "url": "https://www.invent.org/blog/inventors/gideon-sundback-zipper"
      },
      {
        "label": "Smithsonian National Museum of American History — Sundback’s Modern Slide Zipper Patent Model, 1915",
        "url": "https://www.si.edu/object/nmah_860486"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 390",
      "placement": "idea",
      "shapes": [
        {
          "el": "line",
          "x1": 176,
          "y1": 150,
          "x2": 96,
          "y2": 24,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 224,
          "y1": 150,
          "x2": 304,
          "y2": 24,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 180,
          "y1": 232,
          "x2": 180,
          "y2": 356,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 220,
          "y1": 232,
          "x2": 220,
          "y2": 356,
          "tone": "muted"
        },
        {
          "el": "rect",
          "x": 165.1,
          "y": 132,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 218.9,
          "y": 144,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 149.9,
          "y": 108,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 234.1,
          "y": 120,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 134.6,
          "y": 84,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 249.4,
          "y": 96,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 119.4,
          "y": 60,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 264.6,
          "y": 72,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 104.2,
          "y": 36,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 279.8,
          "y": 48,
          "width": 16,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 181,
          "y": 238,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 193,
          "y": 253,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 181,
          "y": 268,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 193,
          "y": 283,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 181,
          "y": 298,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 193,
          "y": 313,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 181,
          "y": 328,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "rect",
          "x": 193,
          "y": 343,
          "width": 26,
          "height": 9,
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M138 148 L262 148 L238 232 L162 232 Z",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 150,
          "y1": 176,
          "x2": 176,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "166,197 177,197 174,187",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 250,
          "y1": 176,
          "x2": 224,
          "y2": 196,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "234,197 223,197 226,187",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 290,
          "y1": 300,
          "x2": 290,
          "y2": 244,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "282,254 290,244 298,254",
          "tone": "ink"
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 20,
          "text": "open",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 268,
          "y": 196,
          "text": "slider"
        },
        {
          "x": 302,
          "y": 266,
          "text": "slide up"
        },
        {
          "x": 302,
          "y": 288,
          "text": "to close"
        },
        {
          "x": 170,
          "y": 300,
          "text": "each hollow",
          "anchor": "end"
        },
        {
          "x": 170,
          "y": 322,
          "text": "settles on a hook",
          "anchor": "end"
        },
        {
          "x": 200,
          "y": 376,
          "text": "closed",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 10,
          "y": 196,
          "text": "slanted edges",
          "note": true
        },
        {
          "x": 10,
          "y": 218,
          "text": "press rows in",
          "note": true
        },
        {
          "x": 392,
          "y": 376,
          "text": "not to scale",
          "anchor": "end",
          "note": true
        }
      ],
      "alt": "Schematic of a zipper slider seen from the front, enlarged and not to scale. Above the slider the two rows of teeth on their tapes spread apart: the zipper is open. The slider is a tapering channel; its slanted inner edges, marked with arrows, press the rows toward each other. Below the slider the teeth of the two rows alternate and mesh at the centre line: the zipper is closed. An arrow shows the slider moving up to close it.",
      "caption": "Moving up, the slider's slanted edges press the two staggered rows together, so each hollow settles onto a hook. Pulled down, a plow-shaped wedge inside the slider pushes them apart. Enlarged, not to scale."
    },
    "recall": {
      "prompt": "What does a zipper’s slider do to the teeth as it moves up?",
      "reveal": "Its slanted inner edges squeeze the two offset rows of teeth together, so each hollow drops onto a hook in turn."
    }
  },
  {
    "id": "snow-hush",
    "category": "Science & Nature",
    "title": "The hush after fresh snow",
    "question": "Why does the world sound so quiet {after fresh snow?}",
    "tease": "Fresh snow can make a neighborhood sound hushed. Once its surface turns smooth and hard, sounds can seem clearer and carry farther.",
    "hook": "After a fresh snowfall, the outdoors can sound hushed. Part of that may be fewer people venturing outside. But the snow itself also absorbs sound.",
    "core": [
      "Fresh snow is porous. David Herrin, a University of Kentucky engineering professor who studies acoustics, compares it in some ways to commercial sound-absorbing foam. Michigan State University Extension explains that snowflakes have open space in their six-sided crystal structure. That open space acts as a sound buffer.",
      "Herrin says that in the audible range, a couple of inches of snow absorbs roughly 60 percent of sound on average. In his words, snow is a pretty good sound absorber. Rain is different: it falls faster and makes a sound when it hits the ground or another surface."
    ],
    "deep": [
      "The effect changes as snow ages. Colorado State University climatologist Nolan Doesken wrote that the surface can become smooth and hard over time, or after strong winds. Then it helps reflect sound waves, and sounds may seem clearer and travel farther.",
      "Melting changes it too. According to MSU Extension, when snow melts, the spaces between the crystals shrink and the silence of fresh snow goes away. As snow turns into ice, it can even make sounds louder, because it reflects sound waves instead of absorbing them.",
      "Falling snow is quiet as well. Snowflakes are not very dense, and they tend to drift to the ground. Compared with rain, falling snow barely makes a sound. A storm with wind and sleet, though, can make people forget that calm. Part of the hush may also come from people staying indoors."
    ],
    "sources": [
      {
        "label": "University of Kentucky UKNow — The Science Behind Snow's Serenity",
        "url": "https://uknow.uky.edu/campus-news/science-behind-snows-serenity"
      },
      {
        "label": "Colorado State University — Ask Tom Why (Nolan Doesken)",
        "url": "https://newsmediarelations.colostate.edu/inthenews/ask-tom-why/"
      },
      {
        "label": "Michigan State University Extension — Snow science: Silent snow",
        "url": "https://www.canr.msu.edu/news/snow_science_silent_snow"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 360",
      "placement": "idea",
      "alt": "Two simplified side views of snow on the ground, not to scale. Left, fresh porous snow: a layer drawn full of small open spaces, with three sound arrows that run down into the layer and end inside it, because the open spaces in fresh snow absorb sound. Right, smooth hard snow: a solid band, with one sound arrow that comes down, strikes the surface and bounces back up, because the hard surface reflects sound.",
      "caption": "Simplified, not to scale. Fresh, porous snow absorbs much of the sound that reaches it; a smooth, hard surface helps reflect it.",
      "shapes": [
        {
          "el": "line",
          "x1": 10,
          "y1": 280,
          "x2": 190,
          "y2": 280,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 10,
          "y1": 200,
          "x2": 190,
          "y2": 200,
          "tone": "muted",
          "dash": true
        },
        {
          "el": "circle",
          "cx": 18,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 32,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 46,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 88,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 102,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 116,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 130,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 144,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 158,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 172,
          "cy": 212,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 25,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 39,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 53,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 67,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 81,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 95,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 109,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 123,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 137,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 151,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 165,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 179,
          "cy": 226,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 18,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 32,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 46,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 88,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 102,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 116,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 130,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 144,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 158,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 172,
          "cy": 240,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 25,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 39,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 53,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 67,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 81,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 95,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 109,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 123,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 137,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 151,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 165,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 179,
          "cy": 254,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 18,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 32,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 46,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 60,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 74,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 88,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 102,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 116,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 130,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 144,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 158,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 172,
          "cy": 268,
          "r": 4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 35,
          "y1": 110,
          "x2": 55,
          "y2": 228,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "48,222 55,228 59,220",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 80,
          "y1": 110,
          "x2": 100,
          "y2": 228,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "93,222 100,228 104,220",
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 125,
          "y1": 110,
          "x2": 145,
          "y2": 228,
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "138,222 145,228 149,220",
          "tone": "accent"
        },
        {
          "el": "rect",
          "x": 210,
          "y": 250,
          "width": 180,
          "height": 30,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 210,
          "y1": 280,
          "x2": 390,
          "y2": 280,
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "240,110 290,250 340,110",
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "332,118 340,110 342,121",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 100,
          "y": 40,
          "text": "Fresh, porous snow",
          "anchor": "middle"
        },
        {
          "x": 100,
          "y": 62,
          "text": "sound is absorbed",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 100,
          "y": 312,
          "text": "open spaces buffer sound",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 300,
          "y": 40,
          "text": "Smooth, hard snow",
          "anchor": "middle"
        },
        {
          "x": 300,
          "y": 62,
          "text": "sound is reflected",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 20,
          "y": 100,
          "text": "sound",
          "note": true
        },
        {
          "x": 220,
          "y": 100,
          "text": "sound",
          "note": true
        },
        {
          "x": 390,
          "y": 345,
          "text": "not to scale",
          "anchor": "end",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why does fresh snow make things sound quieter?",
      "reveal": "Fresh snow is porous, so it absorbs much of the sound that reaches it. When its surface turns smooth and hard, or the snow turns to ice, it reflects sound instead."
    }
  },
  {
    "id": "leap-century",
    "category": "History & Society",
    "title": "The leap years we skip",
    "question": "Why was 2000 a leap year {but 1900 wasn't?}",
    "tease": "A leap day every four years slightly overshoots the seasons. Under the Gregorian rule of 1582, most century years skip their leap day to keep the calendar in step.",
    "hook": "A leap day every four years sounds tidy, but it adds a little too much time. So under today's calendar, most years ending in 00 are not leap years.",
    "core": [
      "The cycle of the seasons, the tropical year, lasts about 365.2422 days. Julius Caesar established the Julian calendar in 46 BC. Its rule of a leap day every fourth year was meant to give an average year of 365.25 days. That made the average year about 11 minutes too long.",
      "The US Naval Observatory notes that over a century, the gap grows to a little more than three quarters of a day. In 1582, Pope Gregory XIII reformed the calendar. Years divisible by 4 stayed leap years, except century years, which now had to be divisible by 400."
    ],
    "deep": [
      "That is why, in the Gregorian calendar, 1700, 1800 and 1900 were not leap years, even though each divides by 4, while 1600 and 2000 were. The next century year to skip its leap day is 2100; 2400 will keep it.",
      "The reform also dropped 10 days from the calendar of the time. Not every country switched at once. Britain and its colonies adopted the Gregorian calendar only in 1752, and Royal Museums Greenwich says 11 days were “lost” that September.",
      "The fix is close, though not perfect. The average Gregorian year works out to 365.2425 days, a little longer than the tropical year. NASA puts the leftover error at about one day every 3,333 years. The Naval Observatory says it will take about 3,300 years for the calendar to drift a full day from the seasons."
    ],
    "sources": [
      {
        "label": "NASA Glenn Research Center — Calendar Calculations",
        "url": "https://www.grc.nasa.gov/www/K-12/Numbers/Math/Mathematical_Thinking/calendar_calculations.htm"
      },
      {
        "label": "Royal Museums Greenwich — Which years are leap years and can you have leap seconds?",
        "url": "https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds"
      },
      {
        "label": "US Naval Observatory — Leap Years",
        "url": "https://aa.usno.navy.mil/faq/leap_years"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 260",
      "placement": "idea",
      "alt": "A row of six circles for the century years 1600, 1700, 1800, 1900, 2000 and 2100, spaced a century apart along a line. The circles for 1600 and 2000 are filled in, because those years are divisible by 400 and were leap years. The circles for 1700, 1800, 1900 and 2100 are open, because those years skip their leap day under the Gregorian rule. A key below explains filled and open circles.",
      "caption": "Under the 1582 Gregorian rule, a century year is a leap year only if it divides evenly by 400.",
      "shapes": [
        {
          "el": "line",
          "x1": 20,
          "y1": 110,
          "x2": 380,
          "y2": 110,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 40,
          "cy": 110,
          "r": 14,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 104,
          "cy": 110,
          "r": 14,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 168,
          "cy": 110,
          "r": 14,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 232,
          "cy": 110,
          "r": 14,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 296,
          "cy": 110,
          "r": 14,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 360,
          "cy": 110,
          "r": 14,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 40,
          "cy": 196,
          "r": 8,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 40,
          "cy": 228,
          "r": 8,
          "tone": "muted"
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 40,
          "text": "Century years under the 1582 rule",
          "anchor": "middle"
        },
        {
          "x": 200,
          "y": 62,
          "text": "leap only if divisible by 400",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 40,
          "y": 152,
          "text": "1600",
          "anchor": "middle"
        },
        {
          "x": 104,
          "y": 152,
          "text": "1700",
          "anchor": "middle"
        },
        {
          "x": 168,
          "y": 152,
          "text": "1800",
          "anchor": "middle"
        },
        {
          "x": 232,
          "y": 152,
          "text": "1900",
          "anchor": "middle"
        },
        {
          "x": 296,
          "y": 152,
          "text": "2000",
          "anchor": "middle"
        },
        {
          "x": 360,
          "y": 152,
          "text": "2100",
          "anchor": "middle"
        },
        {
          "x": 58,
          "y": 201,
          "text": "leap year (divisible by 400)",
          "anchor": "start",
          "note": true
        },
        {
          "x": 58,
          "y": 233,
          "text": "leap day skipped",
          "anchor": "start",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why are most century years not leap years?",
      "reveal": "A leap day every four years makes the calendar slightly too long. Under the Gregorian rule of 1582, a century year is a leap year only if it divides by 400, like 2000 but not 1900."
    }
  },
  {
    "id": "pencil-lead",
    "category": "Arts & Culture",
    "title": "The lead pencil with no lead",
    "question": "Why do we call it pencil lead {when there's no lead?}",
    "tease": "A pencil's core is graphite, not lead. Early pencils were called lead pencils because people mistook graphite for a form of lead.",
    "hook": "The core of a pencil is not lead and contains none. It is graphite. People in the 1500s mistook it for lead, and the name outlived the mistake.",
    "core": [
      "In the 1500s, a deposit of unusually pure graphite turned up in Borrowdale, in England's Lake District. The British Library gives the year as 1564. People took the material for a kind of lead ore and called it plumbago, meaning “lead-like.” Early pencils became known as lead pencils.",
      "Farmers found an early use: marking their sheep. Graphite proved so soft and brittle that it needed a holder, but it was valued for leaving a darker mark than lead. Graphite is a form of carbon, yet the old name stayed."
    ],
    "deep": [
      "Borrowdale's graphite was heavily controlled by the British government, and access to it was restricted. Nicolas-Jacques Conté, a scientist serving in Napoleon Bonaparte's army, developed a new method. He mixed powdered graphite with clay and heated the mixture in a kiln. The British Library dates this modern pencil to 1795.",
      "The recipe had a bonus. By changing the balance of graphite and clay, makers could control how hard or soft a pencil's core would be. The Met notes that today's pencils remain remarkably similar to Conté's original recipe. The British Library adds one more link to the name: some earlier writing tools were made of lead, and it calls our word for the core erroneous.",
      "Graphite marks paper because of its structure. Its carbon atoms are arranged in loose, stacked sheets, which slide over one another and leave a dark mark. In the Met's description, graphite's disk-like particles slide readily past each other, so it marks paper easily."
    ],
    "sources": [
      {
        "label": "British Library (Alan E. Cole) — The history of the pencil",
        "url": "https://www.bl.uk/stories/blogs/posts/the-history-of-the-pencil"
      },
      {
        "label": "KCAI Underground Art Store — The History of the Pencil: Innovation in Graphite and Wood",
        "url": "https://artsupplies.kcai.edu/blogs/messages-from-the-kcai-underground/the-history-of-the-pencil-innovation-in-graphite-a/"
      },
      {
        "label": "The Metropolitan Museum of Art — Graphite (Materials and Techniques)",
        "url": "https://www.metmuseum.org/en/perspectives/materials-and-techniques-drawing-graphite"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 380",
      "placement": "idea",
      "alt": "A simple drawing, not to scale. At the top, a pencil seen from the side: a wooden casing with a sharpened tip, and a core running through its middle, labelled graphite mixed with clay, with a note that there is no lead inside. Below, a magnified circle of graphite drawn as stacked horizontal sheets, one sheet shifted to the side, labelled loose carbon sheets that slide over one another.",
      "caption": "Simplified, not to scale. A pencil's core is graphite and clay; graphite's loose carbon sheets slide over one another, leaving a mark.",
      "shapes": [
        {
          "el": "rect",
          "x": 30,
          "y": 96,
          "width": 270,
          "height": 48,
          "tone": "muted"
        },
        {
          "el": "path",
          "d": "M300 96 L366 120 L300 144",
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 120,
          "x2": 356,
          "y2": 120,
          "tone": "accent"
        },
        {
          "el": "path",
          "d": "M348 115 L366 120 L348 125 Z",
          "tone": "accent",
          "fill": true
        },
        {
          "el": "line",
          "x1": 180,
          "y1": 124,
          "x2": 180,
          "y2": 160,
          "tone": "ink"
        },
        {
          "el": "circle",
          "cx": 110,
          "cy": 290,
          "r": 62,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 66,
          "y1": 262,
          "x2": 154,
          "y2": 262,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 56,
          "y1": 280,
          "x2": 164,
          "y2": 280,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 74,
          "y1": 298,
          "x2": 192,
          "y2": 298,
          "tone": "accent"
        },
        {
          "el": "line",
          "x1": 56,
          "y1": 316,
          "x2": 164,
          "y2": 316,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 66,
          "y1": 334,
          "x2": 154,
          "y2": 334,
          "tone": "muted"
        },
        {
          "el": "polyline",
          "points": "184,292 192,298 184,304",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 30,
          "y": 84,
          "text": "wood casing",
          "anchor": "start",
          "note": true
        },
        {
          "x": 180,
          "y": 178,
          "text": "core: graphite + clay",
          "anchor": "middle"
        },
        {
          "x": 180,
          "y": 198,
          "text": "no lead inside",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 206,
          "y": 262,
          "text": "graphite, magnified",
          "anchor": "start"
        },
        {
          "x": 206,
          "y": 284,
          "text": "loose carbon sheets",
          "anchor": "start",
          "note": true
        },
        {
          "x": 206,
          "y": 320,
          "text": "slide over one another",
          "anchor": "start",
          "note": true
        },
        {
          "x": 390,
          "y": 370,
          "text": "not to scale",
          "anchor": "end",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "What is pencil lead really made of?",
      "reveal": "Graphite, a form of carbon, mixed with clay. People in the 1500s mistook graphite for lead, and the name stuck."
    }
  },
  {
    "id": "phantom-jams",
    "category": "Engineering & Technology",
    "title": "The traffic jam with nothing in the way",
    "question": "Why can traffic jam up {with nothing in the way?}",
    "tease": "Some traffic jams have no accident or bottleneck behind them. In dense traffic, one small disturbance can grow into a jam by itself.",
    "hook": "Sometimes road traffic jams up with no accident or bottleneck ahead. Researchers have a name for this: a phantom traffic jam.",
    "core": [
      "In dense traffic, a small disturbance can grow quickly. A driver who brakes too hard, or gets too close to another car, can start it. The disturbance can become a full, self-sustaining jam.",
      "A 2008 study tested this on a circular track 230 meters around, at Nakanihon Automotive College. The researchers placed 22 cars around it with almost uniform spacing and asked the drivers to cruise at about 30 kilometers per hour. A jam formed anyway. It moved around the track in the opposite direction to the cars."
    ],
    "deep": [
      "At first the traffic flowed freely. After some time, small changes appeared in the gaps between cars, and they grew. Finally, several cars had to stop completely for a moment.",
      "Cars inside the jam stopped, while cars outside it moved freely at about 40 kilometers per hour. The jam itself moved backward at roughly 20 kilometers per hour. The study's authors write that a bottleneck is only a trigger, not the real origin of a jam.",
      "In 2009, a team that included MIT mathematicians reported its findings on these jams in the journal Physical Review E. The team calls them jamitons. The mathematics of jamitons closely resembles the equations for detonation waves produced by explosions. According to the team, jamitons always travel more slowly than the individual vehicles. In one of the team's models, cars brake suddenly on reaching a jamiton, then speed up again as they leave it. In a smoother model, they brake earlier and more gently."
    ],
    "sources": [
      {
        "label": "MIT News — phantom traffic jams and jamitons (June 9, 2009)",
        "url": "https://news.mit.edu/2009/traffic-0609"
      },
      {
        "label": "MIT Department of Mathematics — Traffic Modeling: Phantom Traffic Jams and Traveling Jamitons",
        "url": "https://math.mit.edu/traffic/"
      },
      {
        "label": "Sugiyama et al., New Journal of Physics (2008) — Traffic jams without bottlenecks (Osaka University repository)",
        "url": "https://ir.library.osaka-u.ac.jp/repo/ouka/all/93262/NewJPhys_10_033001.pdf"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 405",
      "placement": "idea",
      "alt": "Schematic top view of the circular test track, not to scale. Dots stand for the 22 cars on a ring 230 meters around. Most are spread out around the ring; a few, drawn in the accent colour, are bunched together at the upper left: the jam. An arrow outside the ring shows the direction the cars drive. A second arrow inside the ring, next to the bunched cars, runs the opposite way: the jam moves backward around the track at about 20 kilometers per hour, while cars outside it move freely at about 40 kilometers per hour.",
      "caption": "The 2008 track test, simplified and not to scale. The cars drive one way round the ring, while the jam itself moves the other way, at about 20 km/h.",
      "shapes": [
        {
          "el": "circle",
          "cx": 135,
          "cy": 170,
          "r": 112,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 135,
          "cy": 170,
          "r": 88,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 41,
          "cy": 135.8,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 45.5,
          "cy": 125.4,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 51.1,
          "cy": 115.5,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 57.8,
          "cy": 106.4,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 65.5,
          "cy": 98.1,
          "r": 5,
          "tone": "accent",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 82.8,
          "cy": 84.7,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 102.4,
          "cy": 75.4,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 136.2,
          "cy": 70,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 169.7,
          "cy": 76.2,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 199.3,
          "cy": 93.4,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 221.3,
          "cy": 119.5,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 233.3,
          "cy": 151.5,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 233.8,
          "cy": 185.6,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 222.7,
          "cy": 218,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 201.5,
          "cy": 244.7,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 172.5,
          "cy": 262.7,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 139.1,
          "cy": 269.9,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 105.2,
          "cy": 265.5,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 74.8,
          "cy": 249.9,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 51.5,
          "cy": 225,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 37.8,
          "cy": 193.6,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "circle",
          "cx": 35.5,
          "cy": 159.5,
          "r": 5,
          "tone": "ink",
          "fill": true
        },
        {
          "el": "path",
          "d": "M 177.4,53.5 A 124 124 0 0 1 251.5,127.6",
          "tone": "ink"
        },
        {
          "el": "polyline",
          "points": "254.4,118 251.5,127.6 243.1,122.1",
          "tone": "ink"
        },
        {
          "el": "path",
          "d": "M 109.7,100.5 A 74 74 0 0 0 63.5,150.8",
          "tone": "accent"
        },
        {
          "el": "polyline",
          "points": "59.8,141.6 63.5,150.8 71.4,144.7",
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 135,
          "y": 164,
          "text": "circular track,",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 135,
          "y": 186,
          "text": "230 m around",
          "anchor": "middle",
          "note": true
        },
        {
          "x": 262,
          "y": 40,
          "text": "22 cars drive"
        },
        {
          "x": 262,
          "y": 62,
          "text": "this way"
        },
        {
          "x": 10,
          "y": 318,
          "text": "the jam moves backward,"
        },
        {
          "x": 10,
          "y": 340,
          "text": "about 20 km/h"
        },
        {
          "x": 10,
          "y": 370,
          "text": "cars outside the jam: about 40 km/h",
          "note": true
        },
        {
          "x": 390,
          "y": 394,
          "text": "not to scale",
          "anchor": "end",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "What can turn dense traffic into a jam with nothing in the way?",
      "reveal": "A small disturbance, such as one driver braking too hard. In dense traffic it can grow into a self-sustaining jam that travels backward along the road."
    }
  },
  {
    "id": "mercator-greenland",
    "category": "History & Society",
    "title": "Why Greenland looks so big",
    "question": "Why does Greenland look {as big as Africa} on many maps?",
    "tease": "The familiar Mercator map was made for sailors. Keeping compass directions straight meant stretching areas, more and more toward the poles.",
    "hook": "On a Mercator world map, Greenland and Africa look roughly the same size. In reality, Africa is about 14 times larger. The map was designed for navigation, not for comparing sizes.",
    "core": [
      "Gerardus Mercator published his world map in 1569. A navigator wants to set one compass bearing and keep it, and a route that does so is called a rhumb line. Mercator's map makes every rhumb line straight, so a straight line on it shows one constant compass direction.",
      "The US Geological Survey says no flat map can show the whole Earth as truly as a globe, so every flat map distorts something. Mercator's map keeps angles true but distorts area. On his map, the USGS notes, distances and areas are grossly distorted near the poles."
    ],
    "deep": [
      "The stretching grows with latitude. WorldAtlas explains that the map stretches everything at a given latitude by the same factor east to west and north to south, so areas grow by that factor squared. At 45 degrees, areas are inflated about 2 times; at 60 degrees, about 4; at 70 degrees, about 8.6; at 80 degrees, about 33.",
      "Greenland runs from about 59.8 to about 83.6 degrees north, so its area factor climbs from about 3.9 at its southern tip to about 81.5 at its northern tip. Africa straddles the equator, where the factor is 1, so it is drawn close to its true relative size.",
      "On a true Mercator projection, the poles would sit at infinity, so they cannot be shown at all. Nature Index notes that the projection was made as a tool for sailors, not as a teaching aid."
    ],
    "sources": [
      {
        "label": "US Geological Survey — How are different map projections used?",
        "url": "https://usgs.gov/faqs/how-are-different-map-projections-used"
      },
      {
        "label": "Nature Index (Bec Crew) — This animated map shows the true size of each country",
        "url": "https://www.nature.com/nature-index/news-blog/data-visualisation-animated-map-mercater-projection-true-size-countries"
      },
      {
        "label": "WorldAtlas (Ryan Barrett) — Why Greenland Looks So Big On Maps",
        "url": "https://www.worldatlas.com/geography/why-greenland-looks-so-big-on-maps.html"
      }
    ],
    "visual": {
      "type": "plate",
      "viewBox": "0 0 400 350",
      "placement": "idea",
      "alt": "A simplified Mercator grid. Vertical meridians are evenly spaced. Horizontal lines mark the equator and 45, 60, 70 and 80 degrees north at true Mercator spacing, so each degree of latitude takes up more height toward the top. Circles that would all be the same size on a globe are drawn at the equator, 45, 60 and 70 degrees, and they grow larger toward the top. Labels give the area multiplier: 1 at the equator, 2 at 45 degrees, about 4 at 60 degrees, 8.6 at 70 degrees and 33 at 80 degrees.",
      "caption": "On a Mercator map the same small circle grows toward the poles; area is inflated by the multiplier shown at each latitude.",
      "shapes": [
        {
          "el": "line",
          "x1": 30,
          "y1": 300,
          "x2": 290,
          "y2": 300,
          "tone": "ink"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 211.9,
          "x2": 290,
          "y2": 211.9,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 168.3,
          "x2": 290,
          "y2": 168.3,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 126.5,
          "x2": 290,
          "y2": 126.5,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 56.4,
          "x2": 290,
          "y2": 56.4,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 30,
          "y1": 56.4,
          "x2": 30,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 95,
          "y1": 56.4,
          "x2": 95,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 160,
          "y1": 56.4,
          "x2": 160,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 225,
          "y1": 56.4,
          "x2": 225,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "line",
          "x1": 290,
          "y1": 56.4,
          "x2": 290,
          "y2": 300,
          "tone": "muted"
        },
        {
          "el": "circle",
          "cx": 160,
          "cy": 300,
          "r": 8,
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 160,
          "cy": 211.9,
          "r": 11.3,
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 160,
          "cy": 168.3,
          "r": 16,
          "tone": "accent"
        },
        {
          "el": "circle",
          "cx": 160,
          "cy": 126.5,
          "r": 23.4,
          "tone": "accent"
        }
      ],
      "labels": [
        {
          "x": 200,
          "y": 26,
          "text": "A Mercator grid",
          "anchor": "middle"
        },
        {
          "x": 298,
          "y": 61.4,
          "text": "80°: area ×33",
          "anchor": "start",
          "note": true
        },
        {
          "x": 298,
          "y": 131.5,
          "text": "70°: area ×8.6",
          "anchor": "start",
          "note": true
        },
        {
          "x": 298,
          "y": 173.3,
          "text": "60°: area ×4",
          "anchor": "start",
          "note": true
        },
        {
          "x": 298,
          "y": 216.9,
          "text": "45°: area ×2",
          "anchor": "start",
          "note": true
        },
        {
          "x": 298,
          "y": 305,
          "text": "equator: ×1",
          "anchor": "start",
          "note": true
        },
        {
          "x": 160,
          "y": 334,
          "text": "circles equal in size on the globe",
          "anchor": "middle",
          "note": true
        }
      ]
    },
    "recall": {
      "prompt": "Why does Greenland look so large on a Mercator map?",
      "reveal": "The map keeps compass directions straight by stretching areas more and more toward the poles. Greenland lies far north, so it is inflated much more than Africa, which straddles the equator."
    }
  }
];
