// Cover lines and new hooks for the Shorts test (owner, 24 Dec 2026: "Top 5 first").
// Each Short here opens on the dark category cover with its cover line (in full from the first frame, and on
// the thumbnail), and its first captions are the new hook in place of the card's own hook. Every fact comes from
// the card's own text; the words are new framing, so the engine lists them for the two-reviewer gate.
// A {key phrase} in a cover line is underlined in gold, like the cover question. The other cards are unchanged.
// skip lists card sentences (unit ids) that the new hook already says, so a Short doesn't say them twice.
// Use: buildOpts.lead = DCLEADS.get(card.id) (null for a card without one).
var DCLEADS = (function () {
  // figs: PLATE shows the card's approved plate on every page, in place of the stock motif and phrase pages
  // (for cards with a plate and no drawn scenes; batch 2).
  var PLATE = { core0: 'visual', core1: 'visual', core2: 'visual', deep0: 'visual', deep1: 'visual', deep2: 'visual', deep3: 'visual' };
  var LEADS = {
    'exchequer-tallies': {
      cover: 'The receipts that {burned Parliament}',
      hook: 'Just after six on an October evening in 1834, a doorkeeper’s wife coming back from an errand saw flames at Westminster. Old wooden receipts, burned that day in the furnaces, had set Parliament alight.'
    },
    'meter-survey': {
      cover: 'The meter {came up short}',
      hook: 'In 1792, Jean-Baptiste Delambre set out to measure the Earth for a new unit of length. He was arrested twice, once because his instruments made him look like a spy.',
      // the hook already names Delambre's survey and his arrests (owner, 24 Dec: no repeats)
      skip: ['core0.2', 'deep1.1', 'deep1.2']
    },
    'tube-map': {
      cover: 'Drawn {while out of work}',
      hook: 'Harry Beck worked on the Tube map during a spell out of work in 1931. The Underground turned it down, then printed 750,000 copies in the first run in 1933.',
      // the hook already says the design was turned down and the first run was 750,000 copies
      skip: ['deep0.0', 'deep1.1']
    },
    'wet-sand-footprint': {
      cover: '{Your step} dries the sand',
      hook: 'Step on wet sand and it dries around your foot. In 1886, the engineer Osborne Reynolds showed the Royal Society why, by squeezing a rubber balloon full of buckshot and water.',
      // the hook already says he showed the Royal Society in 1886
      skip: ['deep1.0']
    },
    'petrichor': {
      cover: 'Rain’s smell {starts underfoot}',
      hook: 'That earthy smell after the first light rain comes from the ground. Your nose can notice one of its ingredients, geosmin, at just a few parts per trillion.',
      // the hook already says it, so the card's own parts-per-trillion sentence is left out (owner, 24 Dec: "Fix the rain repeat")
      skip: ['core1.1']
    },
    // Batch 2 (drafts v5, 30 Dec 2026, after the independent Claude review, obstacle scripts after the shirusekaii study): new framing words,
    // waiting on the owner's OK and the two-reviewer check.
    'sink-trap': {
      figs: PLATE,
      cover: 'Sewer gas, {stopped by water}',
      hook: 'If the drain under your sink were open all the way down, gas from the sewer could rise into your house. So the pipe dips into a U, called a trap, and the water left in that bend blocks the gas.',
      // the hook already says the water blocks sewer gas
      // and leaves out the 1775 patent so the cut reaches the vents that solve the second problem (siphoning)
      skip: ['core0.1', 'core1.0', 'core1.1', 'core1.2']
    },
    'snow-hush': {
      figs: PLATE,
      cover: 'Snow {soaks up} sound',
      hook: 'After a fresh snowfall, the outdoors can sound hushed. Part of that may be fewer people outside, but fresh snow is full of open space, and it soaks up much of the sound that reaches it.',
      // so the cut ends on the hard-snow contrast, not on a half-told melting point
      skip: ['core1.2', 'deep1.0']
    },
    'phantom-jams': {
      figs: PLATE,
      cover: '22 cars, {nothing in the way}',
      hook: 'You would think that cars starting evenly spaced, at the same speed, with nothing in the way, would keep flowing. Researchers tested it with 22 cars on a track.'
    },
    'zipper-slider': {
      figs: PLATE,
      cover: 'You {can barely pull it apart}',
      hook: 'Once a zipper’s teeth lock together, you can barely pull the two sides apart. Yet one small slider opens them easily. Each tooth is a hook and a hollow, and inside the slider is a set of wedges.',
      // the hook already says the slider is a set of wedges and that joined teeth are hard to pull apart
      skip: ['core0.0', 'core1.0']
    },
    'mercator-greenland': {
      figs: PLATE,
      cover: 'Mercator traded {size for direction}',
      hook: 'Make a flat map that keeps every compass direction straight, and something has to give. On Mercator’s map it’s size: Greenland looks about as big as Africa, but Africa is about 14 times larger.'
    },
    'pressure-cooker': {
      figs: PLATE,
      cover: 'Water that {can’t get hotter}',
      hook: 'In an open pot at sea level, water can’t get hotter than 100°C (212°F), however long it boils. A pressure cooker gets past that limit by trapping the steam.'
    },
    'clockwise-shadow': {
      figs: PLATE,
      cover: 'Probably copied from {a sundial}',
      hook: 'Nothing forces clock hands to turn the way they do, and clocks can be built to run the other way. Yet almost every clock turns the same way, probably because of a sundial’s shadow.',
      // so the cut doesn't end on the antipodes setup without its payoff
      skip: ['deep0.0']
    },
    'pencil-lead': {
      figs: PLATE,
      cover: 'There’s {no lead} in it',
      hook: 'The “lead” in your pencil isn’t lead at all. The core is graphite, a form of carbon, and the name comes from a mistake people made in the 1500s.'
    },
    'leap-century': {
      figs: PLATE,
      cover: '{2100} won’t get a leap day',
      hook: 'A leap day every four years sounds tidy, but it overshoots: over a century, the extra time adds up to a little more than three quarters of a day. So most years ending in 00 have to skip it, and 2100 will.',
      // the hook already gives the Naval Observatory's three-quarters-of-a-day figure
      skip: ['core1.0']
    },
    'ampersand-name': {
      figs: PLATE,
      cover: 'A name from {a classroom}',
      hook: 'Children reciting the alphabet once ran into a problem right after Z. The way they got around it gave the & sign its name.',
      // so the cut ends on the shape being 1,500 years older than its name
      skip: ['deep0.0', 'deep0.1']
    }
  };
  function get(id) { return Object.prototype.hasOwnProperty.call(LEADS, id) ? LEADS[id] : null; }
  return { get: get, ids: function () { return Object.keys(LEADS); }, LEADS: LEADS };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCLEADS;
