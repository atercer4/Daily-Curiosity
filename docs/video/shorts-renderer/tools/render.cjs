#!/usr/bin/env node
// Headless render of a Short, without a browser: the same sources the page uses, drawn on a node
// canvas and encoded with the system ffmpeg (H.264, 1080x1920, 30 fps, silent).
//
//   node tools/render.cjs <card-id> [--cut long|short|deep] [--captions phrases|sentences] [--open hot|cover]
//                         [--template] [--plain] [--no-lead] [--stills] [--no-video] [--out DIR]
//                         [--voice WAV --timing JSON] [--sfx | --no-sfx] [--sfx-mode turns|quiet|full] [--sfx-volume 0-2] [--music harp|none]
//
// Writes into DIR (default ./out): <id>-short-<N>s.mp4, and with --stills the cover/thumbnail still and the
// stills the page puts in its zip (two points on each page and the end card) as PNGs.
// --cut deep makes the card's deep dive instead, a 16:9 video of the whole card (1920x1080, src/long.js):
// <id>-deep-dive-<N>s.mp4, plus <id>-deep-dive-<N>s.srt, the captions for the upload.
// --template uses the template Short for a card that also has a bespoke one (shadow-puppetry).
// --plain leaves out the richer look (paper texture, light, and the detailed opening where a card has one).
// --no-lead leaves out the cover line and new hook of a card that has one (src/leads.js), for the plain Short.
// Sound: --voice and --timing add a narration made by tools/voice.cjs (captions pinned to it, the spoken word
// in gold). Paper sounds (src/sfx.js) come with a voice, or alone with --sfx; --no-sfx leaves them out.
// --sfx-mode: turns (page turns only, the default), quiet (pencil 12 dB down) or full (the first test's level). --music harp (the default with a voice; the owner's pick, 31 Dec 2026) plays the built-in harp waltz (src/music.js) at the start
// and end only; --music none leaves it out. With sound, the track is set to about -14 LUFS and the MP4 carries AAC.
// The generated ambient music and a music file of your own are mixed only in the page.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const T = require('./lib.cjs');

function args(argv) {
  const o = { cut: 'long', captions: 'phrases', open: 'hot', out: 'out', video: true, stills: false, template: false, look: 'rich', lead: true, sfx: null, sfxVol: 1, sfxMode: 'turns', music: null };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--cut') o.cut = argv[++i];
    else if (a === '--captions') o.captions = argv[++i];
    else if (a === '--open') o.open = argv[++i];
    else if (a === '--out') o.out = argv[++i];
    else if (a === '--stills') o.stills = true;
    else if (a === '--no-video') o.video = false;
    else if (a === '--template') o.template = true;
    else if (a === '--plain') o.look = 'plain';
    else if (a === '--no-lead') o.lead = false;
    else if (a === '--voice') o.voice = argv[++i];
    else if (a === '--timing') o.timing = argv[++i];
    else if (a === '--sfx') o.sfx = true;
    else if (a === '--no-sfx') o.sfx = false;
    else if (a === '--sfx-volume') o.sfxVol = Number(argv[++i]);
    else if (a === '--sfx-mode') o.sfxMode = argv[++i];
    else if (a === '--music') o.music = argv[++i];
    else if (a === '-h' || a === '--help') { o.help = true; }
    else rest.push(a);
  }
  o.id = rest[0];
  if (!!o.voice !== !!o.timing) { console.error('--voice and --timing go together (both come from tools/voice.cjs place).'); process.exit(1); }
  if (o.sfx === null) o.sfx = !!o.voice && o.cut !== 'deep' && !(o.id === 'shadow-puppetry' && !o.template);   // paper sounds only exist for template Shorts
  if (o.help || !o.id || !(o.sfxVol >= 0 && o.sfxVol <= 2) || !/^(turns|quiet|full)$/.test(o.sfxMode) || !(o.music === null || /^(harp|none)$/.test(o.music)) || !/^(long|short|deep)$/.test(o.cut) || !/^(phrases|sentences)$/.test(o.captions) || !/^(hot|cover)$/.test(o.open)) {
    console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 24).join('\n').replace(/^\/\/ ?/gm, ''));
    process.exit(o.help ? 0 : 1);
  }
  return o;
}

// when each line's narration ends, from the timing file: its ends field, or (older files) start + seconds of
// the last line, so the last caption stays up until it has been spoken
function timingEnds(t) {
  if (t.ends && typeof t.ends === 'object') return t.ends;
  const ln = Array.isArray(t.lines) ? t.lines[t.lines.length - 1] : null;
  return ln && ln.id !== 'question' ? { [ln.id]: ln.start + ln.seconds } : {};
}

function stillTimes(M, bespoke, cut) {
  if (M.stillTimes) return M.stillTimes();
  const DUR = M.TL.duration, bt = M.TL.beats;
  if (bespoke) {
    return cut === 'long'
      ? [2.9, bt[2].b - 0.5, bt[4].b - 0.5, bt[6].b - 0.5, bt[10].b - 0.5, DUR - 0.3]
      : [2.9, bt[1].a + 1.0, bt[2].b - 0.5, bt[3].b - 0.5, bt[4].b - 0.5, DUR - 0.3];
  }
  const pg = [];
  M.pages.forEach((p) => { const a = Math.max(p.at + 0.9, 0.3); pg.push(a + (p.b - a) * 0.4, p.b - 0.4); });
  return [-1].concat(pg, [DUR - 0.3]);
}

async function main() {
  const o = args(process.argv.slice(2));
  let timing = null;
  if (o.timing) {
    timing = JSON.parse(fs.readFileSync(o.timing, 'utf8'));
    // a timing made for the other opening would put every caption out of step with the voice
    if (timing.card !== o.id || timing.cut !== o.cut || timing.lead !== o.lead || (timing.open || 'hot') !== o.open || !!timing.template !== !!o.template) {
      console.error('That timing file is for ' + timing.card + ' (' + timing.cut + (timing.lead ? '' : ', --no-lead') + ', --open ' + (timing.open || 'hot') + (timing.template ? ', --template' : '') + '), not this Short.'); process.exit(1);
    }
  }
  const bo = { cut: o.cut, captionMode: o.captions, open: o.open, template: o.template, look: o.look, lead: o.lead };
  if (timing) Object.assign(bo, { starts: timing.starts, ends: timingEnds(timing), highlight: true, minDuration: (timing.voiceStart || 0) + timing.voiceSeconds + 1.5 });
  const { M, card, bespoke } = T.build(o.id, bo);
  const FW = M.W || T.W, FH = M.H || T.H;
  const cv = T.canvas.createCanvas(FW, FH), ctx = cv.getContext('2d');
  M.layout(ctx);
  const grain = T.makeGrain(FW, FH);
  const DUR = M.TL.duration, N = Math.round(DUR * T.FPS);
  fs.mkdirSync(o.out, { recursive: true });
  const base = card.id + (M.format === 'deep-dive' ? '-deep-dive-' : '-short-') + Math.round(DUR) + 's' + (bespoke ? '-puppets' : '');
  if (M.srt) { fs.writeFileSync(path.join(o.out, base + '.srt'), M.srt()); console.log('captions: ' + path.join(o.out, base + '.srt')); }

  if (o.stills) {
    const ts = stillTimes(M, bespoke, o.cut);
    ts.forEach((s, i) => {
      if (s < 0) {
        M.drawCover(ctx, T.S);
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.22; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(grain, 0, 0); ctx.restore();
      } else M.draw(ctx, s, T.S, grain);
      const name = s < 0 ? base + '-cover-thumbnail.png' : base + '-still-' + String(i).padStart(2, '0') + '-' + s.toFixed(1) + 's.png';
      fs.writeFileSync(path.join(o.out, name), cv.toBuffer('image/png'));
    });
    console.log('stills: ' + ts.length + ' PNGs in ' + o.out);
  }

  if (o.video) {
    const file = path.join(o.out, base + (o.voice ? '-voice' : '') + (o.sfx ? '-sfx' : '') + '.mp4');
    let ain = [];
    if (o.music === null) o.music = o.voice ? 'harp' : 'none';   // the owner's pick (31 Dec 2026): the harp waltz at the start and end
    if (o.voice || o.sfx || o.music === 'harp') {
      if (o.sfx && (bespoke || M.format === 'deep-dive' || !M.sounds)) { console.error('Paper sounds are only made for template Shorts here; use --no-sfx.'); process.exit(1); }
      const A = require(path.join(T.ROOT, 'src', 'audio.js')), FX = require(path.join(T.ROOT, 'src', 'sfx.js'));
      let voice = null;
      if (o.voice) {
        const { execFileSync } = require('child_process');
        const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', o.voice, '-f', 'f32le', '-ac', '1', '-ar', String(A.SR), '-'], { maxBuffer: 1 << 30 });
        voice = { L: new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), start: timing.voiceStart || 0, gain: 1 };
      }
      const fx = o.sfx ? FX.render(M.sounds(), DUR, card.id, o.sfxMode) : null;
      let music = null;
      if (o.music === 'harp') {
        const MU = require(path.join(T.ROOT, 'src', 'music.js')), bt = M.TL.beats;
        // the puppet scenes keep their last caption's end in TL.turns.end
        const last = isFinite(M.TL.end) ? M.TL.end : (M.TL.turns && M.TL.turns.end) || DUR - 3;
        const mu = MU.render({ dur: DUR, first: bt && bt.length && isFinite(bt[0].a) ? bt[0].a : 1, last });
        music = { L: mu.L, R: mu.R, gain: MU.gainFor(voice ? A.lufs(voice.L, voice.L) : -Infinity, A.lufs) };
      }
      const mixd = A.master({ dur: DUR, voice, music, sfx: FX.forMaster(fx, 0.4 * o.sfxVol) });
      const raw = Buffer.alloc(mixd.L.length * 8);
      for (let i = 0; i < mixd.L.length; i++) { raw.writeFloatLE(mixd.L[i], i * 8); raw.writeFloatLE(mixd.R[i], i * 8 + 4); }
      const af = path.join(o.out, base + '.audio.f32');
      fs.writeFileSync(af, raw);
      ain = ['-f', 'f32le', '-ar', String(A.SR), '-ac', '2', '-i', af];
      console.log('sound: ' + [o.voice && 'voice', o.sfx && 'paper sounds', o.music === 'harp' && 'harp waltz at the start and end'].filter(Boolean).join(' + ') + ', ' + mixd.lufs.toFixed(1) + ' LUFS, peak ' + mixd.peakDb.toFixed(1) + ' dBFS');
      process.on('exit', () => { try { fs.unlinkSync(af); } catch (e) {} });
    }
    const aout = ain.length ? ['-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '192k', '-t', DUR.toFixed(3)] : [];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', FW + 'x' + FH, '-r', String(T.FPS), '-i', '-'].concat(ain,
      ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(T.FPS)], aout, ['-movflags', '+faststart', file]), { stdio: ['pipe', 'inherit', 'inherit'] });
    ff.on('error', (e) => { console.error('Could not start ffmpeg (is it installed?): ' + e.message); process.exit(2); });
    const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exited with ' + c)))));
    for (let i = 0; i < N; i++) {
      M.draw(ctx, i / T.FPS, T.S, grain);
      const buf = Buffer.from(ctx.getImageData(0, 0, FW, FH).data.buffer);
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (process.stderr.isTTY && i % 30 === 0) process.stderr.write('\rframe ' + i + '/' + N);
    }
    ff.stdin.end();
    await done;
    if (process.stderr.isTTY) process.stderr.write('\n');
    console.log('video: ' + file + ' (' + DUR.toFixed(1) + ' s, ' + N + ' frames)');
  }
}
main().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
