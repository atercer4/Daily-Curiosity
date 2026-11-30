// Daily Curiosity cover scene (Style C), t = 0..3 s, redrawn on a 2D canvas.
// Mirrors window.render(t) in render.html for the cover layer. All geometry is in
// CSS px of the 540x960 stage; the canvas is 1080x1920 (device scale 2).
var DC = (function () {
  var C = { ivory: '#F9F5E8', ink: '#1F1E1A', plum: '#2B1D2E', plum2: '#3A2840', cgold: '#E2B867', tagBg: '#C8362B' };
  var clamp = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, x)); };
  var P = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var WORDS = 'How did a pile of old wooden sticks burn down Parliament?'.split(' ');
  var KICKER = 'HISTORY & SOCIETY';
  var BRAND = 'Daily Curiosity';
  var TAG = 'STYLE TEST C · BOLD + INK DRAW-ON';
  var FOOT = 'STYLE TEST · captions are placeholder copy, not fact-checked';
  var F = {
    kicker: { font: '600 15px "Source Sans 3"', ls: 15 * 0.18 },
    q: { font: 'italic 400 44px "Playfair Display"', ls: 0 },
    brand: { font: '700 18px "Playfair Display"', ls: 18 * 0.04 },
    tag: { font: '600 12px "Source Sans 3"', ls: 12 * 0.08 },
    foot: { font: '400 11px "Source Sans 3"', ls: 11 * 0.08 }
  };
  function use(ctx, f) { ctx.font = f.font; ctx.letterSpacing = f.ls + 'px'; }
  function met(ctx, f) { use(ctx, f); var m = ctx.measureText('Hg'); return { asc: m.fontBoundingBoxAscent, desc: m.fontBoundingBoxDescent }; }
  function wid(ctx, f, s) { use(ctx, f); return ctx.measureText(s).width; }

  // Lay out the text once fonts are ready (same rules as the browser's CSS layout).
  function layout(ctx) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    var L = {};
    var m = met(ctx, F.kicker);
    L.kicker = { x: 48, y: 300 + m.asc };
    // .q: left 48, right 48, top 340, line-height 1.18, words as inline-blocks
    m = met(ctx, F.q);
    var lh = 44 * 1.18, base = 340 + (lh - (m.asc + m.desc)) / 2 + m.asc, maxW = 540 - 96;
    use(ctx, F.q);
    var sp = ctx.measureText(' ').width, x = 0, line = 0;
    L.words = WORDS.map(function (w) {
      var ww = ctx.measureText(w).width;
      if (x > 0 && x + ww > maxW) { line++; x = 0; }
      var o = { w: w, x: 48 + x, y: base + line * lh };
      x += ww + sp;
      return o;
    });
    L.lines = line + 1;
    // .brand: left 48, bottom 90 (box bottom at y = 870)
    m = met(ctx, F.brand);
    L.brand = { x: 48, y: 870 - m.desc };
    // #tag: right 14, top 14, padding 5px 9px, radius 3
    m = met(ctx, F.tag);
    var tw = wid(ctx, F.tag, TAG), bw = tw + 18, bh = m.asc + m.desc + 10;
    L.tag = { bx: 540 - 14 - bw, by: 14, bw: bw, bh: bh, tx: 540 - 14 - bw + 9, ty: 14 + 5 + m.asc };
    // #foot: full width, centred, bottom 22 (box bottom at y = 938)
    m = met(ctx, F.foot);
    L.foot = { x: (540 - wid(ctx, F.foot, FOOT)) / 2, y: 938 - m.desc };
    ctx.restore();
    return L;
  }

  // SVG feTurbulence (fractalNoise, baseFrequency .9, numOctaves 2, seed 4), using the
  // reference algorithm from the SVG spec, then the feColorMatrix from render.html.
  // Only the alpha channel survives the matrix; RGB becomes (.45,.38,.28) in linearRGB.
  function makeGrain(W, H, scale) {
    var BS = 256, BM = 255, PN = 4096, M = 2147483647, A = 16807, Q = 127773, R = 2836;
    var lat = new Int32Array(BS + BS + 2), grad = [];
    for (var k = 0; k < 4; k++) { grad.push(new Float64Array((BS + BS + 2) * 2)); }
    var seed = 4;
    if (seed <= 0) seed = -(seed % (M - 1)) + 1;
    if (seed > M - 1) seed = M - 1;
    var rnd = function () { var r = A * (seed % Q) - R * Math.floor(seed / Q); if (r <= 0) r += M; seed = r; return r; };
    var i, j;
    for (k = 0; k < 4; k++) {
      for (i = 0; i < BS; i++) {
        lat[i] = i;
        var g = grad[k];
        g[i * 2] = ((rnd() % (BS + BS)) - BS) / BS;
        g[i * 2 + 1] = ((rnd() % (BS + BS)) - BS) / BS;
        var s = Math.sqrt(g[i * 2] * g[i * 2] + g[i * 2 + 1] * g[i * 2 + 1]);
        g[i * 2] /= s; g[i * 2 + 1] /= s;
      }
    }
    while (--i) { k = lat[i]; j = rnd() % BS; lat[i] = lat[j]; lat[j] = k; }
    for (i = 0; i < BS + 2; i++) {
      lat[BS + i] = lat[i];
      for (k = 0; k < 4; k++) { grad[k][(BS + i) * 2] = grad[k][i * 2]; grad[k][(BS + i) * 2 + 1] = grad[k][i * 2 + 1]; }
    }
    var ga = grad[3];
    function noise2(vx, vy) {
      var t = vx + PN, ix = Math.floor(t), bx0 = ix & BM, bx1 = (bx0 + 1) & BM, rx0 = t - ix, rx1 = rx0 - 1;
      t = vy + PN; var iy = Math.floor(t), by0 = iy & BM, by1 = (by0 + 1) & BM, ry0 = t - iy, ry1 = ry0 - 1;
      var li = lat[bx0], lj = lat[bx1];
      var b00 = lat[li + by0], b10 = lat[lj + by0], b01 = lat[li + by1], b11 = lat[lj + by1];
      var sx = rx0 * rx0 * (3 - 2 * rx0), sy = ry0 * ry0 * (3 - 2 * ry0);
      var u = rx0 * ga[b00 * 2] + ry0 * ga[b00 * 2 + 1], v = rx1 * ga[b10 * 2] + ry0 * ga[b10 * 2 + 1];
      var a = u + sx * (v - u);
      u = rx0 * ga[b01 * 2] + ry1 * ga[b01 * 2 + 1]; v = rx1 * ga[b11 * 2] + ry1 * ga[b11 * 2 + 1];
      var b = u + sx * (v - u);
      return a + sy * (b - a);
    }
    var lin2s = function (c) { return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)); };
    var cr = lin2s(0.45), cg = lin2s(0.38), cb = lin2s(0.28);
    var out = new Uint8ClampedArray(W * H * 4), f = 0.9;
    for (var py = 0; py < H; py++) {
      var y = (py + 0.5) / scale;
      for (var px = 0; px < W; px++) {
        var x = (px + 0.5) / scale;
        var sum = noise2(x * f, y * f) + noise2(x * f * 2, y * f * 2) / 2;
        var al = clamp((sum + 1) / 2) * 0.55;
        var o = (py * W + px) * 4;
        out[o] = cr; out[o + 1] = cg; out[o + 2] = cb; out[o + 3] = Math.round(al * 255);
      }
    }
    return out;
  }

  // Draw frame t onto ctx (a 1080x1920 canvas). grain is a 1080x1920 canvas or null.
  function draw(ctx, t, L, grain) {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // #cover: radial-gradient(120% 80% at 50% 35%, plum2, plum) -> ellipse rx 648, ry 768 at (270, 336)
    ctx.save();
    ctx.translate(270, 336); ctx.scale(1, 768 / 648);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 648);
    g.addColorStop(0, C.plum2); g.addColorStop(1, C.plum);
    ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 2400, 2400);
    ctx.restore();
    // kicker fades in 0.1 -> 0.6 s
    var a = P(t, 0.1, 0.6);
    if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = C.cgold; use(ctx, F.kicker); ctx.fillText(KICKER, L.kicker.x, L.kicker.y); }
    // question words: each eases in over 0.3 s, 0.12 s apart from 0.35 s, rising 14px
    ctx.fillStyle = C.ivory; use(ctx, F.q);
    L.words.forEach(function (w, i) {
      var p = ease(P(t, 0.35 + i * 0.12, 0.65 + i * 0.12));
      if (p <= 0) return;
      ctx.globalAlpha = p; ctx.fillText(w.w, w.x, w.y + (1 - p) * 14);
    });
    // gold underline M48 600 L300 600, drawn on 1.8 -> 2.6 s
    var e = ease(P(t, 1.8, 2.6));
    if (e > 0) {
      ctx.globalAlpha = 1; ctx.strokeStyle = C.cgold; ctx.lineWidth = 3; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.moveTo(48, 600); ctx.lineTo(48 + 252 * e, 600); ctx.stroke();
    }
    // brand line at .85 opacity
    ctx.globalAlpha = 0.85; ctx.fillStyle = C.ivory; use(ctx, F.brand); ctx.fillText(BRAND, L.brand.x, L.brand.y);
    // (the on-cover caption is set to opacity 0 in render.html, so nothing is drawn for it)
    // grain overlay: opacity .22, mix-blend-mode multiply
    if (grain) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.22; ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(grain, 0, 0);
      ctx.restore();
      ctx.globalCompositeOperation = 'source-over';
    }
    // STYLE TEST tag
    ctx.globalAlpha = 1; ctx.fillStyle = C.tagBg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(L.tag.bx, L.tag.by, L.tag.bw, L.tag.bh, 3); else ctx.rect(L.tag.bx, L.tag.by, L.tag.bw, L.tag.bh);
    ctx.fill();
    ctx.fillStyle = '#fff'; use(ctx, F.tag); ctx.fillText(TAG, L.tag.tx, L.tag.ty);
    // footer: ink at .55 opacity (it inherits the stage's ink colour, so it is faint on plum)
    ctx.globalAlpha = 0.55; ctx.fillStyle = C.ink; use(ctx, F.foot); ctx.fillText(FOOT, L.foot.x, L.foot.y);
    ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  }

  return { layout: layout, makeGrain: makeGrain, draw: draw, F: F };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DC;
