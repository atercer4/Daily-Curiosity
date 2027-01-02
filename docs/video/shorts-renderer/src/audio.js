// Daily Curiosity Shorts renderer: sound.
// ambient(): a quiet generated pad (soft chords that change at each page turn, a light chime, a small room),
// made offline with Web Audio so it is the same every time for the same Short.
// mix(): lays a voiceover and a music bed (a file, or the generated pad) under the video, trimmed to its
// length with the music faded in and out. Both take the OfflineAudioContext constructor so they can be tested.
var DCAUDIO = (function () {
  var SR = 48000;
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  // a calm root per category; chord shapes I maj7, vi7, IV maj7, V sus, as semitones from the root
  var ROOT = { 'Science & Nature': 50, 'Engineering & Technology': 48, 'History & Society': 45, 'Arts & Culture': 53 };
  var SHAPES = [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, 0, 2, 7]];

  function peak(buf) { var p = 0; for (var c = 0; c < buf.numberOfChannels; c++) { var d = buf.getChannelData(c); for (var i = 0; i < d.length; i++) { var v = Math.abs(d[i]); if (v > p) p = v; } } return p; }
  function scale(buf, k) { for (var c = 0; c < buf.numberOfChannels; c++) { var d = buf.getChannelData(c); for (var i = 0; i < d.length; i++) d[i] *= k; } }

  function ambient(OAC, o) {
    var dur = o.dur, len = Math.ceil(dur * SR), ctx = new OAC({ numberOfChannels: 2, length: len, sampleRate: SR });
    var R = rng(hash(o.seed || 'dc')), root = ROOT[o.category] || 50;
    var master = ctx.createGain(); master.gain.value = 1;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.4;
    var dry = ctx.createGain(); dry.gain.value = 0.75;
    var wet = ctx.createGain(); wet.gain.value = 0.5;
    var verb = ctx.createConvolver();
    var ir = ctx.createBuffer(2, Math.floor(SR * 3.2), SR);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < d.length; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    verb.buffer = ir;
    var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 70; hp.Q.value = 0.5;
    master.connect(lp); lp.connect(hp); hp.connect(dry); hp.connect(verb); verb.connect(wet); dry.connect(ctx.destination); wet.connect(ctx.destination);

    // chord segments: a change at each page turn
    var marks = [0].concat((o.changes || []).filter(function (x) { return x > 1 && x < dur - 1; }), [dur]);
    var start = Math.floor(R() * SHAPES.length);
    for (var k = 0; k < marks.length - 1; k++) {
      var s = marks[k], e = marks[k + 1], shape = SHAPES[(start + k) % SHAPES.length];
      var notes = shape.map(function (x) { return root + 12 + x; }).concat([root + shape[0] - (shape[0] > 0 ? 12 : 0)]);
      notes.forEach(function (m, n) {
        var g = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        var lvl = n === notes.length - 1 ? 0.07 : 0.045;
        var a0 = Math.max(0, s - 0.8), a1 = s + 2.2, r0 = Math.max(a1 + 0.1, e - 0.4), r1 = Math.min(dur, e + 2.4);
        g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(lvl, a1); g.gain.setValueAtTime(lvl, r0); g.gain.linearRampToValueAtTime(0, r1);
        if (pan) { pan.pan.value = (n % 2 ? 1 : -1) * (0.15 + 0.1 * n); g.connect(pan); pan.connect(master); } else g.connect(master);
        ['sine', 'triangle'].forEach(function (type, q) {
          var os = ctx.createOscillator(); os.type = type; os.frequency.value = hz(m); os.detune.value = (q ? 4 : -4) + (R() - 0.5) * 3;
          var og = ctx.createGain(); og.gain.value = q ? 0.35 : 1;
          os.connect(og); og.connect(g); os.start(a0); os.stop(r1 + 0.05);
        });
      });
      // a soft chime as the page turns
      if (k > 0 || o.chimeAtStart) {
        var cm = ctx.createOscillator(), cg = ctx.createGain(); cm.type = 'sine'; cm.frequency.value = hz(root + 24 + shape[3 % shape.length]);
        cg.gain.setValueAtTime(0, s); cg.gain.linearRampToValueAtTime(0.03, s + 0.02); cg.gain.exponentialRampToValueAtTime(0.0005, s + 3.0);
        cm.connect(cg); cg.connect(master); cm.start(s); cm.stop(s + 3.1);
      }
    }
    return ctx.startRendering().then(function (buf) {
      var p = peak(buf); if (p > 0) scale(buf, 0.5 / p);   // the pad itself peaks at -6 dBFS; the volume slider sets it from there
      return buf;
    });
  }

  // voice: {buffer, gain, start}; music: {buffer, gain, file:boolean}
  function mix(OAC, o) {
    var dur = o.dur, len = Math.ceil(dur * SR), ctx = new OAC({ numberOfChannels: 2, length: len, sampleRate: SR });
    var used = false;
    if (o.music && o.music.buffer && o.music.gain > 0) {
      var ms = ctx.createBufferSource(); ms.buffer = o.music.buffer;
      var mg = ctx.createGain(), G = o.music.gain, fin = o.music.file ? 0.4 : 0.05, fo = Math.min(3, dur / 4);
      var mEnd = Math.min(dur, o.music.buffer.duration);
      mg.gain.setValueAtTime(0, 0); mg.gain.linearRampToValueAtTime(G, fin);
      if (mEnd >= dur - 0.05) { mg.gain.setValueAtTime(G, Math.max(fin, dur - fo)); mg.gain.linearRampToValueAtTime(0, dur); }
      ms.connect(mg); mg.connect(ctx.destination); ms.start(0); ms.stop(dur); used = true;
    }
    if (o.voice && o.voice.buffer && o.voice.gain > 0) {
      var vs = ctx.createBufferSource(); vs.buffer = o.voice.buffer;
      var vg = ctx.createGain(); vg.gain.value = o.voice.gain;
      vs.connect(vg); vg.connect(ctx.destination);
      var st = Math.max(0, o.voice.start || 0);
      if (st < dur) { vs.start(st); vs.stop(dur); used = true; }
    }
    if (!used) return Promise.resolve(null);
    return ctx.startRendering().then(function (buf) {
      var p = peak(buf); if (p > 0.98) scale(buf, 0.98 / p);   // keep the loudest moment just under clipping
      return buf;
    });
  }

  // ---- master: voice, music and paper sounds into the final track (plain JavaScript, used by the page and
  // the headless tools alike). Every input is sample arrays at 48 kHz: voice { L, R (optional), start, gain },
  // music { L, R, gain }, sfx { L, R, gain, duck (dB, default -3) } or a list of them (DCSFX.forMaster). The music dips under the voice (duck, default
  // -8 dB) and the paper sounds dip by their own duck. The whole track is then set to about -14 LUFS (YouTube's playback level) with
  // its peaks held under -1 dBFS by a gentle limiter (target: null keeps the level as mixed). Returns { L, R, lufs, peakDb }.
  function lufs(L, R) {
    // ITU-R BS.1770 at 48 kHz: K-weighting, 400 ms blocks with 75% overlap, -70 LUFS and relative -10 LU gates
    function kw(x) {
      var y = new Float64Array(x.length), a1 = -1.69065929318241, a2 = 0.73248077421585, b0 = 1.53512485958697, b1 = -2.69169618940638, b2 = 1.19839281085285;
      var c1 = -1.99004745483398, c2 = 0.99007225036621, x1 = 0, x2 = 0, y1 = 0, y2 = 0, u1 = 0, u2 = 0, z1 = 0, z2 = 0;
      for (var i = 0; i < x.length; i++) {
        var v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v;
        var w = v - 2 * u1 + u2 - c1 * z1 - c2 * z2; u2 = u1; u1 = v; z2 = z1; z1 = w; y[i] = w;
      }
      return y;
    }
    var kl = kw(L), kr = kw(R || L), blk = Math.floor(0.4 * SR), hop = Math.floor(0.1 * SR), ms = [];
    for (var s = 0; s + blk <= kl.length; s += hop) {
      var sum = 0; for (var i = s; i < s + blk; i++) sum += kl[i] * kl[i] + kr[i] * kr[i];
      ms.push(sum / blk);
    }
    var ld = function (m) { return -0.691 + 10 * Math.log10(m); };
    var g1 = ms.filter(function (m) { return m > 0 && ld(m) > -70; });
    if (!g1.length) return -Infinity;
    var avg = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; };
    var rel = ld(avg(g1)) - 10, g2 = g1.filter(function (m) { return ld(m) > rel; });
    return ld(avg(g2.length ? g2 : g1));
  }

  function master(o) {
    var n = Math.ceil(o.dur * SR), L = new Float32Array(n), R = new Float32Array(n), i;
    // where the voice is speaking: a smoothed level, fast to rise and slow to fall
    var vL = new Float32Array(n), vR = new Float32Array(n), talk = new Float32Array(n), hasV = false;
    if (o.voice && o.voice.L && o.voice.gain > 0) {
      hasV = true;
      var v0 = Math.round((o.voice.start || 0) * SR), g = o.voice.gain, VL = o.voice.L, VR = o.voice.R || VL;
      for (i = 0; i < VL.length && v0 + i < n; i++) if (v0 + i >= 0) { vL[v0 + i] = VL[i] * g; vR[v0 + i] = VR[i] * g; }
      var e = 0, up = 1 - Math.exp(-1 / (0.03 * SR)), dn = 1 - Math.exp(-1 / (0.45 * SR)), hold = 0;
      for (i = 0; i < n; i++) {
        var lv = Math.abs(vL[i]) + Math.abs(vR[i]) > 0.02 ? 1 : 0;
        if (lv) hold = Math.floor(0.25 * SR); else if (hold > 0) { hold--; lv = 1; }
        e += (lv - e) * (lv > e ? up : dn); talk[i] = e;
      }
    }
    var duck = typeof o.duck === 'number' ? o.duck : Math.pow(10, -8 / 20);
    var layers = [[o.music, duck]];
    [].concat(o.sfx || []).forEach(function (l) { layers.push([l, Math.pow(10, (typeof l.duck === 'number' ? l.duck : -3) / 20)]); });
    layers.forEach(function (pair) {
      var m = pair[0], d = pair[1];
      if (!m || !m.L || !(m.gain > 0)) return;
      var ML = m.L, MR = m.R || m.L, N = Math.min(n, ML.length);
      for (var k = 0; k < N; k++) { var gg = m.gain * (1 - (1 - d) * talk[k]); L[k] += ML[k] * gg; R[k] += MR[k] * gg; }
    });
    if (hasV) for (i = 0; i < n; i++) { L[i] += vL[i]; R[i] += vR[i]; }
    var before = lufs(L, R), target = typeof o.target === 'number' ? o.target : -14;
    if (isFinite(before) && o.target !== null) { var gain = Math.pow(10, (target - before) / 20); for (i = 0; i < n; i++) { L[i] *= gain; R[i] *= gain; } }
    // limiter: 5 ms look-ahead, 120 ms release, ceiling -1 dBFS
    var ceil = Math.pow(10, -1 / 20), la = Math.floor(0.005 * SR), rel = 1 - Math.exp(-1 / (0.12 * SR));
    var need = new Float32Array(n); for (i = 0; i < n; i++) { var pk = Math.max(Math.abs(L[i]), Math.abs(R[i])); need[i] = pk > ceil ? ceil / pk : 1; }
    var gr = 1, q = [], out = new Float32Array(n);
    // running minimum of the needed gain over the look-ahead window (a monotonic queue)
    for (i = 0; i < n + la; i++) {
      if (i < n) { while (q.length && need[q[q.length - 1]] >= need[i]) q.pop(); q.push(i); }
      var j = i - la; if (j < 0) continue;
      while (q.length && q[0] < j) q.shift();
      var want = q.length ? need[q[0]] : 1;
      gr = want < gr ? want : gr + (want - gr) * rel;
      out[j] = gr;
    }
    var p = 0; for (i = 0; i < n; i++) { L[i] *= out[i]; R[i] *= out[i]; p = Math.max(p, Math.abs(L[i]), Math.abs(R[i])); }
    if (p > ceil) { var k2 = ceil / p; for (i = 0; i < n; i++) { L[i] *= k2; R[i] *= k2; } p = ceil; }
    return { L: L, R: R, lufs: lufs(L, R), peakDb: p > 0 ? 20 * Math.log10(p) : -Infinity };
  }

  return { SR: SR, ambient: ambient, mix: mix, master: master, lufs: lufs, peak: peak };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCAUDIO;
