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

  return { SR: SR, ambient: ambient, mix: mix, peak: peak };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCAUDIO;
