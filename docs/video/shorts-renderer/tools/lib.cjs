// Shared loader for the headless tools: the renderer's own sources, the fonts the page inlines,
// and a node canvas. Needs the packages in tools/package.json (npm ci in this folder).
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NM = process.env.SHORTS_NODE_MODULES || path.join(__dirname, 'node_modules');

function need(name) {
  try { return require(path.join(NM, name)); } catch (e) {
    console.error('Missing ' + name + '. Run "npm ci" in docs/video/shorts-renderer/tools first (or set SHORTS_NODE_MODULES).');
    process.exit(2);
  }
}

const canvas = need('@napi-rs/canvas');
const PF = path.join(NM, '@fontsource', 'playfair-display', 'files');
const SS = path.join(NM, '@fontsource', 'source-sans-3', 'files');
[[PF, 'playfair-display-latin-400-italic.woff2', 'Playfair Display'],
 [PF, 'playfair-display-latin-700-normal.woff2', 'Playfair Display'],
 [SS, 'source-sans-3-latin-400-normal.woff2', 'Source Sans 3'],
 [SS, 'source-sans-3-latin-600-normal.woff2', 'Source Sans 3'],
 [SS, 'source-sans-3-latin-700-normal.woff2', 'Source Sans 3']].forEach(([d, f, fam]) => {
  if (!canvas.GlobalFonts.registerFromPath(path.join(d, f), fam)) { console.error('Could not load font ' + f); process.exit(2); }
});

const E = require(path.join(ROOT, 'src', 'engine.js'));
require(path.join(ROOT, 'src', 'drawings.js'));
const RICH = require(path.join(ROOT, 'src', 'opening.js'));
const LEADS = require(path.join(ROOT, 'src', 'leads.js'));
const LONG = require(path.join(ROOT, 'src', 'long.js'));
const DC = require(path.join(ROOT, 'src', 'scene.js'));
const BESPOKE = { 'shadow-puppetry': { long: require(path.join(ROOT, 'src', 'short-full.js')), short: require(path.join(ROOT, 'src', 'short.js')) } };
const LIB = JSON.parse(fs.readFileSync(path.join(ROOT, 'cards', 'approved-cards.json'), 'utf8'));

const W = 1080, H = 1920, S = 2, FPS = 30;

function makeGrain(w, h) {
  w = w || W; h = h || H;
  const g = canvas.createCanvas(w, h), gx = g.getContext('2d');
  const img = gx.createImageData(w, h); img.data.set(DC.makeGrain(w, h, 2)); gx.putImageData(img, 0, 0);
  return g;
}

// Build a Short the way the page does with its default choices. o.look 'plain' leaves out the richer look
// (paper texture, light and, where the card has one, the detailed opening). o.lead false leaves out the cover
// line and new hook of a card that has one (src/leads.js).
function build(id, o) {
  o = o || {};
  const entry = LIB.find((e) => e.card.id === id);
  if (!entry) throw new Error('No approved card with id "' + id + '". Known: ' + LIB.map((e) => e.card.id).join(', '));
  const cut = o.cut || 'long';
  // the card's deep dive: a 16:9 video of the whole card (src/long.js)
  if (cut === 'deep') {
    const M = LONG.build(entry.card, { starts: o.starts || {}, ends: o.ends || {}, highlight: !!o.highlight, minDuration: o.minDuration, rich: o.look !== 'plain', createCanvas: (w, h) => canvas.createCanvas(w, h) });
    return { M, card: entry.card, bespoke: false, deep: true };
  }
  const bes = BESPOKE[id];
  if (bes && !o.template) return { M: bes[cut], card: entry.card, bespoke: true };
  const cover = o.open === 'cover';
  const lead = o.lead === false ? null : LEADS.get(id);
  const bo = {
    cut, lead, select: o.select || E.defaults(entry.card, cut, cover ? 3.9 : undefined, lead),
    open: cover ? 'cover' : 'hot', captionMode: o.captionMode || 'phrases', highlight: !!o.highlight,
    starts: o.starts || {}, ends: o.ends || {}, minDuration: o.minDuration
  };
  if (o.look !== 'plain') Object.assign(bo, RICH.options(id, (w, h) => canvas.createCanvas(w, h), bo.open));
  const M = E.build(entry.card, bo);
  return { M, card: entry.card, bespoke: false };
}

module.exports = { canvas, E, DC, RICH, LEADS, LONG, LIB, BESPOKE, build, makeGrain, W, H, S, FPS, ROOT };
