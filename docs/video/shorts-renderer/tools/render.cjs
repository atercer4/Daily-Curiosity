#!/usr/bin/env node
// Headless render of a Short, without a browser: the same sources the page uses, drawn on a node
// canvas and encoded with the system ffmpeg (H.264, 1080x1920, 30 fps, silent).
//
//   node tools/render.cjs <card-id> [--cut long|short|deep] [--captions phrases|sentences] [--open hot|cover]
//                         [--template] [--plain] [--no-lead] [--stills] [--no-video] [--out DIR]
//
// Writes into DIR (default ./out): <id>-short-<N>s.mp4, and with --stills the cover/thumbnail still and the
// stills the page puts in its zip (two points on each page and the end card) as PNGs.
// --cut deep makes the card's deep dive instead, a 16:9 video of the whole card (1920x1080, src/long.js):
// <id>-deep-dive-<N>s.mp4, plus <id>-deep-dive-<N>s.srt, the captions for the upload.
// --template uses the template Short for a card that also has a bespoke one (shadow-puppetry).
// --plain leaves out the richer look (paper texture, light, and the detailed opening where a card has one).
// --no-lead leaves out the cover line and new hook of a card that has one (src/leads.js), for the plain Short.
// Sound (voiceover, music) is mixed only in the page.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const T = require('./lib.cjs');

function args(argv) {
  const o = { cut: 'long', captions: 'phrases', open: 'hot', out: 'out', video: true, stills: false, template: false, look: 'rich', lead: true };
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
    else if (a === '-h' || a === '--help') { o.help = true; }
    else rest.push(a);
  }
  o.id = rest[0];
  if (o.help || !o.id || !/^(long|short|deep)$/.test(o.cut) || !/^(phrases|sentences)$/.test(o.captions) || !/^(hot|cover)$/.test(o.open)) {
    console.error(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 16).join('\n').replace(/^\/\/ ?/gm, ''));
    process.exit(o.help ? 0 : 1);
  }
  return o;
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
  const { M, card, bespoke } = T.build(o.id, { cut: o.cut, captionMode: o.captions, open: o.open, template: o.template, look: o.look, lead: o.lead });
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
    const file = path.join(o.out, base + '.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', FW + 'x' + FH, '-r', String(T.FPS), '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(T.FPS), '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    ff.on('error', (e) => { console.error('Could not start ffmpeg (is it installed?): ' + e.message); process.exit(2); });
    const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exited with ' + c)))));
    for (let i = 0; i < N; i++) {
      M.draw(ctx, i / T.FPS, T.S, grain);
      const buf = Buffer.from(cv.data()); // copy of the raw pixels (getImageData leaks in some canvas builds)
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (global.gc && i % 20 === 0) global.gc();
      if (process.stderr.isTTY && i % 30 === 0) process.stderr.write('\rframe ' + i + '/' + N);
    }
    ff.stdin.end();
    await done;
    if (process.stderr.isTTY) process.stderr.write('\n');
    console.log('video: ' + file + ' (' + DUR.toFixed(1) + ' s, ' + N + ' frames)');
  }
}
main().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
