// Checks for the Shorts sound: paper and pencil sounds (src/sfx.js), the master mix (src/audio.js) and the
// narration tools (tools/voice.cjs). Run from the repo root:  node --test docs/video/shorts-renderer/tests/sound.test.cjs
// The mix checks need nothing installed; the timeline and narration checks need the tools/ packages.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const HERE = path.resolve(__dirname, '..');
const A = require(path.join(HERE, 'src', 'audio.js'));
const FX = require(path.join(HERE, 'src', 'sfx.js'));
const NM = process.env.SHORTS_NODE_MODULES || path.join(HERE, 'tools', 'node_modules');
const SKIP = fs.existsSync(path.join(NM, '@napi-rs/canvas')) ? false : 'needs the tools/ packages (npm ci in docs/video/shorts-renderer/tools)';
const SR = A.SR;
const rms = (a, s, e) => { let q = 0, n = 0; for (let i = Math.floor(s * SR); i < Math.floor(e * SR); i++) { q += a[i] * a[i]; n++; } return Math.sqrt(q / n); };

test('paper sounds: the same cues always make the same samples, sound only where cued, and each mode keeps its pencil level', () => {
  const cues = { turns: [4], strokes: [{ st: 1, en: 2 }, { st: 1.5, en: 2.5 }], labels: [{ t: 6 }] };
  const mix = (fx) => { const [t, p] = fx.layers; return { L: t.L.map((x, i) => x + p.L[i]), turns: t, pencil: p }; };
  const a = mix(FX.render(cues, 8, 'petrichor', 'full')), b = mix(FX.render(cues, 8, 'petrichor', 'full')), c = mix(FX.render(cues, 8, 'meter-survey', 'full'));
  assert.deepEqual(a.L, b.L);
  assert.notDeepEqual(a.L, c.L);
  assert.equal(rms(a.L, 0, 0.9), 0);
  assert.ok(rms(a.L, 1.2, 2.4) > 0.005, 'pencil while the strokes draw');
  assert.equal(rms(a.L, 3, 3.95), 0);
  assert.ok(rms(a.L, 4.05, 4.5) > 0.005, 'rustle at the page turn');
  assert.ok(rms(a.L, 6, 6.25) > 0.002, 'tick as the label writes in');
  assert.deepEqual(FX.spans([{ st: 1, en: 2 }, { st: 1.5, en: 2.5 }, { st: 4, en: 5 }]), [{ st: 1, en: 2.5 }, { st: 4, en: 5 }]);
  let pk = 0; for (const x of a.turns.L) pk = Math.max(pk, Math.abs(x)); assert.ok(pk <= 0.26 && pk > 0.2);
  // page turns only: no pencil, and the same page turn; quiet: the pencil 12 dB down
  const t = mix(FX.render(cues, 8, 'petrichor', 'turns')), q = mix(FX.render(cues, 8, 'petrichor', 'quiet')), p = FX.render(cues, 8, 'petrichor', 'quiet');
  assert.equal(rms(t.L, 1.2, 2.4), 0);
  assert.deepEqual(t.turns.L, a.turns.L);
  assert.ok(Math.abs(20 * Math.log10(rms(q.L, 1.2, 2.4) / rms(a.L, 1.2, 2.4)) + 12) < 0.5);
  assert.equal(p.layers[0].duck, -3);
  assert.equal(FX.forMaster(p, 0.4)[1].gain, 0.4);
});

test('master: about -14 LUFS, peaks under -1 dBFS, and music dips under the voice', () => {
  const dur = 6, n = dur * SR, tone = (f, amp) => { const x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = amp * Math.sin(2 * Math.PI * f * i / SR); return x; };
  const v = tone(220, 0.8).subarray(0, 2 * SR);   // voice for 2 s, from 2 s
  const m = tone(440, 0.3);
  const out = A.master({ dur, voice: { L: v, start: 2, gain: 1 }, music: { L: m, R: m, gain: 1 } });
  assert.ok(Math.abs(out.lufs - -14) < 0.6, 'loudness ' + out.lufs);
  assert.ok(out.peakDb <= -0.99, 'peak ' + out.peakDb);
  // the music part of the mix (the mix less the voice alone, both at the level mixed): full before the voice,
  // about 8 dB down while it speaks
  const q = 0.25, vq = v.map((x) => x * q);
  const both = A.master({ dur, voice: { L: vq, start: 2, gain: 1 }, music: { L: m, R: m, gain: q }, target: null });
  const vo = A.master({ dur, voice: { L: vq, start: 2, gain: 1 }, target: null });
  const mus = both.L.map((x, i) => x - vo.L[i]);
  const before = rms(mus, 0.5, 1.5), under = rms(mus, 2.6, 3.8);
  assert.ok(Math.abs(before - 0.3 * q / Math.SQRT2) < 1e-3, 'no dip before the voice');
  const dipDb = 20 * Math.log10(under / before);
  assert.ok(dipDb < -7 && dipDb > -9, 'music dip ' + dipDb.toFixed(1) + ' dB');
  assert.equal(A.lufs(new Float32Array(SR), new Float32Array(SR)), -Infinity);
});

test('a Short lists its page turns, strokes and labels for the sounds', { skip: SKIP }, () => {
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  for (const id of ['petrichor', 'heat-pump', 'meter-survey']) {
    if (!T.LIB.find((e) => e.card.id === id)) continue;
    const { M } = T.build(id, {});
    M.layout(T.canvas.createCanvas(T.W, T.H).getContext('2d'));
    const s = M.sounds();
    assert.equal(s.turns.length, M.pages.length, id + ': one turn per new page, plus the end card');
    assert.ok(s.strokes.length > 0, id);
    s.strokes.forEach((k) => { assert.ok(k.en > k.st, id); const nx = M.pages[k.page + 1]; assert.ok(k.en <= (nx ? nx.at : M.TL.end) + 1e-9, id + ' stroke past its page'); });
  }
});

test('narration: the lines are the question and the captions word for word, and each caption starts with its clip', { skip: SKIP }, () => {
  const V = require(path.join(HERE, 'tools', 'voice.cjs'));
  const T = require(path.join(HERE, 'tools', 'lib.cjs'));
  const id = 'petrichor', o = { cut: 'long', lead: false, question: true };
  const L = V.lines(id, o), { M, card } = T.build(id, { lead: false });
  assert.deepEqual(L.framing, []);
  assert.equal(L.lines[0].text, card.question.replace(/[{}]/g, ''));
  assert.deepEqual(L.lines.slice(1, -1).map((l) => l.text), M.TL.beats.map((b) => b.text));
  // the brand lines: a Short ends on the sign-off, a deep dive opens with the intro before the question
  assert.deepEqual(L.lines[L.lines.length - 1], { id: 'signoff', text: 'That\u2019s today\u2019s Daily Curiosity.', framing: false, brand: true });
  const D = V.lines(id, { cut: 'deep', lead: false, question: true });
  assert.deepEqual(D.lines.slice(0, 2).map((l) => l.id), ['intro', 'question']);
  assert.ok(!D.lines.some((l) => l.id === 'signoff'));
  assert.ok(!V.lines(id, Object.assign({}, o, { brand: false })).lines.some((l) => l.brand));
  assert.ok(V.lines(id, { cut: 'long', lead: true, question: true }).framing.length > 0, 'the hook-test hook is flagged as new framing');
  // the puppet Short has no sentence ids, so it is refused unless the template Short is asked for
  assert.throws(() => V.lines('shadow-puppetry', { cut: 'long', lead: false, question: true }), /--template/);
  const P = V.lines('shadow-puppetry', { cut: 'long', lead: false, question: true, template: true });
  assert.ok(P.template && P.lines.every((l) => typeof l.id === 'string' && l.id));
  // fake clips: 0.06 s per character of noise, 24 kHz
  const fakeClips = (d, lines) => {
    fs.mkdirSync(d, { recursive: true }); const cl = [];
    lines.forEach((l, k) => { const s = new Float32Array(Math.round(l.text.length * 0.06 * 24000)).map(() => 0.1); const f = k + '.wav'; V.writeWav(path.join(d, f), s, 24000); cl.push({ file: f, id: l.id, text: l.text }); });
    fs.writeFileSync(path.join(d, 'clips.json'), JSON.stringify({ voice: 'test', speed: 1, clips: cl }));
    return cl;
  };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-voice-')), clips = fakeClips(dir, L.lines);
  const r = V.place(id, dir, Object.assign({ out: dir }, o));
  const M2 = T.build(id, { lead: false, starts: r.t.starts, highlight: true }).M;
  r.t.lines.slice(1, -1).forEach((ln) => { const b = M2.TL.beats.find((x) => x.id === ln.id); assert.ok(Math.abs(b.a - ln.start) < 0.002, ln.id + ' caption ' + b.a + ' vs voice ' + ln.start); });
  for (let k = 1; k < r.t.lines.length; k++) assert.ok(r.t.lines[k].start >= r.t.lines[k - 1].start + r.t.lines[k - 1].seconds + 0.4, 'clips overlap at ' + r.t.lines[k].id);
  // the last caption stays up until its clip has been spoken, even when that runs past its reading time
  const so = r.t.lines[r.t.lines.length - 1], fin = r.t.lines[r.t.lines.length - 2], finEnd = fin.start + fin.seconds;
  assert.equal(so.id, 'signoff');
  assert.ok(so.start >= finEnd + 0.5, 'the sign-off follows the last caption');
  assert.equal(r.t.starts.signoff, undefined, 'the sign-off is not a caption');
  assert.ok(Math.abs(r.t.ends[fin.id] - finEnd) < 0.002);
  const M3 = T.build(id, { lead: false, starts: r.t.starts, ends: r.t.ends, highlight: true }).M;
  const lb = M3.TL.beats[M3.TL.beats.length - 1];
  assert.equal(lb.id, fin.id);
  assert.ok(lb.b >= finEnd - 0.002, 'last caption ends ' + lb.b + ' before its clip ends ' + finEnd);
  const slow = T.build(id, { lead: false, starts: r.t.starts, ends: { [fin.id]: fin.start + 20 }, highlight: true }).M;
  const sb = slow.TL.beats[slow.TL.beats.length - 1];
  assert.ok(Math.abs(sb.b - (fin.start + 20)) < 0.002, 'a 20 s final clip keeps its caption up for all 20 s');
  assert.ok(slow.TL.pages[sb.scene].b >= sb.b - 0.002, 'its page stays up too');
  assert.ok(slow.TL.duration > sb.b, 'the end card comes after the last caption');
  const back = V.readWav(r.wav);
  assert.equal(back.rate, 24000);
  assert.ok(Math.abs(back.samples.length / 24000 - r.t.voiceSeconds) < 0.01);
  assert.equal(r.t.open, 'hot');
  // a timing made for the hot opening is refused for the cover opening, and the cover opening can have its own
  const { execFileSync } = require('child_process');
  const tool = path.join(HERE, 'tools', 'render.cjs');
  assert.throws(() => execFileSync(process.execPath, [tool, id, '--no-lead', '--open', 'cover', '--voice', r.wav, '--timing', r.timing, '--no-video', '--out', dir], { stdio: 'pipe' }), /not this Short/);
  const oc = Object.assign({}, o, { open: 'cover' }), cdir = path.join(dir, 'cover');
  fakeClips(cdir, V.lines(id, oc).lines);
  const rc = V.place(id, cdir, Object.assign({ out: cdir }, oc));
  assert.equal(rc.t.open, 'cover');
  const Mc = T.build(id, { lead: false, open: 'cover', starts: rc.t.starts, highlight: true }).M;
  rc.t.lines.slice(1, -1).forEach((ln) => assert.ok(Math.abs(Mc.TL.beats.find((x) => x.id === ln.id).a - ln.start) < 0.002, 'cover ' + ln.id));
  execFileSync(process.execPath, [tool, id, '--no-lead', '--open', 'cover', '--voice', rc.wav, '--timing', rc.timing, '--no-video', '--out', dir], { stdio: 'pipe' });
  // clips for another Short are refused
  clips[2].text += ' extra';
  fs.writeFileSync(path.join(dir, 'clips.json'), JSON.stringify({ voice: 'test', speed: 1, clips }));
  assert.throws(() => V.place(id, dir, Object.assign({ out: dir }, o)), /not this Short/);
});

test('harp waltz: the same every time, plays only at the start and the end, and sits under the voice', () => {
  const MU = require(path.join(HERE, 'src', 'music.js'));
  const o = { dur: 60, first: 3, last: 50 };
  const a = MU.render(o), b = MU.render(o);
  assert.equal(a.L.length, Math.ceil(60 * SR));
  assert.deepEqual(a.L.slice(0, 4800), b.L.slice(0, 4800));
  assert.ok(rms(a.L, 0.2, 3) > 0.01, 'the opening phrase plays before the first sentence');
  assert.ok(rms(a.L, 7.2, 49.6) === 0, 'no music between the opening fade (first + 4 s) and the ending');
  assert.ok(rms(a.L, 50, 54) > 0.01, 'the ending phrase starts just before the last sentence ends');
  assert.ok(rms(a.L, 59.99, 60) < 0.02, 'the last second fades out');
  let p = 0; for (let i = 0; i < a.L.length; i++) p = Math.max(p, Math.abs(a.L[i]), Math.abs(a.R[i]));
  assert.ok(p <= 0.5 + 1e-6, 'peaks stay near -6 dBFS before the mix');
  // the opening sits 8 LU under a -20 LUFS voice
  const g = MU.gainFor(-20, A.lufs), op = MU.opening();
  const scaled = { L: op.L.map((x) => x * g), R: op.R.map((x) => x * g) };
  assert.ok(Math.abs(A.lufs(scaled.L, scaled.R) - -28) < 0.2);
  // with no known end (the puppet scenes keep theirs elsewhere), the closing phrase still plays before the end
  const u = MU.render({ dur: 60, first: 3, last: undefined });
  assert.ok(rms(u.L, 57.5, 59) > 0.01);
  // a short video: the ending never starts before the opening has faded
  const s = MU.render({ dur: 8, first: 1, last: 2 });
  assert.ok(rms(s.L, 4.9, 5) > 0 && s.L.length === 8 * SR);
});

test('deep dive: a page-turn rustle as each spread turns (recall and end card included), and no pencil', () => {
  const E = require(path.join(HERE, 'src', 'engine.js')); require(path.join(HERE, 'src', 'drawings.js'));
  const LONG = require(path.join(HERE, 'src', 'long.js'));
  const lib = JSON.parse(fs.readFileSync(path.join(HERE, 'cards', 'approved-cards.json'), 'utf8'));
  const card = lib.find((e) => e.card.id === 'petrichor').card, M = LONG.build(card, { rich: false });
  const cues = M.sounds(), sp = M.spreads();
  assert.deepEqual(cues.turns, sp.slice(1).map((s) => s.at));
  assert.equal(cues.turns.length, M.pages.length - 1 + 2);
  assert.deepEqual(cues.strokes, []); assert.deepEqual(cues.labels, []);
  const fx = FX.render(cues, M.TL.duration, card.id, 'turns');
  const t = cues.turns[0], layer = fx.layers[0];
  assert.ok(rms(layer.L, t, t + 0.6) > 0 && rms(layer.L, t - 1.5, t - 0.5) === 0);
});

test('deep dive: a slow last body sentence keeps its page until its narration ends', () => {
  require(path.join(HERE, 'src', 'engine.js')); require(path.join(HERE, 'src', 'drawings.js'));
  const LONG = require(path.join(HERE, 'src', 'long.js'));
  const lib = JSON.parse(fs.readFileSync(path.join(HERE, 'cards', 'approved-cards.json'), 'utf8'));
  const card = lib.find((e) => e.card.id === 'petrichor').card;
  const M0 = LONG.build(card, { rich: false }), last = M0.TL.beats.filter((b) => !/^recall\./.test(b.id)).pop();
  const late = last.b + 20, M = LONG.build(card, { rich: false, ends: { [last.id]: late } });
  assert.ok(M.TL.beats.find((b) => b.id === last.id).b >= late - 1e-9);
  assert.ok(M.spreads().find((s) => s.kind === 'recall').at >= late - 1e-9, 'the recall spread waits for the last body sentence');
});
