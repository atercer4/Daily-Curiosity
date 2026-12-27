// Cover lines and new hooks for the Shorts test (owner, 24 Dec 2026: "Top 5 first").
// Each Short here opens on the dark category cover with its cover line (in full from the first frame, and on
// the thumbnail), and its first captions are the new hook in place of the card's own hook. Every fact comes from
// the card's own text; the words are new framing, so the engine lists them for the two-reviewer gate.
// A {key phrase} in a cover line is underlined in gold, like the cover question. The other cards are unchanged.
// skip lists card sentences (unit ids) that the new hook already says, so a Short doesn't say them twice.
// Use: buildOpts.lead = DCLEADS.get(card.id) (null for a card without one).
var DCLEADS = (function () {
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
    }
  };
  function get(id) { return Object.prototype.hasOwnProperty.call(LEADS, id) ? LEADS[id] : null; }
  return { get: get, ids: function () { return Object.keys(LEADS); }, LEADS: LEADS };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCLEADS;
