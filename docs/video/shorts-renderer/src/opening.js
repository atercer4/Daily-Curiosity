// Daily Curiosity Shorts: the richer look. Two parts, both optional and switched on together:
//  1. Texture for every card: soft paper mottle and fibres, a slow drifting warm light and a faint vignette,
//     drawn over the page and under the captions. Plus drawing helpers (ink-wash bloom, hand-inked line).
//  2. A detailed opening for cards that have one (HEROES below): for the first ~3 s of the hot open, a richer
//     version of the card's first figure draws itself in from frame one, then shrinks into the plain figure
//     the engine draws. Cards without one keep today's opening. The cover opening never uses it.
// No new words appear on screen. Use: Object.assign(buildOpts, DCRICH.options(card.id, createCanvas, open)).
var DCRICH = (function () {
  var FS = 0.86;
  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var P = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var EP = function (t, a, b) { return ease(P(t, a, b)); };
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  function seq(seed, n, lo, hi) { var s = seed, o = []; for (var i = 0; i < n; i++) { s = (s * 1103515245 + 12345) % 2147483648; o.push(lo + (s / 2147483648) * (hi - lo)); } return o; }

  // ---- reusable texture ------------------------------------------------------------------
  // value noise, deterministic
  function hash(x, y, s) { var h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function vnoise(x, y, s) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return lerp(lerp(a, b, u), lerp(c, d, u), v);
  }
  function fbm(x, y, s) { return 0.55 * vnoise(x, y, s) + 0.3 * vnoise(x * 2.1, y * 2.1, s + 1) + 0.15 * vnoise(x * 4.3, y * 4.3, s + 2); }
  // paper: soft warm blotches plus faint fibres, made once at 540x960 and drawn at full size
  function makePaper(createCanvas) {
    var W = 540, H = 960, cv = createCanvas(W, H), cx = cv.getContext('2d');
    var img = cx.createImageData(W, H), d = img.data;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var n = fbm(x / 90, y / 90, 11), m = vnoise(x / 14, y / 14, 5), i = (y * W + x) * 4;
      var k = clamp((n - 0.35) * 1.6, 0, 1) * 0.75 + m * 0.25; // 0 light .. 1 darker
      d[i] = 255 - 26 * k; d[i + 1] = 255 - 34 * k; d[i + 2] = 255 - 52 * k; d[i + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
    // fibres
    var r = seq(23, 1400, 0, 1);
    cx.lineCap = 'round';
    for (var f = 0; f < 350; f++) {
      var fx = r[f * 4] * W, fy = r[f * 4 + 1] * H, a = r[f * 4 + 2] * Math.PI, l = 4 + r[f * 4 + 3] * 14;
      cx.strokeStyle = 'rgba(120,95,60,' + (0.10 + 0.12 * r[(f * 4 + 7) % 1400]) + ')'; cx.lineWidth = 0.6;
      cx.beginPath(); cx.moveTo(fx, fy); cx.quadraticCurveTo(fx + Math.cos(a) * l * 0.5 + 2, fy + Math.sin(a) * l * 0.5 - 2, fx + Math.cos(a) * l, fy + Math.sin(a) * l); cx.stroke();
    }
    return cv;
  }
  // texture over the whole frame: paper (multiply), a slow drifting light (screen), a faint vignette
  function texture(ctx, t, S, paper, dark) {
    ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0);
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = dark ? 0.3 : 0.5;
    ctx.drawImage(paper, 0, 0, 540, 960);
    // light: a large warm glow that drifts slowly across the upper half
    var lx = 270 + 170 * Math.sin(t * 0.21 + 0.6), ly = 330 + 60 * Math.sin(t * 0.13);
    var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 420);
    g.addColorStop(0, dark ? 'rgba(226,184,103,0.14)' : 'rgba(255,246,222,0.40)'); g.addColorStop(1, 'rgba(255,246,222,0)');
    ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 960);
    // vignette
    var v = ctx.createRadialGradient(270, 420, 260, 270, 420, 640);
    v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(226,212,186,1)');
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = dark ? 0.35 : 0.45; ctx.fillStyle = v; ctx.fillRect(0, 0, 540, 960);
    ctx.restore();
  }
  // a closed hand-inked curve: radius wobbles by w (fraction), y squashed by sq
  function wobbly(r, sq, w, seed, n, seed2, w2) {
    n = n || 140; var ph = seq(seed, 6, 0, Math.PI * 2), ph2 = seq(seed2 || 1, 6, 0, Math.PI * 2), pts = [];
    for (var i = 0; i <= n; i++) {
      var a = (i / n) * Math.PI * 2;
      var k = 1 + w * (0.55 * Math.sin(3 * a + ph[0]) + 0.3 * Math.sin(5 * a + ph[1]) + 0.15 * Math.sin(9 * a + ph[2]))
        + (w2 || 0) * (0.6 * Math.sin(7 * a + ph2[0]) + 0.4 * Math.sin(13 * a + ph2[1]));
      pts.push([Math.cos(a) * r * k, Math.sin(a) * r * k * sq]);
    }
    return pts;
  }
  function pathPts(ctx, pts, from, p) {
    // part of a closed polyline, starting at fraction `from`, covering fraction p
    var n = pts.length - 1, m = Math.max(1, Math.round(n * p)), s = Math.round(n * from);
    ctx.beginPath();
    for (var i = 0; i <= m; i++) { var q = pts[(s + i) % n]; if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
  }
  // ink line that draws on, with a lighter second pass for a hand-inked edge
  function inkOn(ctx, pts, from, p, lw, col, alpha) {
    if (p <= 0) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; pathPts(ctx, pts, from, p); ctx.stroke();
    ctx.globalAlpha = alpha * 0.35; ctx.lineWidth = lw * 0.45; ctx.translate(lw * 0.35, -lw * 0.25); pathPts(ctx, pts, from + 0.004, p); ctx.stroke();
    ctx.restore();
  }
  // ink-wash bloom: layered translucent fills with a darker drying edge, revealed from the centre outward
  function washBloom(ctx, r, sq, p, col, edge, seed, w, sh) {
    if (p <= 0) return;
    ctx.save();
    var mask = wobbly(r * 1.18 * p, sq, 0.08, seed + 9, 90);
    pathPts(ctx, mask, 0, 1); ctx.closePath(); ctx.clip();
    for (var k = 0; k < 4; k++) {
      var shp = wobbly(r * (0.97 + 0.03 * k), sq, w || 0, sh || 1, 120, seed + k, 0.012);
      ctx.globalAlpha = 0.28; ctx.fillStyle = col; pathPts(ctx, shp, 0, 1); ctx.closePath(); ctx.fill();
    }
    var e = wobbly(r * 0.995, sq, w || 0, sh || 1, 120, seed + 2, 0.01);
    ctx.globalAlpha = 0.35; ctx.strokeStyle = edge; ctx.lineWidth = r * 0.03; pathPts(ctx, e, 0, 1); ctx.closePath(); ctx.stroke();
    ctx.restore();
  }

  // ---- per-card heroes ----------------------------------------------------------------------
  // Each hero: { page: the drawn page it hands over to (its first figure), end: s, lastStep: the last step of that
  // figure it stands in for (it stays until that step is drawn), figStart: s, flag: text for the review check list,
  // draw(ctx, t, C, FS, stepEnds) } in the figure's design space
  // (the renderer's 540x960 drawing coordinates, before its 0.86 figure scale).
  var HEROES = {};

  // tree-ring-calendar: a log slice whose rings ink themselves in from the pith, with a wood wash,
  // darker latewood bands, rays, bark and two drying cracks; then it shrinks into Fig. 1's first slice
  // (same ring widths: RW is the same sequence drawings.js uses for this card, seq(7, 60, 4, 15)).
  HEROES['tree-ring-calendar'] = (function () {
    var RW = seq(7, 60, 4, 15), K = 1.1, SQ = 0.94;
    var radii = [], r = 6; for (var i = 0; i < 9; i++) { r += RW[i] * K; radii.push(r); }
    var RO = 12 + (r - 6); // outer line of Fig. 1's first slice
    var W1 = 0.045, SH = 40; // all rings share one gentle shape, as real rings echo each other
    var ringPts = radii.map(function (rr, i) { return wobbly(rr, SQ, W1, SH, 140, 60 + i, Math.min(0.01, 0.6 / rr)); });
    var ringPlain = radii.map(function (rr) { return wobbly(rr, SQ, 0, 1); });
    var fine = []; radii.forEach(function (rr, i) { var prev = i ? radii[i - 1] : 3; fine.push(wobbly(prev + (rr - prev) * 0.5, SQ, W1, SH, 140, 70 + i, 0.006)); });
    var outerPts = wobbly(RO, SQ, W1, SH, 140, 90, 0.004), outerPlain = wobbly(RO, SQ, 0, 1);
    var barkPts = wobbly(RO + 9, SQ, W1, SH, 140, 91, 0.02);
    var rays = seq(5, 36, 0, 1);
    var furrow = seq(13, 240, 0, 1);
    var crackA = [], crackB = [], cj = seq(17, 40, -1, 1);
    for (var c = 0; c <= 8; c++) { var u = c / 8; crackA.push([-0.62 + cj[c] * 0.05, RO + 3 - u * RO * 0.6]); crackB.push([2.35 + cj[c + 10] * 0.05, RO + 3 - u * RO * 0.36]); }
    var polar = function (pp) { return pp.map(function (q) { return [Math.cos(q[0]) * q[1], Math.sin(q[0]) * q[1] * SQ]; }); };
    crackA = polar(crackA); crackB = polar(crackB);
    var S0 = { x: 270, y: 432, s: 186 / (RO + 9) }, S1 = { x: 150, y: 280, s: 1 };
    var H0 = 2.35, H1 = 3.25; // shrink into place
    // ends: when each step of Figure 1 finishes drawing (from the engine); the hero's rings stay until Figure 1's
    // nine rings (steps 0-8) are drawn, and its outer line until Figure 1's outer line (step 9) is drawn.
    function draw(ctx, t, C, FSc, ends) {
      var ringsDone = ends && ends.length > 9 ? Math.max.apply(null, ends.slice(0, 9)) : 3.9;
      var outerDone = ends && ends.length > 9 ? ends[9] : 3.9;
      var m = EP(t, H0, H1), push = 1 + 0.035 * EP(t, 0, H0);
      var cx = lerp(S0.x, S1.x, m), cy = lerp(S0.y, S1.y, m), sc = lerp(S0.s * push, S1.s, m);
      var px = 1 / (FSc * sc);                               // one screen design pixel in local units
      var rich = 1 - EP(t, 3.0, 3.8);                       // wash, bark, cracks, shadow, light fade out
      var inkA = 1 - P(t, ringsDone, ringsDone + 0.5);      // hero rings hand over to the plain rings
      var outerA = 1 - P(t, outerDone, outerDone + 0.5);    // and the outer line to the plain outer line
      var wob = 1 - m;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
      if (rich > 0) {
        // soft shadow under the slice
        ctx.save(); ctx.globalAlpha = 0.14 * rich * EP(t, 1.0, 1.8); ctx.fillStyle = 'rgba(70,50,25,1)';
        ctx.shadowColor = 'rgba(70,50,25,0.9)'; ctx.shadowBlur = 26 * sc * FSc; ctx.shadowOffsetY = 4;
        ctx.translate(4, 8); pathPts(ctx, barkPts, 0, 1); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = rich;
        // wood wash, centre outward
        washBloom(ctx, RO + 9, SQ, Math.sqrt(P(t, -0.3, 1.4)), '#E1C58F', '#A87F45', 3, W1, SH);
        // heartwood: a slightly deeper wash in the middle
        var hp = EP(t, 0.2, 1.4);
        if (hp > 0) { var g = ctx.createRadialGradient(0, 0, 0, 0, 0, RO * 0.6 * hp + 1); g.addColorStop(0, 'rgba(168,118,60,0.30)'); g.addColorStop(1, 'rgba(168,118,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, RO * 0.6, RO * 0.6 * SQ, 0, 0, Math.PI * 2); ctx.fill(); }
        // latewood bands: a darker wash just inside each ring, appearing as the ring is drawn
        radii.forEach(function (rr, i) {
          var gap = rr - (i ? radii[i - 1] : 3), p = EP(t, 0.2 + i * 0.12, 0.6 + i * 0.12);
          if (p <= 0) return;
          ctx.save(); ctx.globalAlpha = 0.26 * p; ctx.strokeStyle = '#9C6E34'; ctx.lineWidth = gap * 0.42;
          pathPts(ctx, wobbly(rr - gap * 0.24, SQ, W1, SH, 140, 60 + i, 0.008), 0, 1); ctx.stroke(); ctx.restore();
        });
        // rays: fine hairlines from the pith outward
        for (var k = 0; k < 18; k++) {
          var a = (k / 18) * Math.PI * 2 + rays[k] * 0.3, p2 = EP(t, 0.9 + rays[k + 18] * 0.3, 1.6 + rays[k + 18] * 0.3);
          if (p2 <= 0) continue;
          var r0 = RO * (0.12 + rays[k] * 0.2), r1 = lerp(r0, RO * (0.75 + rays[(k + 5) % 36] * 0.22), p2);
          ctx.globalAlpha = rich * 0.22; ctx.strokeStyle = C.ink; ctx.lineWidth = 0.8 * px;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * SQ); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * SQ); ctx.stroke();
        }
        ctx.globalAlpha = rich;
        // bark: a darker band whose texture sweeps round the edge
        var bp = EP(t, 1.25, 2.05);
        if (bp > 0) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, RO + 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * bp); ctx.closePath(); ctx.clip();
          ctx.beginPath(); pathPts(ctx, barkPts, 0, 1); ctx.closePath();
          var inner = wobbly(RO + 1, SQ, W1, SH, 140, 90, 0.004); for (var q = inner.length - 1; q >= 0; q--) ctx.lineTo(inner[q][0], inner[q][1]);
          ctx.closePath(); ctx.fillStyle = 'rgba(140,104,60,0.55)'; ctx.fill('evenodd');
          ctx.strokeStyle = 'rgba(31,30,26,0.55)'; ctx.lineWidth = 1.1 * px;
          for (var f = 0; f < 60; f++) {
            var fa = (f / 60) * Math.PI * 2 + furrow[f] * 0.08, fr0 = RO + 2 + furrow[f + 60] * 3, fr1 = RO + 6 + furrow[f + 120] * 4;
            ctx.beginPath(); ctx.moveTo(Math.cos(fa) * fr0, Math.sin(fa) * fr0 * SQ); ctx.lineTo(Math.cos(fa + 0.02) * fr1, Math.sin(fa + 0.02) * fr1 * SQ); ctx.stroke();
          }
          ctx.restore();
          inkOn(ctx, barkPts, 0.75, bp, 3.2 * px, C.ink, 1);
        }
        // two drying cracks, from the bark inward
        inkOn(ctx, crackA.concat([crackA[crackA.length - 1]]), 0, EP(t, 1.7, 2.15), 1.8 * px, C.ink, 0.9);
        inkOn(ctx, crackB.concat([crackB[crackB.length - 1]]), 0, EP(t, 1.85, 2.25), 1.6 * px, C.ink, 0.9);
        // a warm highlight crossing the slice
        var hl = EP(t, 0.4, 2.6);
        if (hl > 0) {
          var hx = lerp(-RO * 0.9, RO * 0.35, hl), hy = lerp(-RO * 0.7, -RO * 0.2, hl);
          var gl = ctx.createRadialGradient(hx, hy, 0, hx, hy, RO * 0.9);
          gl.addColorStop(0, 'rgba(255,240,205,0.45)'); gl.addColorStop(1, 'rgba(255,240,205,0)');
          ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(0, 0, RO + 9, (RO + 9) * SQ, 0, 0, Math.PI * 2); ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.restore();
      }
      if (inkA > 0 || outerA > 0) {
        // pith: visible from frame one
        ctx.save(); ctx.globalAlpha = inkA; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, 0, 2.6 * px, 2.6 * px * SQ, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        // fine earlywood lines between the rings (fade with the rich layers)
        fine.forEach(function (pts, i) { inkOn(ctx, pts, (i * 0.37) % 1, EP(t, 0.15 + i * 0.12, 0.6 + i * 0.12), 0.8 * px, C.ink, 0.35 * rich * inkA); });
        // the rings ink themselves in, pith outward; their wobble straightens as the slice shrinks
        radii.forEach(function (rr, i) {
          var pts = ringPts[i].map(function (q, j) { var pl = ringPlain[i][j]; return [lerp(pl[0], q[0], wob), lerp(pl[1], q[1], wob)]; });
          inkOn(ctx, pts, (i * 0.23 + 0.6) % 1, EP(t, 0.0 + i * 0.12, 0.45 + i * 0.12), 2 * px, C.ink, inkA);
        });
        var op = outerPts.map(function (q, j) { var pl = outerPlain[j]; return [lerp(pl[0], q[0], wob), lerp(pl[1], q[1], wob)]; });
        inkOn(ctx, op, 0.75, EP(t, 1.15, 1.75), 4 * px, C.ink, outerA);
      }
      ctx.restore();
    }
    return {
      page: 'core0', end: 4.4, lastStep: 9, figStart: 3.0, draw: draw,
      flag: 'Opening (0–4 s): a detailed drawing of a log slice (original line art: the same nine rings as Figure 1, a wood-coloured wash, darker bands, faint rays, bark and two drying cracks) draws in and then shrinks into Figure 1’s first slice. No words.'
    };
  })();

  // A richer Short: the renderer's frame, then the hero (in the figure layer) and the texture on top.
  // Build options for DCENGINE.build: the texture layer, and for a card with a detailed opening (hot open
  // only) the later start of the first figure. createCanvas(w, h) makes a canvas (document or node canvas).
  var PAPER = null;
  function options(cardId, createCanvas, open) {
    var hero = open !== 'cover' && Object.prototype.hasOwnProperty.call(HEROES, cardId) ? HEROES[cardId] : null;
    var o = {
      beforeCaptions: function (ctx, t, S, info) {
        if (!PAPER) PAPER = makePaper(createCanvas);
        var ends = info.stepEnds || null, until = hero ? hero.end : 0;
        if (hero && ends && hero.lastStep !== undefined && ends[hero.lastStep] !== undefined) until = Math.max(until, ends[hero.lastStep] + 0.5);
        if (hero && info.opening && t <= until) {
          ctx.save(); ctx.setTransform(S * FS, 0, 0, S * FS, S * 270 * (1 - FS), S * (152 - 150 * FS));
          hero.draw(ctx, t, info.C, FS, ends); ctx.restore();
        }
        // the end card (and a cover line's opening cover) sits on the dark cover colour: the texture is lighter there
        texture(ctx, t, S, PAPER, info.dark !== undefined ? info.dark : t >= info.end + 0.35);
      }
    };
    // the engine uses the opening only if the Short's first page is still the figure it was drawn for
    if (hero) o.opening = { page: hero.page, tpl: 'drawn', figStart: hero.figStart, flag: hero.flag };
    return o;
  }
  function hasOpening(cardId) { return Object.prototype.hasOwnProperty.call(HEROES, cardId); }
  return { options: options, hasOpening: hasOpening, HEROES: HEROES, texture: texture, makePaper: makePaper, washBloom: washBloom, wobbly: wobbly, inkOn: inkOn };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCRICH;
