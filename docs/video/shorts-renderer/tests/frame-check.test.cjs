// Checks for tools/frame-check.cjs on made-up frames, so they need neither ffmpeg nor a rendered video.
// Run from the repo root:  node --test docs/video/shorts-renderer/tests/frame-check.test.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { analyse } = require(path.join(__dirname, '..', 'tools', 'frame-check.cjs'));

const W = 90, H = 160, N = W * H;
// An ivory page (about 0.9 luma) with a faint fixed texture and a small pen dot that moves one pixel every frame.
function page(i) {
  const f = new Uint8Array(N);
  for (let j = 0; j < N; j++) f[j] = 228 + ((j * 7919) % 5);
  const x = 10 + (i % 70), y = 40 + (Math.floor(i / 70) % 40);
  for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) f[(y + dy) * W + x + dx] = 40;
  return f;
}
function video(n, edit) {
  const out = new Uint8Array(n * N);
  for (let i = 0; i < n; i++) { const f = page(i); if (edit) edit(i, f); out.set(f, i * N); }
  return out;
}

test('a normal ivory Short has no problems', () => {
  const A = analyse(video(300), W, H);
  assert.deepEqual(A.dark, []);
  assert.deepEqual(A.blank, []);
  assert.deepEqual(A.still, []);
  assert.deepEqual(A.jumps, []);
});

test('a black frame is a dark frame and a jump', () => {
  const A = analyse(video(300, (i, f) => { if (i === 100) f.fill(0); }), W, H);
  assert.deepEqual(A.dark, [100]);
  assert.ok(A.jumps.includes(100));
});

test('half a second of a flat frame is a blank stretch', () => {
  const A = analyse(video(300, (i, f) => { if (i >= 150 && i < 170) f.fill(230); }), W, H);
  assert.deepEqual(A.blank, [[150, 169]]);
});

test('more than 4 seconds with nothing moving is a still stretch; less is not', () => {
  const still = (from, to) => (i, f) => { if (i >= from && i < to) f.set(page(from)); };
  assert.equal(analyse(video(400, still(100, 250)), W, H).still.length, 1);
  assert.equal(analyse(video(400, still(100, 200)), W, H).still.length, 0);
});

test('a change inside the caption box is a caption swap, not a jump', () => {
  const A = analyse(video(300, (i, f) => { if (i >= 120) for (let y = 100; y < 112; y++) for (let x = 20; x < 70; x++) f[y * W + x] = 30; }), W, H);
  assert.deepEqual(A.captions, [120]);
  assert.deepEqual(A.jumps, []);
});

test('a planned cut is not reported as a jump', () => {
  const cut = (i, f) => { if (i >= 200) for (let j = 0; j < N / 2; j++) f[j] = 60; };
  assert.deepEqual(analyse(video(300, cut), W, H).jumps, [200]);
  assert.deepEqual(analyse(video(300, cut), W, H, { planned: [[200, 200]] }).jumps, []);
});
