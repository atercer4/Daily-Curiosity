#!/usr/bin/env node
// Frame check for finished Daily Curiosity videos: looks at every frame of a rendered MP4 and reports what would
// look broken on a phone. It needs ffmpeg and ffprobe on the PATH and nothing else (no npm packages).
//
//   node tools/frame-check.cjs <video.mp4> [more.mp4 ...] [--out <dir>] [--sheets] [--planned <a-b,c-d>]
//
//   --out <dir>    also write <name>.report.md there (and the contact sheets with --sheets)
//   --sheets       2-second contact sheets (10 x 6 frames, 108x192 each), for a reviewer to skim the whole video
//   --planned a-b  frame ranges where a hard change is intended, so a jump there is not reported
//
// What it checks (exit code 1 if any "problem" is found):
//   - specs: H.264, yuv420p, 30 fps, 1080x1920 (Short) or 1920x1080 (deep dive); a Short should run 30-75 s
//   - sound: silent videos are reported as silent; with sound, loudness near -14 LUFS and true peak at most -1 dBTP
//     (VIDEO_PROCESS.md section 3)
//   - dark frames: a frame that is almost black (a render glitch; no Daily Curiosity frame is black)
//   - blank stretches: half a second or more of a flat frame with nothing on it
//   - still stretches: 4 seconds or more with nothing moving except the richer look's drifting light. The renderer
//     keeps something moving at least every 4 seconds (README "Figures"), so a longer still is a fault
//     in a Short (in a deep dive it is only reported, since the recall pause and the end card hold on purpose)
//   - jumps: a single frame that changes much more than its neighbours, outside the caption box. Page turns and
//     draw-ons change over several frames and are not jumps; caption swaps are counted separately
//
// Adapted from short_qa.py in claude-animated-shorts (https://github.com/mromidev/claude-animated-shorts), whose
// licence follows. The original treats bright frames as errors and any 12-frame hold as frozen; both are normal on
// Daily Curiosity's ivory pages, so this version checks blank and still stretches instead, and ignores caption swaps.
//
// MIT License
//
// Copyright (c) 2026 Mr omi
//
// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
// documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
// rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
// permit persons to whom the Software is furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all copies or substantial portions of
// the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
// THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
// TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const FPS = 30;
const LIMITS = {
  dark: 0.04,          // mean luma (0-1) under this = a dark frame
  flat: 0.015,         // luma standard deviation under this = nothing on the frame
  blankFrames: 15,     // 0.5 s of flat frames
  still: 0.05,         // mean absolute change per pixel (0-255, at 90x160) under this = nothing moving
  stillFrames: 120,    // 4 s
  captionBand: [0.6, 0.74], // the caption box, 62-72 % of a Short's height (VIDEO_PROCESS.md section 6), with a margin
  captionShare: 0.8,   // a change with this share inside the caption band is a caption swap
  lufs: -14, lufsTol: 1.5, peak: -1
};

// Pure analysis of a decoded video: gray is n frames of w x h luma bytes. Returns frame lists and spans.
function analyse(gray, w, h, opts) {
  opts = opts || {};
  const L = Object.assign({}, LIMITS, opts.limits || {});
  const N = w * h, n = Math.floor(gray.length / N);
  const mean = new Float64Array(n), std = new Float64Array(n), diff = new Float64Array(n), capShare = new Float64Array(n);
  const vertical = h > w, c0 = Math.floor(L.captionBand[0] * h), c1 = Math.ceil(L.captionBand[1] * h);
  for (let i = 0; i < n; i++) {
    let s = 0, q = 0, d = 0, dc = 0;
    for (let j = 0; j < N; j++) {
      const v = gray[i * N + j]; s += v; q += v * v;
      if (i) { const a = Math.abs(v - gray[(i - 1) * N + j]); d += a; const y = (j / w) | 0; if (y >= c0 && y < c1) dc += a; }
    }
    const m = s / N; mean[i] = m / 255; std[i] = Math.sqrt(Math.max(0, q / N - m * m)) / 255;
    diff[i] = i ? d / N : 0; capShare[i] = d ? dc / d : 0;
  }
  const planned = new Set();
  (opts.planned || []).forEach(([a, b]) => { for (let f = a - 1; f <= b + 1; f++) planned.add(f); });
  const spans = (test, min) => {
    const out = []; let s = -1;
    for (let i = 0; i <= n; i++) {
      if (i < n && test(i)) { if (s < 0) s = i; } else { if (s >= 0 && i - s >= min) out.push([s, i - 1]); s = -1; }
    }
    return out;
  };
  const dark = []; for (let i = 0; i < n; i++) if (mean[i] < L.dark) dark.push(i);
  const blank = spans((i) => std[i] < L.flat, L.blankFrames);
  const still = spans((i) => i > 0 && diff[i] < L.still, L.stillFrames);
  // A jump is a change much bigger than the frames around it, with a calm frame right before or right after it: a
  // cut, or a single wrong frame (which jumps going in and coming out). Movement such as a page turn builds up and
  // dies down over several frames, so its biggest frame has busy frames on both sides and is not a jump.
  const jumps = [], captions = [];
  for (let i = 1; i < n; i++) {
    const win = Array.from(diff.slice(Math.max(1, i - 8), Math.min(n, i + 9))).sort((a, b) => a - b), med = win[win.length >> 1];
    if (!(diff[i] > 3 * med + 1)) continue;
    const calm = (d) => d < Math.max(1, 0.25 * diff[i]);
    if (!(calm(diff[i - 1]) || (i + 1 < n && calm(diff[i + 1])) || i + 1 === n)) continue;
    if (vertical && capShare[i] >= L.captionShare) captions.push(i);
    else if (!planned.has(i)) jumps.push(i);
  }
  let held = 0; for (let i = 1; i < n; i++) if (diff[i] < L.still) held++;
  return { n, mean, std, diff, dark, blank, still, jumps, captions, heldShare: n > 1 ? held / (n - 1) : 0 };
}

function run(cmd, args, bin) {
  const r = spawnSync(cmd, args, { maxBuffer: 1 << 30, encoding: bin ? 'buffer' : 'utf8' });
  if (r.error) { console.error('Could not start ' + cmd + ' (is it installed?): ' + r.error.message); process.exit(2); }
  return r;
}
const tc = (f) => { const s = f / FPS; return Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0'); };
const at = (f) => 'f' + f + ' (' + tc(f) + ')';
const span = ([a, b]) => at(a) + ' to ' + at(b) + ', ' + ((b - a + 1) / FPS).toFixed(1) + ' s';

function check(vid, opts) {
  const problems = [], look = [], info = [];
  const pr = JSON.parse(run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels:format=duration', '-of', 'json', vid]).stdout || '{}');
  const v = (pr.streams || []).find((s) => s.codec_type === 'video');
  if (!v) return { problems: ['No video stream (is this an MP4?).'], look, info };
  const au = pr.streams.filter((s) => s.codec_type === 'audio');
  const dur = parseFloat((pr.format || {}).duration || '0');
  const [fn, fd] = String(v.r_frame_rate).split('/').map(Number), fps = fd ? fn / fd : fn;
  const vertical = v.height > v.width;
  info.push(`Specs: ${v.width}x${v.height}, ${v.codec_name} ${v.pix_fmt}, ${fps.toFixed(2)} fps, ${dur.toFixed(2)} s, ` + (au.length ? au.map((s) => `${s.codec_name} ${s.sample_rate} Hz ${s.channels} ch`).join(', ') : 'silent (no audio track)'));
  if (v.codec_name !== 'h264') problems.push(`Video codec is ${v.codec_name}, not H.264.`);
  if (v.pix_fmt !== 'yuv420p') problems.push(`Pixel format is ${v.pix_fmt}, not yuv420p (some phones won't play it).`);
  if (Math.abs(fps - FPS) > 0.01) problems.push(`Frame rate is ${fps.toFixed(2)}, not 30.`);
  if (!((v.width === 1080 && v.height === 1920) || (v.width === 1920 && v.height === 1080))) problems.push(`Size is ${v.width}x${v.height}, not 1080x1920 or 1920x1080.`);
  if (vertical && (dur < 30 || dur > 75.5)) look.push(`A Short should run 30-75 s; this one runs ${dur.toFixed(1)} s.`);
  if (au.length) {
    const e = run('ffmpeg', ['-hide_banner', '-nostats', '-i', vid, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr;
    const tail = e.slice(e.lastIndexOf('Summary:'));
    const I = parseFloat((/I:\s+(-?[\d.]+) LUFS/.exec(tail) || [])[1]), P = parseFloat((/Peak:\s+(-?[\d.]+|-inf) dBFS/.exec(tail) || [])[1]);
    info.push(`Loudness: ${isNaN(I) ? 'unknown' : I + ' LUFS'} integrated, true peak ${isNaN(P) ? 'unknown' : P + ' dBTP'}.`);
    if (!isNaN(I) && Math.abs(I - LIMITS.lufs) > LIMITS.lufsTol) look.push(`Loudness is ${I} LUFS; the target is about -14.`);
    if (!isNaN(P) && P > LIMITS.peak) problems.push(`True peak is ${P} dBTP, above -1 (it may clip on upload).`);
  }
  const W = 90, H = vertical ? 160 : 51;
  const raw = run('ffmpeg', ['-v', 'error', '-i', vid, '-vf', `scale=${W}:${H}:flags=area,format=gray`, '-f', 'rawvideo', '-'], true).stdout;
  const A = analyse(raw, W, H, opts);
  info.push(`Frames: ${A.n}; ${Math.round(A.heldShare * 100)} % of frames change very little; ${A.captions.length} caption swaps.`);
  if (A.dark.length) problems.push(`${A.dark.length} dark frame(s), first at ${at(A.dark[0])}.`);
  A.blank.forEach((s) => problems.push(`Blank frame for ${span(s)}.`));
  // The 4-second rule is the Shorts' own; a deep dive holds still on purpose for the recall pause and its end card.
  A.still.forEach((s) => (vertical ? problems : look).push(`Nothing moves for ${span(s)}.` + (vertical ? '' : ' A deep dive may hold here on purpose (recall pause, end card).')));
  A.jumps.forEach((f) => look.push(`Sudden jump into ${at(f)} (one frame changes much more than the frames around it).`));
  if (opts.out) {
    const base = path.join(opts.out, path.basename(vid).replace(/\.[^.]+$/, ''));
    fs.mkdirSync(opts.out, { recursive: true });
    if (opts.sheets) {
      run('ffmpeg', ['-v', 'error', '-y', '-i', vid, '-vf', 'scale=108:192:flags=area,tile=10x6', '-q:v', '4', base + '.sheet-%03d.jpg']);
      info.push('Contact sheets: ' + path.basename(base) + '.sheet-NNN.jpg, 2 s each.');
    }
    fs.writeFileSync(base + '.report.md', report(vid, { problems, look, info }) + '\n');
  }
  return { problems, look, info };
}

function report(vid, r) {
  const out = ['# Frame check: ' + path.basename(vid), ''];
  r.info.forEach((x) => out.push('- ' + x));
  out.push('', r.problems.length ? '## Problems' : 'No problems found.');
  r.problems.forEach((x) => out.push('- ' + x));
  if (r.look.length) { out.push('', '## Worth a look'); r.look.forEach((x) => out.push('- ' + x)); }
  return out.join('\n');
}

function main(argv) {
  const files = [], opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') opts.out = argv[++i];
    else if (a === '--sheets') opts.sheets = true;
    else if (a === '--planned') opts.planned = String(argv[++i]).split(',').map((r) => r.split('-').map(Number));
    else if (a === '-h' || a === '--help') { console.log('Usage: node tools/frame-check.cjs <video.mp4> [more.mp4 ...] [--out <dir>] [--sheets] [--planned a-b,c-d]'); return 0; }
    else files.push(a);
  }
  if (!files.length) { console.error('Give at least one MP4. --help for usage.'); return 2; }
  let bad = 0;
  for (const f of files) {
    if (!fs.existsSync(f)) { console.error('Not found: ' + f); bad++; continue; }
    const r = check(f, opts);
    console.log(report(f, r) + '\n');
    if (r.problems.length) bad++;
  }
  return bad ? 1 : 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { analyse, LIMITS };
