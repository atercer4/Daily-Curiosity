#!/usr/bin/env node
// A 20-second test clip for finding where the YouTube Shorts player covers the frame on a phone.
// Bands every 5% of the height (numbered from the top) and columns every 5% of the width on the right,
// with the renderer's real caption box, figure area and end-card address drawn where the Shorts put them.
// Upload it unlisted, open it on the phone in the Shorts player, take a screenshot, and note the lowest
// band number and the rightmost column number that the player's buttons and text leave uncovered.
//
//   node tools/safe-area-test.cjs [out.mp4]
'use strict';
const path = require('path');
const { spawn } = require('child_process');
const T = require('./lib.cjs');

const out = process.argv[2] || path.join('out', 'shorts-safe-area-test.mp4');
require('fs').mkdirSync(path.dirname(out), { recursive: true });
const W = T.W, H = T.H, S = T.S, SEC = 20;
const cv = T.canvas.createCanvas(W, H), ctx = cv.getContext('2d');
const D = (y) => y * S; // design space (540x960) to pixels

function frame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 20; i++) { ctx.fillStyle = i % 2 ? '#E9DABA' : '#F9F5E8'; ctx.fillRect(0, i * H / 20, W, H / 20); }
  // columns on the right half, every 5% of the width
  ctx.strokeStyle = 'rgba(31,30,26,0.35)'; ctx.lineWidth = 2; ctx.font = '700 26px "Source Sans 3"'; ctx.fillStyle = '#9A3E24'; ctx.textAlign = 'center';
  for (let c = 11; c < 20; c++) { const x = c * W / 20; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let c = 11; c <= 19; c++) for (let r = 1; r < 20; r += 2) ctx.fillText('C' + c * 5, (c + 0.5) * W / 20, r * H / 20 + 60);
  // band lines and numbers (percent from the top), left edge and middle
  ctx.strokeStyle = '#1F1E1A'; ctx.lineWidth = 3;
  for (let i = 1; i < 20; i++) { const y = i * H / 20; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = '#1F1E1A'; ctx.font = '700 40px "Source Sans 3"'; ctx.textAlign = 'left';
  for (let i = 0; i < 20; i++) { ctx.fillText(String(i * 5) + '%', 24, i * H / 20 + 62); ctx.fillText(String(i * 5) + '%', 380, i * H / 20 + 62); }
  // the renderer's zones
  ctx.setLineDash([16, 10]); ctx.lineWidth = 4;
  ctx.strokeStyle = '#2E5E8C'; ctx.strokeRect(D(36), D(150), D(468), D(436));
  ctx.strokeStyle = '#B8893D'; ctx.strokeRect(D(52), D(176), D(400), D(150));
  ctx.setLineDash([]);
  ctx.font = '700 28px "Source Sans 3"'; ctx.textAlign = 'right';
  ctx.fillStyle = '#2E5E8C'; ctx.fillText('FIGURES AND LABELS', D(496), D(586) - 14);
  ctx.fillStyle = '#B8893D'; ctx.fillText('END-CARD ADDRESS', D(444), D(326) - 14);
  // a real caption box, one and two lines (phrases mode), y 592 to at most 693 of 960
  ctx.fillStyle = 'rgba(31,30,26,0.92)'; ctx.fillRect(D(52), D(592), D(400), D(693 - 592));
  ctx.fillStyle = '#F9F5E8'; ctx.font = '700 60px "Source Sans 3"'; ctx.textAlign = 'center';
  ctx.fillText('CAPTION BOX, LINE 1', D(252), D(592) + 100); ctx.fillText('CAPTION BOX, LINE 2', D(252), D(592) + 172);
  // a running clock so a screenshot shows the clip was playing
  ctx.fillStyle = '#1F1E1A'; ctx.font = '700 64px "Source Sans 3"'; ctx.fillText(t.toFixed(1) + ' s', W * 0.78, 70);
}

const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', W + 'x' + H, '-r', '30', '-i', '-',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
ff.on('error', (e) => { console.error('Could not start ffmpeg: ' + e.message); process.exit(2); });
(async () => {
  for (let i = 0; i < SEC * 30; i++) {
    frame(i / 30);
    if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  ff.on('close', (c) => { if (c) process.exit(c); frame(0); require('fs').writeFileSync(out.replace(/\.mp4$/, '.png'), cv.toBuffer('image/png')); console.log('wrote ' + out); });
})();
