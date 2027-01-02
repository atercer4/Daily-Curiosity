// Daily Curiosity Shorts renderer: the built-in music, the harp waltz (owner's pick, 31 Dec 2026).
// Original music written for this project and made here in code, so it needs no licence: a harp climbing and falling
// in 3/4 at 132 bpm, a music-box tune over it, D major. It plays only at the edges of a video:
// - opening: I then V, landing on the home chord, which rings on. Full under the question, then a 4 s fade under
//   the first spoken sentence, so it sounds finished rather than cut off (owner: "1 and 2 together").
// - ending: IV, ii, V, landing on the home chord, from just before the last sentence ends, under the sign-off and
//   the address card, fading over the last second.
// render({ dur, first, last }) returns { L, R } Float32Arrays at 48 kHz for DCAUDIO.master's music, peaking near
// -6 dBFS: first is when the first caption starts, last when the last one ends. Plain JavaScript, no Web Audio,
// so the page and the headless tools make the same samples. The Python sketch it came from is in the project files.
var DCMUSIC = (function () {
  var SR = 48000, BEAT = 60 / 132, BAR = 3 * BEAT;
  var midi = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  var TAU = 2 * Math.PI;

  function lay(L, R, at, gain, pan, n, fn) {
    var i0 = Math.round(at * SR);
    for (var i = 0; i < n; i++) {
      var k = i0 + i; if (k < 0 || k >= L.length) continue;
      var v = fn(i / SR) * gain;
      L[k] += v * (1 - pan) * 0.9; R[k] += v * (1 + pan) * 0.9;
    }
  }
  function harp(L, R, at, f, dur, gain, pan) {
    lay(L, R, at, gain, pan, Math.round(dur * SR), function (t) {
      var s = 0, b = 1;
      for (var k = 1; k <= 7; k++) { s += (1 / Math.pow(k, 1.3)) * b * Math.sin(TAU * f * k * (1 + 0.0002 * k * k) * t) * Math.exp(-t * (1.6 + 1.6 * k)); b *= 0.78; }
      return s * Math.min(1, t / 0.004);
    });
  }
  function bell(L, R, at, f, dur, gain, pan) {
    lay(L, R, at, gain, pan, Math.round(dur * SR), function (t) {
      return (Math.sin(TAU * f * t) * Math.exp(-t * 3.5) + 0.3 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 9)
        + 0.12 * Math.sin(TAU * f * 5.4 * t) * Math.exp(-t * 20)) * Math.min(1, t / 0.002);
    });
  }
  function celesta(L, R, at, f, dur, gain, pan) {
    lay(L, R, at, gain, pan, Math.round(dur * SR), function (t) {
      return (Math.sin(TAU * f * t) * Math.exp(-t * 4.5) + 0.22 * Math.sin(TAU * f * 4 * t) * Math.exp(-t * 14)
        + 0.08 * Math.sin(TAU * f * 6.8 * t) * Math.exp(-t * 30)) * Math.min(1, t / 0.0015);
    });
  }
  function bass(L, R, at, f, dur, gain) {
    lay(L, R, at, gain, 0, Math.round(dur * SR), function (t) {
      return (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 6) + 0.1 * Math.sin(TAU * 3 * f * t) * Math.exp(-t * 10))
        * Math.min(1, t / 0.006) * Math.exp(-t * 2.2);
    });
  }
  function tri(root, kind) { return [root, root + (kind === 'M' ? 4 : 3), root + 7]; }

  // one phrase: harp-waltz bars for each chord, then the home chord (D) rolled and left to ring
  function phrase(chords, tune) {
    var len = chords.length * BAR + 5, n = Math.ceil(len * SR), L = new Float32Array(n), R = new Float32Array(n);
    chords.forEach(function (c, b) {
      var ct = tri(c[0], c[1]), t0 = b * BAR;
      bass(L, R, t0, midi(c[0] - 12), BAR * 0.95, 0.28);
      [ct[0], ct[2], ct[0] + 12, ct[1] + 12, ct[0] + 12, ct[2]].forEach(function (nt, k) {
        harp(L, R, t0 + k * BEAT / 2, midi(nt + 12), 1.6, k === 0 ? 0.16 : 0.11, -0.3 + 0.12 * k);
      });
      tune[b].forEach(function (st, k) { if (st !== null) bell(L, R, t0 + k * BEAT, midi(74 + st), 1.6, 0.075, 0.35); });
    });
    var land = chords.length * BAR, h = tri(50, 'M');
    [h[0], h[2], h[0] + 12, h[1] + 12, h[2] + 12, h[0] + 24].forEach(function (nt, k) {
      harp(L, R, land + k * 0.045, midi(nt + 12), 4.5, 0.13, -0.35 + 0.14 * k);
    });
    bell(L, R, land + 0.3, midi(h[0] + 36), 4.0, 0.08, 0.35);
    celesta(L, R, land + 0.32, midi(h[2] + 36), 2.5, 0.025, 0.45);
    bass(L, R, land, midi(50 - 12), 3.5, 0.26);
    var p = 0; for (var i = 0; i < n; i++) p = Math.max(p, Math.abs(L[i]), Math.abs(R[i]));
    if (p > 0) for (var j = 0; j < n; j++) { L[j] *= 0.5 / p; R[j] *= 0.5 / p; }
    return { L: L, R: R, land: land };
  }
  var cache = {};
  function opening() { return cache.o || (cache.o = phrase([[50, 'M'], [45, 'M']], [[4, null, 7], [11, 9, 7]])); }
  function ending() { return cache.e || (cache.e = phrase([[55, 'M'], [52, 'm'], [45, 'M']], [[7, null, 9], [5, 4, 2], [1, null, null]])); }

  function render(o) {
    var n = Math.ceil(o.dur * SR), L = new Float32Array(n), R = new Float32Array(n);
    var op = opening(), en = ending(), first = Math.max(0.5, isFinite(o.first) ? o.first : 1), fadeEnd = first + 4;
    var last = isFinite(o.last) ? o.last : o.dur - 3;   // a missing end still gets its closing phrase
    for (var i = 0; i < op.L.length && i < n; i++) {
      var t = i / SR, e = t < first ? 1 : Math.max(0, 1 - (t - first) / 4);
      if (t > fadeEnd) break;
      L[i] += op.L[i] * e; R[i] += op.R[i] * e;
    }
    var s0 = Math.round(Math.max(fadeEnd, last - 0.3) * SR);
    for (var k = 0; k < en.L.length && s0 + k < n; k++) {
      var tt = (s0 + k) / SR, g = Math.min(1, k / SR / 0.3), r = o.dur - tt;
      if (r < 1) g *= Math.max(0, r);
      L[s0 + k] += en.L[k] * g; R[s0 + k] += en.R[k] * g;
    }
    return { L: L, R: R };
  }

  // the level for DCAUDIO.master: the opening phrase sits 8 LU under the voice (or at -28 LUFS with no voice)
  function gainFor(voiceLufs, lufs) {
    var op = opening(), ml = lufs(op.L, op.R), vl = isFinite(voiceLufs) ? voiceLufs : -20;
    return Math.pow(10, (vl - 8 - ml) / 20);
  }

  return { SR: SR, render: render, gainFor: gainFor, opening: opening, ending: ending };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCMUSIC;
