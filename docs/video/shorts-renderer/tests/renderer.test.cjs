// Checks for the Shorts renderer. Run from the repo root:  node --test docs/video/shorts-renderer/tests/renderer.test.cjs
// The card, caption and timing checks need nothing installed. The layout checks and the rebuild check need
// the packages in tools/package.json (npm ci in tools/) and are skipped without them.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createHash } = require('crypto');
const { execFileSync } = require('child_process');

const HERE = path.resolve(__dirname, '..');
const REPO = path.resolve(HERE, '..', '..', '..');
const E = require(path.join(HERE, 'src', 'engine.js'));
require(path.join(HERE, 'src', 'drawings.js'));
const RICH = require(path.join(HERE, 'src', 'opening.js'));
const LIB = JSON.parse(fs.readFileSync(path.join(HERE, 'cards', 'approved-cards.json'), 'utf8'));
const NM = process.env.SHORTS_NODE_MODULES || path.join(HERE, 'tools', 'node_modules');
const hasPkgs = ['@napi-rs/canvas', '@fontsource/source-sans-3', '@fontsource/playfair-display', 'mp4-muxer'].every((p) => fs.existsSync(path.join(NM, p)));
const SKIP = hasPkgs ? false : 'needs the tools/ packages (npm ci in docs/video/shorts-renderer/tools)';

function siteCards() {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(REPO, 'SRC', 'content.js'), 'utf8') + '\nthis.__cards = DAILY_CURIOSITIES;', ctx);
  return ctx.__cards;
}
const opts = (card, cut, more) => Object.assign({ cut, select: E.defaults(card, cut) }, more || {});

test('every card hashes to the Draft Hash stored with it', () => {
  assert.ok(LIB.length >= 25);
  for (const { hash, card } of LIB) {
    assert.match(hash, /^[0-9a-f]{64}$/);
    assert.equal(createHash('sha256').update(E.canonical(card), 'utf8').digest('hex'), hash, card.id);
  }
});

test('every card is word for word the same as the live card in SRC/content.js', () => {
  const site = new Map(siteCards().map((c) => [c.id, c]));
  for (const { card } of LIB) {
    assert.ok(site.has(card.id), card.id + ' is not on the site');
    assert.equal(E.canonical(card), E.canonical(JSON.parse(JSON.stringify(site.get(card.id)))), card.id + ' differs from the site');
  }
});

test('captions are the card’s own sentences, and phrases join back to them exactly', () => {
  for (const { card } of LIB) {
    const text = [card.hook].concat(card.core || [], card.deep || []).join(' ');
    for (const cut of ['long', 'short']) for (const captionMode of ['phrases', 'sentences']) {
      const M = E.build(card, opts(card, cut, { captionMode }));
      assert.ok(M.TL.beats.length > 0, card.id);
      for (const b of M.TL.beats) {
        assert.ok(text.includes(b.text), card.id + ': caption not in the card: ' + b.text);
        assert.equal(b.chunks.map((c) => c.text).join(' '), b.text, card.id);
        if (captionMode === 'sentences') assert.equal(b.chunks.length, 1);
      }
    }
  }
});

test('both cuts land in their length ranges with the default paragraphs', () => {
  for (const { card } of LIB) {
    const long = E.build(card, opts(card, 'long')).TL.duration, short = E.build(card, opts(card, 'short')).TL.duration;
    assert.ok(long >= 60 && long <= 75.5, card.id + ' long ' + long);
    assert.ok(short >= 30 && short <= 45.5, card.id + ' short ' + short);
  }
});

test('with a voiceover, captions start on their pins and phrases follow the voice', () => {
  for (const id of ['heat-pump', 'venus-clocks', 'washoku', 'ming-banknote']) {
    const { card } = LIB.find((e) => e.card.id === id);
    const base = E.build(card, opts(card, 'long'));
    // a voice at about 15 characters a second with a 1.2 s breath after each sentence
    let t = 1.2; const starts = {}, spoken = {};
    base.TL.beats.forEach((b) => { starts[b.id] = Math.round(t * 100) / 100; spoken[b.id] = b.text.length / 15; t += spoken[b.id] + 1.2; });
    for (const captionMode of ['phrases', 'sentences']) {
      const M = E.build(card, opts(card, 'long', { captionMode, starts, highlight: true, minDuration: t + 1.5 }));
      assert.ok(M.TL.duration >= t + 1.5 - 1 / 30, id);
      M.TL.beats.forEach((b) => {
        assert.ok(Math.abs(b.a - starts[b.id]) < 1e-9, id + ' ' + b.id + ' does not start on its pin');
        const ch = b.chunks;
        assert.equal(ch[0].a, b.a);
        for (let k = 1; k < ch.length; k++) assert.ok(Math.abs(ch[k].a - ch[k - 1].e) < 1e-9 && ch[k].a <= ch[k].e, id + ' phrases out of order');
        assert.equal(ch[ch.length - 1].b, b.b, id + ' last phrase must stay up until the caption ends');
        // the last word is estimated to within a second of when the voice says it
        assert.ok(Math.abs(ch[ch.length - 1].e - (b.a + spoken[b.id])) < 1.0, id + ' ' + b.id + ' highlight drifts from the voice');
      });
    }
  }
});

test('index.html is the committed build of these sources', { skip: SKIP }, () => {
  execFileSync('python3', [path.join(HERE, 'build.py'), '--check', NM], { stdio: 'pipe' });
});

test('layout: something moves at least every 5 s; captions and labels stay clear of the Shorts overlay', { skip: SKIP }, () => {
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  for (const { card } of LIB) for (const cut of ['long', 'short']) {
    const { M } = T.build(card.id, { cut, template: true });
    const L0 = M.layout(T.canvas.createCanvas(1080, 1920).getContext('2d'));
    const L = (M._L && M._L()) || L0;
    M.motion().forEach((p, i) => {
      const ts = [Math.max(p.a, 0)].concat(p.times.filter((x) => x >= p.a && x <= p.b).sort((a, b) => a - b), [p.b]);
      for (let k = 1; k < ts.length; k++) assert.ok(ts[k] - ts[k - 1] <= 5, card.id + ' ' + cut + ' page ' + (i + 1) + ': no motion for ' + (ts[k] - ts[k - 1]).toFixed(1) + ' s at ' + ts[k - 1].toFixed(1) + ' s');
    });
    assert.ok(L.capBox.x >= 40 && L.capBox.x + L.capBox.w <= 460, card.id + ' caption box too far right');
    L.caps.forEach((cs) => cs.forEach((c) => {
      assert.ok(c.top >= 576 && c.top + c.h <= 700, card.id + ' caption box outside y 576-700 of 960');
      assert.ok(c.lines.length <= 2, card.id + ' phrase caption over two lines');
    }));
  }
});

test('richer look: a detailed opening is used only on the hot open, and only when its own drawn figure comes first', () => {
  const noCanvas = () => { throw new Error('no canvas needed to build'); };
  for (const { card } of LIB) {
    const hot = RICH.options(card.id, noCanvas, 'hot'), cover = RICH.options(card.id, noCanvas, 'cover');
    assert.equal(typeof hot.beforeCaptions, 'function');
    assert.equal(cover.opening, undefined, card.id + ': the cover opening never uses a detailed opening');
    const flagged = (M) => M.flags.some((f) => /^Opening /.test(f));
    if (!RICH.hasOpening(card.id)) { assert.equal(hot.opening, undefined, card.id); continue; }
    assert.ok(hot.opening.figStart > 0 && hot.opening.figStart <= 4, card.id);
    assert.ok(flagged(E.build(card, opts(card, 'short', hot))), card.id + ': the detailed opening must be on the review check list');
    // first figure switched to a template, or a cut that starts on a later paragraph: no opening, no flag
    const k = hot.opening.page;
    assert.ok(!flagged(E.build(card, opts(card, 'short', Object.assign({ figs: { [k]: 'phrase' } }, hot)))), card.id + ': opening kept with a template first figure');
    const later = E.units(card).list.filter((u) => u.sec !== 'hook' && u.sec !== k).map((u) => u.id);
    assert.ok(!flagged(E.build(card, Object.assign({ cut: 'short', select: later }, hot))), card.id + ': opening kept when the Short starts on another page');
  }
  assert.ok(RICH.hasOpening('tree-ring-calendar'));
});

test('richer look leaves every caption, its timing and the length unchanged', () => {
  const noCanvas = () => { throw new Error('no canvas needed to build'); };
  for (const { card } of LIB) for (const cut of ['long', 'short']) {
    const plain = E.build(card, opts(card, cut)), rich = E.build(card, opts(card, cut, RICH.options(card.id, noCanvas, 'hot')));
    assert.equal(rich.TL.duration, plain.TL.duration, card.id);
    assert.deepEqual(rich.TL.beats.map((b) => [b.text, b.a, b.b]), plain.TL.beats.map((b) => [b.text, b.a, b.b]), card.id);
  }
});

test('detailed openings stay between the question and the captions, and every card draws with the richer look', { skip: SKIP }, () => {
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  const C = { ink: '#1F1E1A', ivory: '#F9F5E8', gold: '#B8893D', wood: '#E9DABA' };
  for (const id of Object.keys(RICH.HEROES)) {
    const hero = RICH.HEROES[id], cv = T.canvas.createCanvas(540, 960), ctx = cv.getContext('2d');
    for (let t = 0; t <= hero.end + 3; t += 0.2) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 540, 960);
      ctx.setTransform(0.86, 0, 0, 0.86, 270 * 0.14, 152 - 150 * 0.86);
      hero.draw(ctx, t, C, 0.86, null);
      const d = ctx.getImageData(0, 0, 540, 960).data;
      let top = 960, bot = -1;
      for (let y = 0; y < 960; y++) for (let x = 0; x < 540; x++) if (d[(y * 540 + x) * 4 + 3] > 8) { top = Math.min(top, y); bot = Math.max(bot, y); }
      if (t === 0) assert.ok(bot >= 0, id + ': nothing drawn on the first frame');
      if (bot >= 0) assert.ok(top >= 150 && bot <= 586, id + ' at ' + t.toFixed(1) + ' s draws outside y 150-586 (' + top + '-' + bot + ')');
    }
  }
  // the opening's last part stays until the figure step that replaces it has finished drawing
  for (const id of Object.keys(RICH.HEROES)) for (const cut of ['short', 'long']) {
    const hero = RICH.HEROES[id], { M } = T.build(id, { cut });
    M.layout(T.canvas.createCanvas(1080, 1920).getContext('2d'));
    const ends = M._L().pageLayouts[0].times.steps.map((s) => s.en), cv = T.canvas.createCanvas(540, 960), ctx = cv.getContext('2d');
    const t = ends[hero.lastStep] - 0.05;
    ctx.setTransform(0.86, 0, 0, 0.86, 270 * 0.14, 152 - 150 * 0.86); hero.draw(ctx, t, C, 0.86, ends);
    const d = ctx.getImageData(0, 0, 540, 960).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k] > 8) n++;
    assert.ok(n > 500, id + ' ' + cut + ': the opening is gone before Figure 1 step ' + hero.lastStep + ' is drawn (' + t.toFixed(2) + ' s)');
  }
  for (const { card } of LIB) {
    const { M } = T.build(card.id, { cut: 'short', template: true });
    const ctx = T.canvas.createCanvas(1080, 1920).getContext('2d');
    M.layout(ctx);
    [0, 1.5, 3.5, M.TL.duration - 0.3].forEach((t) => M.draw(ctx, t, 2, null));
  }
});
