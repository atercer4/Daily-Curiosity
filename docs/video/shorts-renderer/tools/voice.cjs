#!/usr/bin/env node
// Narration for a Short, in two steps around tools/narrate.py (Kokoro):
//
//   node tools/voice.cjs lines <card-id> [--cut long|short|deep] [--no-lead] [--open hot|cover] [--no-question]
//                             [--no-brand] [--template] > lines.json
//       The words to read: the cover question (without its braces), then every caption sentence of the Short,
//       in order and word for word. Brand lines (owner, 31 Dec 2026): a Short opens straight on the question and
//       ends with the sign-off "That's today's Daily Curiosity." as the page turns to the address card; a deep
//       dive opens with "This is Daily Curiosity. Today's curiosity is:" before the question. --no-brand leaves
//       them out. A sentence that isn't in the card's own text (a hook-test hook) is marked
//       "framing": it is new wording, so it needs the owner's OK and the two-reviewer gate before it is voiced.
//   python3 tools/narrate.py lines.json clips/ --model ... --voices ... [--voice af_heart --speed 0.9]
//   node tools/voice.cjs place <card-id> clips/ [--cut long|short|deep] [--no-lead] [--open hot|cover] [--no-brand] [--template] [--out DIR]
//       Lays the clips end to end with short pauses (longer where the page turns, so the turn happens between
//       sentences), pins each caption to the moment its sentence starts, and writes DIR/<id>-voice.wav (one
//       mono track starting at 0 s) and DIR/<id>-voice-timing.json (the caption starts). Load both into the
//       page (Voiceover file, then "Load a voice timing file"), or pass them to tools/render.cjs.
// --template narrates the template Short of a card that also has a bespoke one (shadow-puppetry). The bespoke puppet
// Short has no sentence ids to pin a voice to, so it is refused without --template.
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./lib.cjs');

const PAUSE = 0.45, PAGE_PAUSE = 1.2, REVEAL_PAUSE = 2.5, AFTER_Q = 0.6, Q_AT = 0.3, AFTER_INTRO = 0.3, SIGNOFF_GAP = 0.6;
// the owner's brand lines (31 Dec 2026): spoken only, never captioned; they make no claim, so they need no fact check
const INTRO = 'This is Daily Curiosity. Today\u2019s curiosity is:', SIGNOFF = 'That\u2019s today\u2019s Daily Curiosity.';

function opts(argv) {
  const o = { cut: 'long', lead: true, open: 'hot', question: true, brand: true, template: false, out: 'out', rest: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--cut') o.cut = argv[++i];
    else if (a === '--open') o.open = argv[++i];
    else if (a === '--no-lead') o.lead = false;
    else if (a === '--no-question') o.question = false;
    else if (a === '--no-brand') o.brand = false;
    else if (a === '--template') o.template = true;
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

function shortFor(id, o, extra) {
  const r = T.build(id, Object.assign({ cut: o.cut, lead: o.lead, open: o.open || 'hot', template: !!o.template }, extra || {}));
  if (r.bespoke) throw new Error('The puppet Short for ' + id + ' has no sentence ids to narrate. Add --template to narrate its template Short (and pass --template to tools/render.cjs too).');
  return r;
}
function build(id, o, starts, ends) {
  return shortFor(id, o, { starts: starts || {}, ends: ends || {}, highlight: true }).M;
}

function lines(id, o) {
  const { M, card } = shortFor(id, o);
  const all = cardText(card), out = [];
  const deep = o.cut === 'deep', brand = o.brand !== false;
  if (brand && deep) out.push({ id: 'intro', text: INTRO, framing: false, brand: true });
  if (o.question && card.question) out.push({ id: 'question', text: String(card.question).replace(/[{}]/g, ''), framing: false });
  M.TL.beats.forEach((b) => out.push({ id: b.id, text: b.text, page: b.scene, framing: all.indexOf(b.text) < 0 }));
  if (brand && !deep) out.push({ id: 'signoff', text: SIGNOFF, framing: false, brand: true });
  const framing = out.filter((l) => l.framing).map((l) => l.id);
  return { card: id, cut: o.cut, lead: o.lead, template: !!o.template, framing, lines: out };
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
  const dur = (i) => audio[i].samples.length / rate;
  // spoken before the first caption: the deep dive's intro, then the question
  for (; k < clips.length && (clips[k].id === 'intro' || clips[k].id === 'question'); k++) {
    placed.push({ id: clips[k].id, a: t, d: dur(k) });
    t += dur(k) + (clips[k].id === 'intro' ? AFTER_INTRO : AFTER_Q);
  }
  for (; k < clips.length; k++) {
    const d = dur(k), scene = want[k].page;
    if (clips[k].id === 'signoff') {
      // as the last page turns to the address card, after the last caption has been spoken
      const last = placed[placed.length - 1];
      placed.push({ id: 'signoff', a: last.a + last.d + SIGNOFF_GAP, d, brand: true });
      continue;
    }
    // a deep dive's recall: a longer pause after the prompt, time to think before the reveal
    let a = t + (scene !== prevScene ? PAGE_PAUSE - PAUSE : 0) + (clips[k].id === 'recall.1' ? REVEAL_PAUSE - PAUSE : 0);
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
  const caps = placed.filter((p) => !/^(question|intro|signoff)$/.test(p.id)), fin = caps[caps.length - 1];
  const ends = fin ? { [fin.id]: +(fin.a + fin.d).toFixed(3) } : {};
  // a deep dive also records when its last body sentence ends, so the recall spread waits for it
  const body = caps.filter((p) => !/^recall\./.test(p.id)), lastBody = body[body.length - 1];
  if (o.cut === 'deep' && lastBody && lastBody !== fin) ends[lastBody.id] = +(lastBody.a + lastBody.d).toFixed(3);
  const M = build(id, o, starts, ends);
  const timing = {
    card: id, cut: o.cut, lead: o.lead, open: o.open || 'hot', template: !!o.template, voice: man.voice, speed: man.speed, voiceStart: 0, voiceSeconds: +(s.length / rate).toFixed(3),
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
  else { console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 19).join('\n').replace(/^\/\/ ?/gm, '')); process.exit(1); }
}
module.exports = { lines, place, readWav, writeWav };
