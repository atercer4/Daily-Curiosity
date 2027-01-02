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

// ---- the deep dive (src/long.js): the 16:9 companion video of a whole card ----
const LONG = require(path.join(HERE, 'src', 'long.js'));

test('deep dive: every hook, core and deep sentence plus the recall prompt and reveal, word for word, in card order', () => {
  for (const { card } of LIB) {
    const M = LONG.build(card, { rich: false });
    const want = E.units(card).list.map((u) => u.text).concat([card.recall.prompt, card.recall.reveal]);
    assert.deepEqual(M.TL.beats.map((b) => b.text), want, card.id);
    M.TL.beats.forEach((b, i) => { if (i) assert.ok(b.a >= M.TL.beats[i - 1].a, card.id + ' order'); });
    assert.ok(M.TL.beats[0].a >= LONG.INTRO - 1e-9, card.id + ' leaves the opening to the question');
    assert.ok(M.TL.duration > 60 && M.TL.duration < 300, card.id + ' ' + M.TL.duration);
    assert.equal(M.W, 1920); assert.equal(M.H, 1080);
    assert.ok(M.flags.some((f) => /sources aren’t shown in the video/.test(f)), card.id + ' flags that the sources stay on the site');
  }
});

test('deep dive: voiceover pins move its sentences and the recall beats', () => {
  const card = LIB.find((e) => e.card.id === 'tree-ring-calendar').card;
  const M0 = LONG.build(card, { rich: false });
  const ids = M0.TL.beats.map((b) => b.id);
  const base = { [ids[0]]: 6, [ids[3]]: 30 };
  const M1 = LONG.build(card, { rich: false, starts: base }), n = M1.TL.beats.length;
  const starts = Object.assign({}, base, { 'recall.0': M1.TL.beats[n - 2].a + 4, 'recall.1': M1.TL.beats[n - 1].a + 5 });
  const M = LONG.build(card, { rich: false, starts });
  Object.keys(starts).forEach((k) => assert.equal(M.TL.beats.find((b) => b.id === k).a, starts[k], k));
  const srt = M.srt();
  assert.match(srt, /^1\n00:00:00,200 --> /);
  M.TL.beats.forEach((b) => assert.ok(srt.includes('\n' + b.text + '\n'), 'srt has ' + b.id));
});

test('deep-dive extra scenes never change a Short', () => {
  const card = LIB.find((e) => e.card.id === 'tree-ring-calendar').card;
  for (const cut of ['long', 'short']) {
    const M = E.build(card, opts(card, cut));
    M.pages.forEach((pg) => assert.ok(E.drawnFor(card.id)[pg.key] || pg.tpl !== 'drawn', cut + ' ' + pg.key));
  }
  const D = LONG.build(card, { rich: false });
  assert.deepEqual(D.pages.map((p) => p.tpl), ['drawn', 'drawn', 'drawn', 'drawn', 'drawn']);
});

test('deep dive: no card shows the stand-in box; a page with no drawing keeps the one before it, and figure numbers count drawings', () => {
  for (const { card } of LIB) {
    const M = LONG.build(card, { rich: false });
    let n = 0;
    M.pages.forEach((pg, i) => {
      assert.notEqual(pg.tpl, 'phrase', card.id + ' page ' + (i + 1));
      if (pg.tpl === 'hold') {
        assert.ok(i > 0 && pg.holds < i && M.pages[pg.holds].tpl !== 'hold', card.id + ' page ' + (i + 1) + ' keeps an earlier drawing');
        assert.equal(pg.title, M.pages[pg.holds].title, card.id + ' kept figure keeps its title');
      } else {
        n++;
        assert.match(pg.title, new RegExp('^Fig\\. ' + n + ' — '), card.id + ' page ' + (i + 1));
      }
    });
  }
  // the rain card: figure 3 stays for the fourth paragraph, then its own figure for the last one
  const rain = LIB.find((e) => e.card.id === 'petrichor').card, R = LONG.build(rain, { rich: false });
  assert.deepEqual(R.pages.map((p) => p.tpl), ['drawn', 'drawn', 'drawn', 'hold', 'drawn']);
  assert.equal(R.pages[4].title, 'Fig. 4 — When drops release the most aerosols');
  // a title typed for a kept figure is new wording, so it stays on the review list
  const T2 = LONG.build(rain, { rich: false, titles: { deep1: 'An entirely new claim' } });
  assert.equal(T2.pages[3].title, 'An entirely new claim');
  assert.ok(T2.flags.some((f) => f.includes('“An entirely new claim”')), 'custom title on a kept figure is flagged');
  assert.ok(!R.flags.some((f) => /^Figure title 4:/.test(f)), 'a reused title is not flagged again');
  // a figure picked on the page still wins, and the Shorts keep their own figures
  const P = LONG.build(rain, { rich: false, figs: { deep1: 'emblem' } });
  assert.equal(P.pages[3].tpl, 'emblem');
  for (const cut of ['long', 'short']) E.build(rain, opts(rain, cut)).pages.forEach((pg) => assert.ok(E.drawnFor('petrichor')[pg.key] || pg.tpl !== 'drawn', cut + ' ' + pg.key));
});

test('deep dive draws every frame for every card, and its figure labels stay on the left page', { skip: SKIP }, () => {
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  for (const { card } of LIB) {
    const { M } = T.build(card.id, { cut: 'deep' });
    const cv = T.canvas.createCanvas(M.W, M.H), ctx = cv.getContext('2d');
    M.layout(ctx);
    M.stillTimes().forEach((s) => { if (s < 0) M.drawCover(ctx, 2); else M.draw(ctx, s, 2, null); });
    // every figure, labels included, sits inside the left page's box: below the title, before the fold at x 480
    const L = M.engine._L(), B = M.BOX;
    L.pageLayouts.forEach((ly, i) => {
      const pl = M.figPlace(i);
      (ly.labels || []).forEach((lb) => {
        const x0 = pl.x + lb.x * pl.k, x1 = pl.x + (lb.x + lb.w) * pl.k, y0 = pl.y + lb.top * pl.k, y1 = pl.y + lb.bot * pl.k;
        assert.ok(x0 >= B.x - 1 && x1 <= B.x + B.w + 1 && y0 >= B.y - 1 && y1 <= B.y + B.h + 1, card.id + ' page ' + (i + 1) + ' label ' + lb.s);
      });
    });
  }
});

const LEADS = require(path.join(HERE, 'src', 'leads.js'));
test('hook test: each cover line and new hook belongs to an approved card, and its captions are that hook then the card’s own text', () => {
  assert.equal(LEADS.ids().length, 5);
  for (const id of LEADS.ids()) {
    const entry = LIB.find((e) => e.card.id === id), lead = LEADS.get(id);
    assert.ok(entry, id + ' is not an approved card');
    const card = entry.card, own = [].concat(card.core || [], card.deep || []).join(' ');
    const hook = E.sentences(lead.hook);
    assert.ok(hook && hook.length, id + ': the new hook could not be split into sentences');
    assert.ok(E.parseQuestion(lead.cover).words.length >= 3 && E.parseQuestion(lead.cover).words.length <= 6, id + ': cover line should be 3 to 6 words');
    for (const cut of ['long', 'short']) {
      const M = E.build(card, { cut, lead, select: E.defaults(card, cut, undefined, lead) });
      const beats = M.TL.beats;
      assert.deepEqual(beats.slice(0, hook.length).map((b) => b.text), hook, id + ' ' + cut + ': the Short should open on the new hook');
      for (const b of beats.slice(hook.length)) assert.ok(own.includes(b.text), id + ': caption not in the card: ' + b.text);
      for (const sk of lead.skip || []) assert.ok(!beats.some((b) => b.id === sk), id + ' ' + cut + ': ' + sk + ' repeats the hook and should be left out');
      assert.ok(!beats.some((b) => card.hook.includes(b.text) && !own.includes(b.text)), id + ': the card’s own hook should give way to the new one');
      // every new word on screen is on the check list
      assert.ok(M.flags.some((f) => f.startsWith('Cover line') && f.includes(E.parseQuestion(lead.cover).text)), id + ': cover line not flagged');
      hook.forEach((s) => assert.ok(M.flags.some((f) => f.startsWith('New hook sentence') && f.includes(s)), id + ': new hook sentence not flagged'));
      // the hot open stays: the line sits over the first page, then the hook starts at 1.6 s
      assert.equal(M.pages[0].at, -1); assert.equal(beats[0].a, 1.6); assert.equal(M.TL.hot, true);
      const d = M.TL.duration;
      assert.ok(cut === 'long' ? d >= 60 && d <= 75.5 : d >= 30 && d <= 45.5, id + ' ' + cut + ' ' + d);
    }
  }
});

test('hook test: the cover line is in full on the first frame and stays clear of the Shorts overlay', { skip: SKIP }, () => {
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  for (const id of LEADS.ids()) {
    const { M } = T.build(id, { cut: 'long' });
    const L0 = M.layout(T.canvas.createCanvas(1080, 1920).getContext('2d'));
    const L = (M._L && M._L()) || L0;
    assert.ok(L.lead && L.lead.words.length, id);
    L.lead.words.forEach((w) => assert.ok(w.x >= 48 && w.x + w.ww <= 492 && w.y <= 560, id + ': cover line word out of place: ' + w.w));
    const q = L.lead.q, qb = q.y + (q.lines.length - 1) * q.lh;
    assert.ok(qb <= 700, id + ': cover question runs into the Shorts overlay (' + qb + ')');
    assert.ok(q.lines.every((l) => l.w <= 444), id);
    // the plain Short is still there with --no-lead
    assert.equal(T.build(id, { cut: 'long', lead: false }).M.TL.beats[0].a, 1.0);
  }
});
