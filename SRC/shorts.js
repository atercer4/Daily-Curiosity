'use strict';
// The Daily Curiosity Shorts on the site (paper cover, owner pick 28 December 2026; docs/DESIGN_SYSTEM.md section 7).
// Nothing here is card text, and nothing is requested over the network: a Short is an ordinary outbound link.

// Card id -> the address of that card's public YouTube Short, written as https://www.youtube.com/shorts/<video id>.
// A card without an entry shows no "Watch the Short" link. Add an entry only once the Short is public.
const SHORT_LINKS = {};

// Cards whose Short opens on a hand-drawn scene (docs/video/shorts-renderer/src/drawings.js). That scene's label
// words are new text, so it shows on the cover only once its card is listed here, after the label words have passed
// the two-reviewer fact-check gate (docs/REVIEW_PROTOCOL.md, rule 6). Cards whose Short's Figure 1 redraws the card's
// own approved `visual` need no entry: those words were approved with the card.
const SHORT_FIGURES_CLEARED = [];

// The link for a card, or null. Only a YouTube Shorts address in the form above is accepted.
function shortLinkFor(id) {
  const link = Object.prototype.hasOwnProperty.call(SHORT_LINKS, id) ? SHORT_LINKS[id] : null;
  return typeof link === 'string' && /^https:\/\/www\.youtube\.com\/shorts\/[A-Za-z0-9_-]{6,20}$/.test(link) ? link : null;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { SHORT_LINKS, SHORT_FIGURES_CLEARED, shortLinkFor };
