// Daily Curiosity Shorts renderer: paper and pencil sounds, made here in code (no recordings, so there is
// nothing to license). A soft pencil scratch while a figure's strokes draw on, a short tick as a label writes in,
// and a paper rustle at each page turn. The cues come from the Short's own timeline (engine.js sounds()), and the
// same Short always gets the same sound (seeded by the card id).
// render(cues, dur, seed) returns { L, R } Float32Arrays at 48 kHz, peaking near -12 dBFS, for DCAUDIO.master.
// Plain JavaScript with no Web Audio, so the page and the headless tools make exactly the same samples.
var DCSFX = (function () {
  var SR = 48000;
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // RBJ biquad, direct form I; returns a function x -> y
  function biquad(type, f, q) {
    var w = 2 * Math.PI * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), b0, b1, b2, a0, a1, a2;
    if (type === 'bp') { b0 = al; b1 = 0; b2 = -al; }
    else if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }   // hp
    a0 = 1 + al; a1 = -2 * c; a2 = 1 - al;
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    var fn = function (x) { var y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
    fn.set = function (nf) { w = 2 * Math.PI * nf / SR; c = Math.cos(w); al = Math.sin(w) / (2 * q); var A0 = 1 + al; b0 = (1 - c) / 2 / A0; b1 = (1 - c) / A0; b2 = b0; a1 = -2 * c / A0; a2 = (1 - al) / A0; };
    return fn;
  }

  // join overlapping stroke windows into continuous drawing spans
  function spans(strokes) {
    var s = strokes.slice().sort(function (x, y) { return x.st - y.st; }), out = [];
    s.forEach(function (x) { var l = out[out.length - 1]; if (l && x.st <= l.en + 0.12) l.en = Math.max(l.en, x.en); else out.push({ st: x.st, en: x.en }); });
    return out;
  }

  // a pencil on paper: high, grainy noise in quick back-and-forth strokes
  function pencil(L, R, a, b, R1, lvl) {
    var i0 = Math.floor(a * SR), i1 = Math.min(L.length, Math.floor(b * SR) + Math.floor(0.08 * SR));
    var bp = biquad('bp', 3200 + R1() * 900, 0.9), bp2 = biquad('bp', 1300, 1.2), lpm = biquad('lp', 30, 0.7);
    var rate = 3.2 + R1() * 1.6, ph = R1() * 6.28, pan = (R1() - 0.5) * 0.5, n = i1 - i0;
    for (var i = 0; i < n; i++) {
      var t = i / SR, rem = (b - a) - t;
      var env = Math.min(1, t / 0.04) * (rem > 0 ? 1 : Math.max(0, 1 + rem / 0.08));
      ph += 2 * Math.PI * rate * (0.85 + 0.3 * Math.sin(t * 1.7)) / SR;
      var stroke = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(ph)), 0.6);          // pressure rises and falls with each stroke
      var grain = 0.6 + 2.2 * Math.abs(lpm(R1() * 2 - 1));                      // paper tooth
      var w = R1() * 2 - 1, v = (bp(w) * 0.85 + bp2(w) * 0.25) * env * stroke * grain * lvl;
      var k = i0 + i; L[k] += v * (1 - pan); R[k] += v * (1 + pan);
    }
  }

  // a label writing in: a short, lighter scratch
  function tick(L, R, t0, R1, lvl) { pencil(L, R, t0, t0 + 0.28 + R1() * 0.12, R1, lvl * 0.6); }

  // a page turning: a swell of soft paper noise that sweeps across, with a few crinkles
  function turn(L, R, t0, R1, lvl) {
    var len = 0.75, i0 = Math.floor(t0 * SR), n = Math.min(L.length - i0, Math.floor(len * SR));
    var lp = biquad('lp', 5000, 0.6), hp = biquad('hp', 250, 0.6), cr = biquad('bp', 5200, 2.5), crk = 0;
    for (var i = 0; i < n; i++) {
      var t = i / SR, x = t / len;
      var env = x < 0.22 ? Math.pow(x / 0.22, 1.6) : Math.pow(1 - (x - 0.22) / 0.78, 2.2);
      lp.set(5500 - 4200 * x);
      if (R1() < 0.0016 * (1 - x)) crk = 0.9 + R1();
      crk *= 0.993;
      var body = hp(lp(R1() * 2 - 1)) * env;
      var crack = cr((R1() * 2 - 1) * crk) * 0.7;
      var v = (body + crack) * lvl, pan = -0.6 + 1.2 * x, k = i0 + i;
      if (k >= 0) { L[k] += v * (1 - pan * 0.5); R[k] += v * (1 + pan * 0.5); }
    }
  }

  function render(cues, dur, seed) {
    var n = Math.ceil(dur * SR), L = new Float32Array(n), R = new Float32Array(n), R1 = rng(hash(seed || 'dc') ^ 0x5f3759df);
    if (!cues) return { L: L, R: R };
    spans(cues.strokes || []).forEach(function (s) { if (s.st < dur) pencil(L, R, s.st, Math.min(s.en, dur - 0.1), R1, 0.45); });
    (cues.labels || []).forEach(function (x) { if (x.t < dur - 0.4) tick(L, R, x.t, R1, 0.4); });
    (cues.turns || []).forEach(function (t) { if (t < dur - 0.2) turn(L, R, t, R1, 0.5); });
    var p = 0; for (var i = 0; i < n; i++) { var v = Math.max(Math.abs(L[i]), Math.abs(R[i])); if (v > p) p = v; }
    if (p > 0) { var k = 0.25 / p; for (var j = 0; j < n; j++) { L[j] *= k; R[j] *= k; } }   // peak -12 dBFS; the sound slider sets it from there
    return { L: L, R: R };
  }

  return { SR: SR, render: render, spans: spans };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCSFX;
