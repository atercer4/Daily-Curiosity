#!/usr/bin/env node
// Narration for a Short, in two steps around tools/narrate.py (Kokoro):
//
//   node tools/voice.cjs lines <card-id> [--cut long|short] [--no-lead] [--open hot|cover] [--no-question] > lines.json
//       The words to read: the cover question (without its braces), then every caption sentence of the Short,
//       in order and word for word. A sentence that isn't in the card's own text (a hook-test hook) is marked
//       "framing": it is new wording, so it needs the owner's OK and the two-reviewer gate before it is voiced.
//   python3 tools/narrate.py lines.json clips/ --model ... --voices ... --voice af_heart --speed 1.0
//   node tools/voice.cjs place <card-id> clips/ [--cut long|short] [--no-lead] [--open hot|cover] [--out DIR]
//       Lays the clips end to end with short pauses (longer where the page turns, so the turn happens between
//       sentences), pins each caption to the moment its sentence starts, and writes DIR/<id>-voice.wav (one
//       mono track starting at 0 s) and DIR/<id>-voice-timing.json (the caption starts). Load both into the
//       page (Voiceover file, then "Load a voice timing file"), or pass them to tools/render.cjs.
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./lib.cjs');

const PAUSE = 0.45, PAGE_PAUSE = 1.2, AFTER_Q = 0.6, Q_AT = 0.3;

function opts(argv) {
  const o = { cut: 'long', lead: true, open: 'hot', question: true, out: 'out', rest: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--cut') o.cut = argv[++i];
    else if (a === '--open') o.open = argv[++i];
    else if (a === '--no-lead') o.lead = false;
    else if (a === '--no-question') o.question = false;
    else if (a === '--out') o.out = argv[++i];
    else o.rest.push(a);
  }
  return o;
}

function cardText(card) {
  const out = [];
  (function walk(v) { if (typeof v === 'string') out.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })(card);
  return out.join('\n');
}

function build(id, o, starts, ends) {
  return T.build(id, { cut: o.cut, lead: o.lead, open: o.open || 'hot', starts: starts || {}, ends: ends || {}, highlight: true }).M;
}

function lines(id, o) {
  const { M, card } = T.build(id, { cut: o.cut, lead: o.lead, open: o.open || 'hot' });
  const all = cardText(card), out = [];
  if (o.question && card.question) out.push({ id: 'question', text: String(card.question).replace(/[{}]/g, ''), framing: false });
  M.TL.beats.forEach((b) => out.push({ id: b.id, text: b.text, page: b.scene, framing: all.indexOf(b.text) < 0 }));
  const framing = out.filter((l) => l.framing).map((l) => l.id);
  return { card: id, cut: o.cut, lead: o.lead, framing, lines: out };
}

function readWav(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error(file + ' is not a WAV file');
  let p = 12, fmt = null, data = null;
  while (p + 8 <= b.length) {
    const tag = b.toString('ascii', p, p + 4), len = b.readUInt32LE(p + 4);
    if (tag === 'fmt ') fmt = { code: b.readUInt16LE(p + 8), ch: b.readUInt16LE(p + 10), rate: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
    if (tag === 'data') data = b.subarray(p + 8, p + 8 + len);
    p += 8 + len + (len & 1);
  }
  if (!fmt || !data || fmt.code !== 1 || fmt.bits !== 16) throw new Error(file + ': expected 16-bit PCM');
  const n = data.length / 2 / fmt.ch, s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = data.readInt16LE(i * 2 * fmt.ch) / 32768;
  return { rate: fmt.rate, samples: s };
}

function writeWav(file, s, rate) {
  const b = Buffer.alloc(44 + s.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + s.length * 2, 4); b.write('WAVE', 8); b.write('fmt ', 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(s.length * 2, 40);
  for (let i = 0; i < s.length; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(s[i] * 32767))), 44 + i * 2);
  fs.writeFileSync(file, b);
}

function place(id, dir, o) {
  const man = JSON.parse(fs.readFileSync(path.join(dir, 'clips.json'), 'utf8'));
  const want = lines(id, o).lines;
  const clips = man.clips;
  // the clips must be exactly this Short's lines, word for word
  if (clips.length !== want.length || clips.some((c, k) => c.id !== want[k].id || c.text !== want[k].text)) {
    throw new Error('The clips in ' + dir + ' are not this Short\'s lines (run "voice.cjs lines" for the same card, cut and lead, then narrate.py again).');
  }
  const audio = clips.map((c) => readWav(path.join(dir, c.file)));
  const rate = audio[0].rate;
  if (audio.some((a) => a.rate !== rate)) throw new Error('The clips have different sample rates.');
  const starts = {}, placed = [];
  let t = Q_AT, prevScene = 0, k = 0;
  if (clips[0].id === 'question') { placed.push({ id: 'question', a: Q_AT, d: audio[0].samples.length / rate }); t = Q_AT + placed[0].d + AFTER_Q; k = 1; }
  for (; k < clips.length; k++) {
    const d = audio[k].samples.length / rate, scene = want[k].page;
    let a = t + (scene !== prevScene ? PAGE_PAUSE - PAUSE : 0);
    starts[clips[k].id] = +a.toFixed(3);
    // the engine never starts a caption before its page has turned: read back where it really starts
    const beat = build(id, o, starts).TL.beats.find((b) => b.id === clips[k].id);
    a = beat.a; starts[clips[k].id] = +a.toFixed(3);
    placed.push({ id: clips[k].id, a, d });
    t = a + d + PAUSE; prevScene = scene;
  }
  const end = Math.max.apply(null, placed.map((p) => p.a + p.d));
  const s = new Float32Array(Math.ceil((end + 0.2) * rate));
  placed.forEach((p, i) => s.set(audio[i].samples, Math.round(p.a * rate)));
  fs.mkdirSync(o.out, { recursive: true });
  const base = path.join(o.out, id + (o.lead ? '' : '-plain') + '-' + o.cut);
  writeWav(base + '-voice.wav', s, rate);
  // the last caption stays up until its own clip has been spoken (engine opts.ends)
  const fin = placed[placed.length - 1], ends = fin && fin.id !== 'question' ? { [fin.id]: +(fin.a + fin.d).toFixed(3) } : {};
  const M = build(id, o, starts, ends);
  const timing = {
    card: id, cut: o.cut, lead: o.lead, open: o.open || 'hot', voice: man.voice, speed: man.speed, voiceStart: 0, voiceSeconds: +(s.length / rate).toFixed(3),
    starts, ends, lines: placed.map((p) => ({ id: p.id, start: +p.a.toFixed(3), seconds: +p.d.toFixed(3) })),
    shortSeconds: Math.max(M.TL.duration, Math.ceil((s.length / rate + 1.5) * 30) / 30)
  };
  fs.writeFileSync(base + '-voice-timing.json', JSON.stringify(timing, null, 1) + '\n');
  return { wav: base + '-voice.wav', timing: base + '-voice-timing.json', t: timing };
}

if (require.main === module) {
  const [cmd, id, dir] = process.argv.slice(2);
  const o = opts(process.argv.slice(3));
  if (cmd === 'lines' && id) process.stdout.write(JSON.stringify(lines(id, o), null, 1) + '\n');
  else if (cmd === 'place' && id && dir) { o.rest.shift(); const r = place(id, dir, o); console.log('voice: ' + r.wav + '\ntiming: ' + r.timing + '\nShort: ' + r.t.shortSeconds.toFixed(1) + ' s'); }
  else { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 15).join('\n').replace(/^\/\/ ?/gm, '')); process.exit(1); }
}
module.exports = { lines, place, readWav, writeWav };
