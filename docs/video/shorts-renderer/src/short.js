// Daily Curiosity Short, Style C, silent animatic: shadow-puppetry (card hash 022abbda…a2f1).
// Every caption is a verbatim sentence from the approved card JSON. Drawn on a 2D canvas
// in the 540x960 design space, rendered at scale S (2 for 1080x1920).
var SHORT = (function () {
  var C = {
    ivory: '#F9F5E8', ink: '#1F1E1A', gold: '#B8893D', cgold: '#E2B867', wood: '#E9DABA',
    // Arts accent #9A3E24 sampled from the site's category palette (owner screenshot, 2026-11-29).
    // Cover shades derived from it the way render.html derives its plum cover from its accent.
    cov1: '#571812', cov2: '#3E150D', accent: '#9A3E24',
    glow1: '#FBE7BE', glow2: '#EBC27C', sil: '#2A1D19'
  };
  var CARD = {
    id: 'shadow-puppetry', kicker: 'ARTS & CULTURE', category: 'ARTS & CULTURE',
    question: 'How does a flat figure come alive on a screen?', key: ['come', 'alive'],
    sources: ['UNESCO — Chinese shadow puppetry', 'UNESCO — Representative List of the Intangible Cultural Heritage of Humanity 2010–2011 (PDF)']
  };
  // [scene, caption] — each caption is copied verbatim from the card (hook, core[0], deep[0], core[1]).
  var BEATS = [
    ['p1', 'A flat figure can turn into a lively character on a lit screen.'],
    ['p1', 'In Chinese shadow puppetry, movement, music, and skilled hands work together.'],
    ['p1', 'Chinese shadow puppetry uses figures made from leather or paper, manipulated behind an illuminated screen.'],
    ['p1', 'Performers move them with rods while music and singing accompany the action.'],
    ['p1', 'The audience sees a staged world built from light, silhouettes, and sound.'],
    ['p2', 'The screen draws a boundary between the visible story and the people producing it.'],
    ['p2', 'On one side are figures and their movements; behind them are the hands controlling the rods.'],
    ['p3', 'UNESCO lists it as intangible cultural heritage, with skills passed down in families, in troupes and from master to pupil.'],
    ['p3', 'Making the figures is only one part of the craft.'],
    ['p3', 'Moving their joints, voicing characters, and working with the music bring the figures into a story.'],
    ['p3', 'A puppet on display shows an object; a performance reveals the coordinated artistic skills that make that object act.']
  ];
  // Short cut (2026-11-29): owner chose Shorts only; keep the cover, the hook and Fig. 1, then the sources card.
  // The full three-figure cut is short-full.js.
  BEATS = BEATS.filter(function (b) { return b[0] === 'p1'; });
  var FIG = { p1: 'Fig. 1 — An illuminated screen', p2: 'Fig. 2 — A boundary', p3: 'Fig. 3 — One part of the craft' };
  var WPS = 2.6, PAD = 0.35, TURN = 0.7;

  var clamp = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, x)); };
  var P = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var EP = function (t, a, b) { return ease(P(t, a, b)); };

  // ---- timeline -------------------------------------------------------------
  // the same phrase splitting as engine.js
  var WEAK_END = /^(a|an|the|of|to|in|on|and|or|but|nor|with|for|from|by|at|as|than|its|their|his|her|our|your|my|is|are|was|were|be|into|onto|per|not|no|very|this|these|those|each|every|both|one|two)$/i;
  var STARTER = /^(and|but|or|so|because|while|which|who|whose|where|when|that|than|then|to|from|with|without|into|for|in|on|at|by|as|after|before|until|unless|although|though|if)$/i;
  function bare(w) { return String(w).replace(/[^A-Za-z’']/g, ''); }
  function phrases(text) {
    var w = String(text).split(' '), out = [], cur = [];
    for (var i = 0; i < w.length; i++) {
      cur.push(w[i]);
      var left = w.length - 1 - i, n = cur.length, brk = false;
      if (left === 0) brk = true;
      else if (left >= 2 || n >= 7) {
        var punct = /[,;:.!?)\]”’"]$/.test(w[i]) || /[—–]$/.test(w[i]), weak = WEAK_END.test(bare(w[i]));
        if (punct && n >= 2) brk = true;
        else if (n >= 3 && !weak && STARTER.test(bare(w[i + 1]))) brk = true;
        else if (n >= 5 && !weak) brk = true;
        else if (n >= 7) brk = true;
      }
      if (brk) { out.push(cur.join(' ')); cur = []; }
    }
    return out.length ? out : [String(text)];
  }
  var TL = { beats: [], turns: { p1: 3.0 } };
  (function () {
    var t = 3.9, prev = 'p1';
    BEATS.forEach(function (b, i) {
      if (b[0] !== prev) { TL.turns[b[0]] = t; t += TURN + 0.2; prev = b[0]; }
      var words = b[1].split(/\s+/).length, d = PAD + words / WPS;
      TL.beats.push({ scene: b[0], text: b[1], words: words, a: t, b: t + d });
      t += d;
    });
    TL.turns.end = t;
    TL.beats.forEach(function (b) {
      var ps = phrases(b.text), tot = 0, acc = 0;
      ps.forEach(function (x) { tot += x.length + 3; });
      b.chunks = ps.map(function (x) { var c = { text: x, a: b.a + (b.b - b.a) * acc / tot }; acc += x.length + 3; c.b = b.a + (b.b - b.a) * acc / tot; return c; });
    });
    TL.duration = Math.ceil((t + TURN + 3.0) * 30) / 30;
    TL.words = TL.beats.reduce(function (s, b) { return s + b.words; }, 0);
  })();
  var B = function (i) { return TL.beats[i]; };

  // ---- fonts and text -------------------------------------------------------
  var F = {
    kicker: { font: '600 15px "Source Sans 3"', ls: 2.7 },
    q: { font: 'italic 400 44px "Playfair Display"', ls: 0 },
    brand: { font: '700 18px "Playfair Display"', ls: 0.72 },
    mast: { font: '600 13px "Source Sans 3"', ls: 13 * 0.16 },
    fig: { font: 'italic 400 30px "Playfair Display"', ls: 0 },
    lcap: { font: '700 17px "Source Sans 3"', ls: 17 * 0.1 },
    lit: { font: 'italic 400 24px "Playfair Display"', ls: 0 },
    cap: { font: '600 30px "Source Sans 3"', ls: 0 },
    note: { font: 'italic 400 15px "Playfair Display"', ls: 0 },
    src: { font: '600 18px "Source Sans 3"', ls: 0 },
    srcH: { font: 'italic 400 40px "Playfair Display"', ls: 0 }
  };
  function use(ctx, f) { ctx.font = f.font; ctx.letterSpacing = f.ls + 'px'; }
  function met(ctx, f) { use(ctx, f); var m = ctx.measureText('Hg'); return { asc: m.fontBoundingBoxAscent, desc: m.fontBoundingBoxDescent }; }
  function wrap(ctx, f, text, maxW) {
    use(ctx, f);
    var words = text.split(' '), lines = [], cur = '';
    words.forEach(function (w) {
      var tryS = cur ? cur + ' ' + w : w;
      if (cur && ctx.measureText(tryS).width > maxW) { lines.push(cur); cur = w; } else cur = tryS;
    });
    if (cur) lines.push(cur);
    return lines.map(function (s) { return { s: s, w: ctx.measureText(s).width }; });
  }

  var L = null;
  function layout(ctx) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    L = {};
    var m = met(ctx, F.kicker); L.kicker = { x: 48, y: 300 + m.asc };
    m = met(ctx, F.q);
    var lh = 44 * 1.18, base = 340 + (lh - (m.asc + m.desc)) / 2 + m.asc, maxW = 444;
    use(ctx, F.q);
    var sp = ctx.measureText(' ').width, x = 0, line = 0;
    L.words = CARD.question.split(' ').map(function (w) {
      var ww = ctx.measureText(w).width;
      if (x > 0 && x + ww > maxW) { line++; x = 0; }
      var o = { w: w, x: 48 + x, y: base + line * lh, ww: ww, key: CARD.key.indexOf(w.replace(/[?.,]/g, '')) >= 0 };
      x += ww + sp; return o;
    });
    // underline segments under the key phrase, one per line it sits on
    L.under = [];
    L.words.forEach(function (w) {
      if (!w.key) return;
      var last = L.under[L.under.length - 1];
      if (last && last.y === w.y + 9) last.x2 = w.x + w.ww; else L.under.push({ x1: w.x, x2: w.x + w.ww, y: w.y + 9 });
    });
    m = met(ctx, F.brand); L.brand = { x: 48, y: 870 - m.desc };
    m = met(ctx, F.mast); L.mast = { y: 58 + m.asc, rule: 58 + m.asc + m.desc + 10 };
    m = met(ctx, F.fig); L.fig = { y: 110 + m.asc };
    L.lcap = met(ctx, F.lcap); L.lit = met(ctx, F.lit);
    // captions: one short phrase at a time (joined, the phrases give back the sentence word for word), in a box
    // at x 52-452, top y 604, so they sit in the 60-70% band and clear the Shorts buttons on the right
    var cm = met(ctx, F.cap), clh = 30 * 1.22;
    L.caps = TL.beats.map(function (b) {
      return b.chunks.map(function (c) {
        var lines = wrap(ctx, F.cap, c.text, 356), n = lines.length;
        for (var bw = 348; n > 1 && bw > 160; bw -= 8) { var tl = wrap(ctx, F.cap, c.text, bw); if (tl.length > n) break; lines = tl; }
        var h = lines.length * clh + 28, top = 604;
        return { lines: lines, top: top, h: h, base0: top + 14 + (clh - (cm.asc + cm.desc)) / 2 + cm.asc, lh: clh };
      });
    });
    L.srcLines = CARD.sources.map(function (s) { return wrap(ctx, F.src, s, 400); });
    m = met(ctx, F.src); L.src = m;
    ctx.restore();
    return L;
  }

  // ---- geometry helpers -------------------------------------------------------
  // Parse an absolute SVG-style path (M L H V C Q Z) into polylines with lengths.
  function shape(d) {
    var tok = d.match(/[MLHVCQZ]|-?\d*\.?\d+(?:e-?\d+)?/gi), i = 0, subs = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = '';
    var num = function () { return parseFloat(tok[i++]); };
    while (i < tok.length) {
      if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++].toUpperCase();
      if (cmd === 'M') { x = num(); y = num(); sx = x; sy = y; cur = { pts: [[x, y]], closed: false }; subs.push(cur); cmd = 'L'; }
      else if (cmd === 'L') { x = num(); y = num(); cur.pts.push([x, y]); }
      else if (cmd === 'H') { x = num(); cur.pts.push([x, y]); }
      else if (cmd === 'V') { y = num(); cur.pts.push([x, y]); }
      else if (cmd === 'C') {
        var x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
        for (var k = 1; k <= 16; k++) { var u = k / 16, v = 1 - u; cur.pts.push([v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]); }
        x = x3; y = y3;
      } else if (cmd === 'Q') {
        var qx = num(), qy = num(), ex = num(), ey = num();
        for (var q = 1; q <= 12; q++) { var w = q / 12, z = 1 - w; cur.pts.push([z * z * x + 2 * z * w * qx + w * w * ex, z * z * y + 2 * z * w * qy + w * w * ey]); }
        x = ex; y = ey;
      } else if (cmd === 'Z') { cur.pts.push([sx, sy]); cur.closed = true; x = sx; y = sy; cmd = ''; }
      else i++;
    }
    var len = 0;
    subs.forEach(function (s) { s.len = 0; for (var j = 1; j < s.pts.length; j++) s.len += Math.hypot(s.pts[j][0] - s.pts[j - 1][0], s.pts[j][1] - s.pts[j - 1][1]); len += s.len; });
    return { subs: subs, len: len };
  }
  function circle(cx, cy, r) {
    var k = 0.5523 * r;
    return shape('M' + (cx + r) + ' ' + cy + ' C' + (cx + r) + ' ' + (cy + k) + ' ' + (cx + k) + ' ' + (cy + r) + ' ' + cx + ' ' + (cy + r) +
      ' C' + (cx - k) + ' ' + (cy + r) + ' ' + (cx - r) + ' ' + (cy + k) + ' ' + (cx - r) + ' ' + cy +
      ' C' + (cx - r) + ' ' + (cy - k) + ' ' + (cx - k) + ' ' + (cy - r) + ' ' + cx + ' ' + (cy - r) +
      ' C' + (cx + k) + ' ' + (cy - r) + ' ' + (cx + r) + ' ' + (cy - k) + ' ' + (cx + r) + ' ' + cy + ' Z');
  }
  function trace(ctx, sh) { ctx.beginPath(); sh.subs.forEach(function (s) { s.pts.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); if (s.closed) ctx.closePath(); }); }
  // stroke the first p of a shape, stroke by stroke (draw-on)
  function strokeOn(ctx, sh, p, lw, col) {
    if (p <= 0) return;
    ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (p >= 1) { trace(ctx, sh); ctx.stroke(); return; }
    var left = sh.len * p;
    ctx.beginPath();
    for (var si = 0; si < sh.subs.length && left > 0; si++) {
      var s = sh.subs[si];
      ctx.moveTo(s.pts[0][0], s.pts[0][1]);
      for (var j = 1; j < s.pts.length && left > 0; j++) {
        var a = s.pts[j - 1], b = s.pts[j], sl = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (sl <= left) { ctx.lineTo(b[0], b[1]); left -= sl; }
        else { var f = left / sl; ctx.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); left = 0; }
      }
    }
    ctx.stroke();
  }
  // ink flood: fill revealed by a wipe from the top
  function fillWipe(ctx, sh, p, col, box) {
    if (p <= 0) return;
    ctx.save();
    if (p < 1) { ctx.beginPath(); ctx.rect(box[0], box[1], box[2], box[3] * p); ctx.clip(); }
    ctx.fillStyle = col; trace(ctx, sh); ctx.fill();
    ctx.restore();
  }
  // carve: grows from an edge point (ox, oy)
  function carve(ctx, p, ox, oy, fn) { if (p <= 0) return; ctx.save(); ctx.translate(ox, oy); ctx.scale(p, p); ctx.translate(-ox, -oy); fn(); ctx.restore(); }
  function line(x1, y1, x2, y2) { return shape('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2); }

  // label: small caps line, then Playfair italic line(s); writes in left to right
  function label(ctx, x, y, caps, it, p, maxW, ital2) {
    if (p <= 0) return;
    var lines = it ? wrap(ctx, F.lit, it, maxW || 400) : [];
    use(ctx, F.lcap); var w = ctx.measureText(caps).width;
    lines.forEach(function (l) { w = Math.max(w, l.w); });
    ctx.save();
    ctx.beginPath(); ctx.rect(x - 20, y - 30, (w + 20) * p + 20, 60 + lines.length * 30); ctx.clip();
    ctx.fillStyle = C.accent; use(ctx, F.lcap); ctx.fillText(caps, x, y);
    ctx.fillStyle = C.ink; use(ctx, F.lit);
    lines.forEach(function (l, i) { ctx.fillText(l.s, x, y + 28 + i * 28); });
    ctx.restore();
  }

  // ---- the puppet (original line art: a jointed figure in profile) ------------
  var PUP = {
    robe: shape('M-15 6 C-20 40 -24 80 -26 120 L-40 196 C-14 204 14 204 40 196 L26 120 C24 80 20 40 15 6 Z'),
    belt: shape('M-24 104 C-8 110 8 110 24 104'),
    hem: shape('M-34 170 C-12 178 12 178 34 170'),
    head: shape('M0 2 C-10 -2 -18 -12 -18 -28 C-18 -44 -6 -54 8 -52 C18 -50 22 -44 22 -38 L32 -30 L22 -26 C24 -20 22 -14 16 -10 L14 -4 C10 0 6 2 0 2 Z'),
    crown: shape('M-16 -42 L-22 -70 L-9 -55 L-2 -80 L6 -55 L18 -72 L16 -46'),
    eye: shape('M6 -36 Q12 -40 17 -36 Q12 -33 6 -36 Z'),
    upper: shape('M-5 0 L-5 46 C-5 50 5 50 5 46 L5 0 C5 -4 -5 -4 -5 0 Z'),
    lower: shape('M-4 0 L-4 42 C-4 46 4 46 4 42 L4 0 C4 -4 -4 -4 -4 0 Z'),
    hand: shape('M-6 0 C-8 6 -6 14 0 16 C6 14 8 6 6 0 Z'),
    holes: [[0, 40, 5], [-10, 62, 4], [10, 62, 4], [0, 84, 5], [-14, 140, 6], [0, 150, 6], [14, 140, 6]].map(function (h) { return { c: circle(h[0], h[1], h[2]), x: h[0], y: h[1], r: h[2] }; }),
    joints: []
  };
  // world transform helpers (point in puppet space -> design space)
  function mat(x, y, s, mx) { return [s * mx, 0, 0, s, x, y]; }
  function mmul(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function rot(a, tx, ty) { var c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, tx, ty]; }
  function app(m, p) { return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; }
  var OX = 0;
  // While a page's figure draws (FIGON), the drawing is scaled to FS about the top centre, as in engine.js,
  // so it ends above the captions; the masthead, titles, cover and end card are drawn at full size.
  var FIGON = false, FS = 0.86;
  function ST(ctx, S) {
    if (FIGON) ctx.setTransform(S * FS, 0, 0, S * FS, (OX + 270 * (1 - FS)) * S, (152 - 150 * FS) * S);
    else ctx.setTransform(S, 0, 0, S, OX * S, 0);
  }
  function setM(ctx, S, m) {
    if (FIGON) ctx.setTransform(S * FS * m[0], S * FS * m[1], S * FS * m[2], S * FS * m[3], S * (FS * m[4] + 270 * (1 - FS) + OX), S * (FS * m[5] + 152 - 150 * FS));
    else ctx.setTransform(S * m[0], S * m[1], S * m[2], S * m[3], S * (m[4] + OX), S * m[5]);
  }

  // o: {x,y,s,mx, draw, fill, carve, a1, a2 (front arm angles), b1, b2 (back arm), silhouette, holeCol}
  function puppet(ctx, S, o) {
    var base = mat(o.x, o.y, o.s, o.mx || 1), lw = 3 / o.s, lw4 = 4 / o.s;
    var line = o.silhouette ? C.sil : C.ink, fillC = o.silhouette ? C.sil : C.wood;
    var arm = function (a1, a2, dp) {
      var m1 = mmul(base, rot(a1, 13, 12)), m2 = mmul(m1, rot(a2, 0, 46)), m3 = mmul(m2, rot(0, 0, 42));
      [[m1, PUP.upper], [m2, PUP.lower], [m3, PUP.hand]].forEach(function (q) {
        setM(ctx, S, q[0]);
        fillWipe(ctx, q[1], o.fill, fillC, [-10, -6, 20, 60]);
        strokeOn(ctx, q[1], dp, lw, line);
      });
      setM(ctx, S, m1); carve(ctx, o.carve, 0, 0, function () { ctx.fillStyle = o.holeCol || C.ivory; trace(ctx, circle(0, 0, 2.6)); ctx.fill(); });
      setM(ctx, S, m2); carve(ctx, o.carve, 0, 0, function () { ctx.fillStyle = o.holeCol || C.ivory; trace(ctx, circle(0, 0, 2.6)); ctx.fill(); });
      return { shoulder: app(m1, [0, 0]), hand: app(m3, [0, 12]) };
    };
    var d = o.draw;
    var back = arm(o.b1 === undefined ? 0.25 : o.b1, o.b2 === undefined ? -0.3 : o.b2, P(d, 0.75, 1));
    setM(ctx, S, base);
    fillWipe(ctx, PUP.robe, o.fill, fillC, [-42, 4, 84, 200]);
    fillWipe(ctx, PUP.head, o.fill, fillC, [-20, -54, 54, 58]);
    strokeOn(ctx, PUP.robe, P(d, 0, 0.35), lw4, line);
    strokeOn(ctx, PUP.belt, P(d, 0.3, 0.4), lw, line);
    strokeOn(ctx, PUP.hem, P(d, 0.35, 0.45), lw, line);
    strokeOn(ctx, PUP.head, P(d, 0.35, 0.6), lw4, line);
    strokeOn(ctx, PUP.crown, P(d, 0.55, 0.7), lw, line);
    if (!o.silhouette) strokeOn(ctx, PUP.eye, P(d, 0.65, 0.72), lw, line);
    PUP.holes.forEach(function (h, i) {
      carve(ctx, ease(P(o.carve, i * 0.08, i * 0.08 + 0.45)), h.x, h.y - h.r, function () {
        if (o.silhouette) { ctx.fillStyle = o.holeCol || C.glow1; trace(ctx, h.c); ctx.fill(); }
        else { ctx.fillStyle = C.ivory; trace(ctx, h.c); ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = line; trace(ctx, h.c); ctx.stroke(); }
      });
    });
    var front = arm(o.a1 === undefined ? -0.35 : o.a1, o.a2 === undefined ? -0.6 : o.a2, P(d, 0.7, 0.95));
    return { neck: app(base, [0, 8]), hand: front.hand, back: back.hand };
  }

  // ---- static drawings --------------------------------------------------------
  var G = {
    // Fig 1: front view of the screen
    frame1: shape('M72 196 L468 196 L468 548 L72 548 Z M96 548 L90 574 M444 548 L450 574'),
    // Fig 2: side section
    cloth2: shape('M270 210 L270 520'),
    post2: shape('M262 204 L278 204 M262 526 L278 526 M270 526 L270 576 M246 576 L294 576'),
    lamp: shape('M420 300 C420 318 470 318 470 300 Z M445 314 L445 330 M432 332 L458 332'),
    flame: shape('M445 300 C436 288 440 278 445 268 C450 278 454 288 445 300 Z'),
    rays: [line(420, 290, 300, 260), line(418, 300, 300, 330), line(420, 310, 300, 410)],
    flat: shape('M276 300 L284 300 L284 450 L276 450 Z'),
    rods2: [shape('M284 310 L380 498'), shape('M284 400 L404 500')],
    hands2: [shape('M370 494 C362 506 368 524 382 528 C394 530 400 518 394 504 Z'), shape('M396 496 C390 508 396 526 410 528 C422 528 426 516 420 504 Z')],
    seat: shape('M60 470 C70 450 120 450 130 470 L136 540 L54 540 Z M95 440 C80 440 74 428 74 418 C74 404 84 396 95 396 C106 396 116 404 116 418 C116 428 110 440 95 440 Z'),
    shadow2: shape('M262 300 L248 300 L248 450 L262 450 Z'),
    // Fig 3
    stand: shape('M96 500 L196 500 L196 516 L96 516 Z M146 500 L146 482'),
    tag3: shape('M210 520 L262 520 L262 548 L210 548 Z'),
    arcs: [shape('M350 334 C330 334 318 348 316 368'), shape('M318 404 C310 418 312 436 324 446')],
    wave: shape('M292 280 C298 272 304 272 310 280 C316 288 322 288 328 280 C334 272 340 272 346 280'),
    note1: shape('M470 282 L470 246 L486 242 L486 276'),
    note1h: [circle(464, 284, 7), circle(480, 278, 7)]
  };

  // ---- scenes -----------------------------------------------------------------
  function pageBg(ctx, S, title, t, tIn) {
    ST(ctx, S);
    ctx.fillStyle = C.ivory; ctx.fillRect(0, 0, 540, 960);
    ctx.fillStyle = C.accent; use(ctx, F.mast);
    ctx.textAlign = 'left'; ctx.fillText('DAILY CURIOSITY', 36, L.mast.y);
    ctx.textAlign = 'right'; ctx.letterSpacing = '0px';
    use(ctx, F.mast); var fn = 'FIELD NOTES · ' + CARD.category, w = ctx.measureText(fn).width;
    ctx.textAlign = 'left'; ctx.fillText(fn, 504 - w + F.mast.ls, L.mast.y);
    ctx.fillStyle = 'rgba(31,30,26,0.2)'; ctx.fillRect(36, L.mast.rule, 468, 1);
    var p = EP(t, tIn, tIn + 0.7);
    if (p > 0) {
      ctx.save(); use(ctx, F.fig); var fw = ctx.measureText(title).width;
      ctx.beginPath(); ctx.rect(16, 76, (fw + 20) * p + 20, 84); ctx.clip();
      ctx.fillStyle = C.ink; ctx.fillText(title, 36, L.fig.y); ctx.restore();
    }
  }

  function cover(ctx, S, t) {
    ST(ctx, S);
    ctx.save(); ctx.translate(270, 336); ctx.scale(1, 768 / 648);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 648); g.addColorStop(0, C.cov1); g.addColorStop(1, C.cov2);
    ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 2400, 2400); ctx.restore();
    var a = P(t, 0.1, 0.6);
    if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = C.cgold; use(ctx, F.kicker); ctx.fillText(CARD.kicker, L.kicker.x, L.kicker.y); }
    ctx.fillStyle = C.ivory; use(ctx, F.q);
    L.words.forEach(function (w, i) {
      var p = EP(t, 0.35 + i * 0.12, 0.65 + i * 0.12);
      if (p <= 0) return; ctx.globalAlpha = p; ctx.fillText(w.w, w.x, w.y + (1 - p) * 14);
    });
    ctx.globalAlpha = 1;
    var e = EP(t, 1.8, 2.6), tot = 0;
    L.under.forEach(function (u) { tot += u.x2 - u.x1; });
    var left = tot * e;
    ctx.strokeStyle = C.cgold; ctx.lineWidth = 3; ctx.lineCap = 'butt';
    L.under.forEach(function (u) {
      if (left <= 0) return; var w = Math.min(left, u.x2 - u.x1); left -= w;
      ctx.beginPath(); ctx.moveTo(u.x1, u.y); ctx.lineTo(u.x1 + w, u.y); ctx.stroke();
    });
    ctx.globalAlpha = 0.85; ctx.fillStyle = C.ivory; use(ctx, F.brand); ctx.fillText('Daily Curiosity', L.brand.x, L.brand.y); ctx.globalAlpha = 1;
  }

  function p1(ctx, S, t) {
    var T0 = TL.turns.p1;
    pageBg(ctx, S, FIG.p1, t, T0 + 0.6);
    FIGON = true;
    var b0 = B(0), b1 = B(1), b2 = B(2), b3 = B(3), b4 = B(4);
    // screen frame draws on, then the light floods in
    ST(ctx, S);
    var gp = EP(t, b0.a + 0.9, b0.a + 1.8), boost = EP(t, b4.a, b4.a + 1.2);
    if (gp > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(74, 198, 392 * gp, 348); ctx.clip();
      var g = ctx.createRadialGradient(270, 330, 10, 270, 360, 300 + 60 * boost);
      g.addColorStop(0, C.glow1); g.addColorStop(1, C.glow2);
      ctx.fillStyle = g; ctx.fillRect(74, 198, 392, 348); ctx.restore();
    }
    strokeOn(ctx, G.frame1, EP(t, b0.a - 0.1, b0.a + 1.0), 4, C.ink);
    // figure: outline, then the silhouette floods dark; cut-outs carve in
    var sw = Math.sin((t - b1.a) * 2.2), mv = P(t, b1.a, b1.a + 0.6);
    var pr = puppet(ctx, S, {
      x: 262, y: 300, s: 0.95, mx: 1, silhouette: true, holeCol: C.glow1,
      draw: EP(t, b0.a + 1.4, b0.a + 3.4), fill: EP(t, b1.a, b1.a + 0.9), carve: EP(t, b2.a + 0.3, b2.a + 1.6),
      a1: -0.35 - 0.55 * mv * (0.5 + 0.5 * sw), a2: -0.6 - 0.4 * mv * (0.5 + 0.5 * sw), b1: 0.25 + 0.2 * mv * sw, b2: -0.3
    });
    ST(ctx, S);
    // rods: from the neck and the front hand down past the frame
    var rp = EP(t, b3.a, b3.a + 1.0);
    strokeOn(ctx, line(pr.neck[0], pr.neck[1], 300, 600), rp, 3, C.ink);
    strokeOn(ctx, line(pr.hand[0], pr.hand[1], 380, 600), P(t, b3.a + 0.3, b3.a + 1.3), 3, C.ink);
    // labels
    label(ctx, 36, 600, 'THE FIGURE', 'leather or paper', EP(t, b2.a + 0.6, b2.a + 1.4), 300);
    label(ctx, 300, 236, 'THE SCREEN', 'illuminated', EP(t, b2.a + 2.0, b2.a + 2.8), 180);
    label(ctx, 404, 610, 'RODS', 'moved by performers', EP(t, b3.a + 1.2, b3.a + 2.0), 120);
    FIGON = false;
  }

  function p2(ctx, S, t) {
    var T0 = TL.turns.p2, b5 = B(5), b6 = B(6);
    pageBg(ctx, S, FIG.p2, t, T0 + 0.7);
    FIGON = true;
    ST(ctx, S);
    // light from the lamp
    var lp = EP(t, b5.a + 1.0, b5.a + 2.0);
    if (lp > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(270, 200, 210 * lp + 2, 360); ctx.clip();
      var g = ctx.createRadialGradient(445, 300, 6, 445, 300, 220); g.addColorStop(0, 'rgba(235,194,124,0.55)'); g.addColorStop(1, 'rgba(235,194,124,0)');
      ctx.fillStyle = g; ctx.fillRect(270, 200, 210, 360); ctx.restore();
    }
    strokeOn(ctx, G.cloth2, EP(t, b5.a, b5.a + 0.8), 4, C.ink);
    strokeOn(ctx, G.post2, EP(t, b5.a + 0.4, b5.a + 1.2), 3, C.ink);
    strokeOn(ctx, G.lamp, EP(t, b5.a + 0.8, b5.a + 1.6), 3, C.ink);
    fillWipe(ctx, G.flame, EP(t, b5.a + 1.2, b5.a + 1.8), C.cgold, [434, 266, 22, 36]);
    strokeOn(ctx, G.flame, EP(t, b5.a + 1.0, b5.a + 1.6), 3, C.ink);
    G.rays.forEach(function (r, i) { strokeOn(ctx, r, EP(t, b5.a + 1.6 + i * 0.15, b5.a + 2.2 + i * 0.15), 1.4, C.gold); });
    // audience side: a viewer and the shadow on the cloth
    strokeOn(ctx, G.seat, EP(t, b5.a + 2.0, b5.a + 3.2), 3, C.ink);
    fillWipe(ctx, G.shadow2, EP(t, b6.a, b6.a + 0.8), C.sil, [246, 300, 18, 172]);
    // performer side: the flat figure, its rods and the hands
    fillWipe(ctx, G.flat, EP(t, b6.a + 0.6, b6.a + 1.2), C.wood, [274, 318, 12, 154]);
    strokeOn(ctx, G.flat, EP(t, b6.a + 0.4, b6.a + 1.2), 3, C.ink);
    G.rods2.forEach(function (r, i) { strokeOn(ctx, r, EP(t, b6.a + 1.6 + i * 0.3, b6.a + 2.4 + i * 0.3), 3, C.ink); });
    G.hands2.forEach(function (h, i) { strokeOn(ctx, h, EP(t, b6.a + 2.4 + i * 0.3, b6.a + 3.0 + i * 0.3), 4, C.ink); });
    label(ctx, 36, 196, 'THE VISIBLE STORY', 'figures and their movements', EP(t, b6.a + 0.5, b6.a + 1.3), 200);
    label(ctx, 300, 566, 'BEHIND THEM', 'the hands controlling the rods', EP(t, b6.a + 3.0, b6.a + 3.8), 236);
    var np = EP(t, b6.a + 3.6, b6.a + 4.2);
    if (np > 0) { ctx.save(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.rect(16, 612, 300 * np + 20, 40); ctx.clip(); ctx.fillStyle = C.ink; use(ctx, F.note); ctx.fillText('Simplified, not to scale', 36, 642); ctx.restore(); }
    FIGON = false;
  }

  function p3(ctx, S, t) {
    var T0 = TL.turns.p3, b7 = B(7), b8 = B(8), b9 = B(9), b10 = B(10);
    pageBg(ctx, S, FIG.p3, t, T0 + 0.7);
    FIGON = true;
    ST(ctx, S);
    label(ctx, 36, 176, 'PASSED DOWN', 'in families, in troupes and from master to pupil', EP(t, b7.a + 1.2, b7.a + 2.4), 440);
    // left: the figure on display
    strokeOn(ctx, G.stand, EP(t, b8.a, b8.a + 0.8), 4, C.ink);
    puppet(ctx, S, { x: 146, y: 320, s: 0.8, mx: 1, draw: EP(t, b7.a + 2.4, b8.a + 0.6), fill: EP(t, b8.a + 0.6, b8.a + 1.3), carve: EP(t, b8.a + 1.0, b8.a + 2.2), a1: 0.05, a2: 0.0, b1: 0.12, b2: 0.0 });
    ST(ctx, S);
    label(ctx, 36, 562, 'ON DISPLAY', 'shows an object', EP(t, b10.a + 0.4, b10.a + 1.2), 200);
    // right: the same figure in performance, joints moving, with voice and music
    var mv = P(t, b9.a + 1.2, b9.a + 1.8), sw = Math.sin((t - b9.a) * 2.6);
    var pr = puppet(ctx, S, {
      x: 392, y: 320, s: 0.8, mx: -1, draw: EP(t, b9.a, b9.a + 1.6), fill: EP(t, b9.a + 0.8, b9.a + 1.4), carve: EP(t, b9.a + 1.0, b9.a + 2.0),
      a1: -0.4 - 0.7 * mv * (0.5 + 0.5 * sw), a2: -0.7 - 0.5 * mv * (0.5 + 0.5 * Math.sin((t - b9.a) * 2.6 + 1)), b1: 0.3 + 0.3 * mv * sw, b2: -0.4 * mv
    });
    ST(ctx, S);
    strokeOn(ctx, line(pr.neck[0], pr.neck[1], 404, 530), EP(t, b9.a + 1.0, b9.a + 1.6), 3, C.ink);
    strokeOn(ctx, line(pr.hand[0], pr.hand[1], 336, 530), EP(t, b9.a + 1.2, b9.a + 1.8), 3, C.ink);
    G.arcs.forEach(function (a, i) { strokeOn(ctx, a, EP(t, b9.a + 1.8 + i * 0.3, b9.a + 2.4 + i * 0.3), 3, C.accent); });
    strokeOn(ctx, G.wave, EP(t, b9.a + 2.4, b9.a + 3.2), 3, C.accent);
    strokeOn(ctx, G.note1, EP(t, b9.a + 3.0, b9.a + 3.6), 3, C.ink);
    G.note1h.forEach(function (h, i) { carve(ctx, EP(t, b9.a + 3.4 + i * 0.15, b9.a + 3.8 + i * 0.15), 464 + i * 16, 277 - i * 6, function () { ctx.fillStyle = C.ink; trace(ctx, h); ctx.fill(); }); });
    label(ctx, 300, 562, 'IN PERFORMANCE', 'reveals the skills', EP(t, b10.a + 2.6, b10.a + 3.4), 200);
    FIGON = false;
  }


  // The card's page on the site, on the end card. Shorts descriptions can't hold tappable links,
  // so the address on screen is how a viewer finds this exact card.
  var SITE = 'atercer4.github.io/Daily-Curiosity';
  function cardLink(id) { return { host: SITE, path: '/cards/' + id }; }
  function endLink(ctx, t, t0, id, C) {
    if (t < t0) return;
    var k = cardLink(id), X = 48, MAXW = 444;
    var fk = { font: '600 15px "Source Sans 3"', ls: 2.7 };
    var fit = function (size) {
      var f;
      for (var s = size; s >= 16; s -= 1) {
        f = { font: '600 ' + s + 'px "Source Sans 3"', ls: 0 };
        ctx.font = f.font; ctx.letterSpacing = '0px';
        if (ctx.measureText(k.host).width <= MAXW && ctx.measureText(k.path).width <= MAXW) break;
      }
      return f;
    };
    var fh = fit(28), fp = { font: fh.font.replace(/(\d+)px/, function (m, n) { return Math.round(n * 1.2) + 'px'; }), ls: 0 };
    ctx.font = fp.font; if (ctx.measureText(k.path).width > MAXW) fp = fh;
    var put = function (f, text, y, p, col) {
      if (p <= 0) return;
      ctx.font = f.font; ctx.letterSpacing = f.ls + 'px';
      var w = ctx.measureText(text).width;
      ctx.save(); ctx.beginPath(); ctx.rect(X - 20, y - 60, (w + 20) * p + 20, 84); ctx.clip();
      ctx.fillStyle = col; ctx.fillText(text, X, y); ctx.restore();
      return w;
    };
    // gold hairline draws on, kicker fades in, host then path write in, gold underline carves under the path
    var r = EP(t, t0, t0 + 0.4);
    ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = C.cgold; ctx.lineWidth = 1.4; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(X, 176); ctx.lineTo(X + MAXW * r, 176); ctx.stroke(); ctx.restore();
    var a = P(t, t0 + 0.05, t0 + 0.4);
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.cgold; ctx.font = fk.font; ctx.letterSpacing = fk.ls + 'px'; ctx.fillText('READ THE FULL CARD', X, 214); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 0.8; put(fh, k.host, 258, EP(t, t0 + 0.1, t0 + 0.55), C.ivory); ctx.restore();
    var wp = put(fp, k.path, 304, EP(t, t0 + 0.25, t0 + 0.75), C.ivory);
    if (wp) {
      var u = EP(t, t0 + 0.7, t0 + 1.1);
      if (u > 0) { ctx.save(); ctx.strokeStyle = C.cgold; ctx.lineWidth = 3; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(X, 318); ctx.lineTo(X + wp * u, 318); ctx.stroke(); ctx.restore(); }
    }
    ctx.letterSpacing = '0px';
  }
  function endCard(ctx, S, t) {
    FIGON = false; ST(ctx, S);
    ctx.save(); ctx.translate(270, 336); ctx.scale(1, 768 / 648);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 648); g.addColorStop(0, C.cov1); g.addColorStop(1, C.cov2);
    ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 2400, 2400); ctx.restore();
    var t0 = TL.turns.end + TURN * 0.6;
    endLink(ctx, t, t0, CARD.id, C);
    var a = P(t, t0 + 0.9, t0 + 1.2);
    if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = C.cgold; use(ctx, F.kicker); ctx.fillText('SOURCES', 48, 392); }
    ctx.globalAlpha = 1;
    var y = 428;
    L.srcLines.forEach(function (lines, i) {
      var p = EP(t, t0 + 0.9 + i * 0.25, t0 + 1.5 + i * 0.25);
      lines.forEach(function (l, j) {
        if (p <= 0) return;
        ctx.save(); ctx.beginPath(); ctx.rect(28, y + j * 24 - 24, (l.w + 20) * p + 20, 36); ctx.clip();
        ctx.fillStyle = 'rgba(249,245,232,0.8)'; use(ctx, F.src); ctx.fillText(l.s, 48, y + j * 24); ctx.restore();
      });
      y += lines.length * 24 + 14;
    });
    ctx.globalAlpha = 0.85; ctx.fillStyle = C.ivory; use(ctx, F.brand); ctx.fillText('Daily Curiosity', L.brand.x, L.brand.y); ctx.globalAlpha = 1;
  }

  var SCENES = [
    { id: 'cover', at: -1, fn: cover, bg: null },
    { id: 'p1', at: TL.turns.p1, fn: p1 },
    { id: 'p2', at: TL.turns.p2, fn: p2 },
    { id: 'p3', at: TL.turns.p3, fn: p3 },
    { id: 'end', at: TL.turns.end, fn: endCard }
  ].filter(function (sc) { return sc.at !== undefined; });

  function captions(ctx, S, t) {
    FIGON = false; ST(ctx, S);
    for (var i = 0; i < TL.beats.length; i++) {
      var b = TL.beats[i]; if (t < b.a || t >= b.b) continue;
      var al = Math.min(P(t, b.a, b.a + 0.2), 1 - P(t, b.b - 0.15, b.b)); if (al <= 0) return;
      var ci = 0; for (var j = 0; j < b.chunks.length; j++) if (t >= b.chunks[j].a) ci = j;
      var c = L.caps[i][ci];
      ctx.globalAlpha = al; ctx.fillStyle = 'rgba(31,30,26,0.9)';
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(52, c.top, 400, c.h, 6); else ctx.rect(52, c.top, 400, c.h); ctx.fill();
      ctx.fillStyle = C.ivory; use(ctx, F.cap);
      c.lines.forEach(function (l, k) { ctx.fillText(l.s, 252 - l.w / 2, c.base0 + k * c.lh); });
      ctx.globalAlpha = 1; return;
    }
  }

  // Draw frame t. S = canvas pixels per design px (2 for 1080x1920). grain: canvas at the same size, or null.
  function draw(ctx, t, S, grain) {
    FIGON = false;
    ST(ctx, S);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    var k = 0;
    for (var i = 1; i < SCENES.length; i++) if (t >= SCENES[i].at) k = i;
    var out = k > 0 ? P(t, SCENES[k].at, SCENES[k].at + TURN) : 1;
    SCENES[k].fn(ctx, S, t);
    if (out < 1) {
      // page-turn: the old page slides off to the left with a soft shadow
      var dx = -ease(out) * 540;
      ctx.save();
      ctx.setTransform(S, 0, 0, S, dx * S, 0);
      if (out > 0) { ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowOffsetX = 20 * S; ctx.shadowBlur = 40 * S; }
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 540, 960);
      ctx.restore();
      ctx.save(); OX = dx;
      try { SCENES[k - 1].fn(ctx, S, t); } finally { OX = 0; }
      ctx.restore();
    }
    captions(ctx, S, t);
    ctx.letterSpacing = '0px';
    if (grain) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.22; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(grain, 0, 0); ctx.restore();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    }
  }

  return { C: C, CARD: CARD, TL: TL, F: F, layout: layout, draw: draw };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = SHORT;
