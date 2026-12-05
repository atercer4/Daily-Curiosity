// Daily Curiosity Shorts engine, Style C, silent animatic, for any card in the canonical card JSON format.
// build(card, opts) returns the same interface as the hand-made shadow-puppetry scene files:
// { C, CARD, TL, F, layout(ctx), draw(ctx, t, S, grain), pages, flags }.
// Every caption is one whole sentence copied from the card's hook, core or deep text.
// Drawn on a 2D canvas in the 540x960 design space, rendered at scale S (2 for 1080x1920).
var DCENGINE = (function () {
  // Category accents sampled from the site's category pills (owner screenshot, 2026-11-29).
  // Cover shades: Arts keeps the pair already used on the shadow-puppetry Short; the others are
  // the accent scaled to about 55% (centre) and 40% (edge), the ratio render.html uses for its plum cover.
  // Hand-drawn scenes per card, keyed by card id then page key (core0, core1, deep0...). Each entry is a
  // function(H) returning { steps, labels, anim }. Registered by drawings.js with DCENGINE.register.
  var DRAWN = {};
  var CAT = {
    'Arts & Culture': { accent: '#9A3E24', cov1: '#571812', cov2: '#3E150D' },
    'History & Society': { accent: '#64466A', cov1: '#37273A', cov2: '#281C2A' },
    'Science & Nature': { accent: '#4C6B50', cov1: '#2A3B2C', cov2: '#1E2B20' },
    'Engineering & Technology': { accent: '#3E5F8A', cov1: '#22344C', cov2: '#192637' }
  };
  var BASE = { ivory: '#F9F5E8', ink: '#1F1E1A', gold: '#B8893D', cgold: '#E2B867', wood: '#E9DABA', muted: 'rgba(31,30,26,0.55)' };
  var WPS = 2.6, PAD = 0.35, TURN = 0.7;
  var ORDER = ['id', 'category', 'title', 'question', 'tease', 'hook', 'core', 'deep', 'sources', 'visual', 'recall'];

  var clamp = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, x)); };
  var P = function (t, a, b) { return b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a)); };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var EP = function (t, a, b) { return ease(P(t, a, b)); };

  // ---- card text ------------------------------------------------------------------
  // The canonical string the register's Draft Hash is taken over (sha256 of this, as UTF-8).
  function canonical(card) {
    var o = {};
    ORDER.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(card, k)) o[k] = card[k]; });
    return JSON.stringify(o);
  }
  var ABBR = /(?:^|\s)(?:e\.g|i\.e|etc|vs|Mr|Mrs|Ms|Dr|St|Mt|No|c|ca|approx|U\.S|U\.K|[A-Z])\.$/;
  // Split a paragraph into sentences. Returns null if the pieces don't join back to the exact text.
  function sentences(text) {
    var out = [], start = 0, re = /([.!?])(["”’)\]]*)(\s+)(?=["“‘(\[]?[A-Z0-9])/g, m;
    while ((m = re.exec(text))) {
      var end = m.index + m[1].length + m[2].length;
      var piece = text.slice(start, end);
      if (m[1] === '.' && ABBR.test(text.slice(start, m.index + 1))) continue;
      out.push(piece); start = end + m[3].length;
    }
    out.push(text.slice(start));
    out = out.filter(function (s) { return s.length; });
    return out.join(' ') === text ? out : null;
  }
  // All caption units of a card, in card order: hook, core[0..], deep[0..].
  function units(card) {
    var u = [], problems = [];
    var add = function (sec, label, text) {
      if (typeof text !== 'string' || !text.trim()) return;
      var ss = sentences(text);
      if (!ss) { problems.push(label + ' could not be split cleanly, so it is one caption'); ss = [text]; }
      ss.forEach(function (s, i) { u.push({ id: sec + '.' + i, sec: sec, label: label, n: i + 1, text: s, words: s.split(/\s+/).length }); });
    };
    add('hook', 'Hook', card.hook);
    (card.core || []).forEach(function (p, i) { add('core' + i, 'Core ' + (i + 1), p); });
    (card.deep || []).forEach(function (p, i) { add('deep' + i, 'Deep ' + (i + 1), p); });
    return { list: u, problems: problems };
  }
  function estDuration(us) {
    if (!us.length) return 0;
    var t = 3.9, prev = null;
    us.forEach(function (b, i) {
      var pg = pageKey(b.sec);
      if (i > 0 && pg !== prev) t += TURN + 0.2;
      prev = pg; t += PAD + b.words / WPS;
    });
    return Math.ceil((t + TURN + 3.3) * 30) / 30;
  }
  function pageKey(sec) { return sec === 'hook' ? 'core0' : sec; }
  // Default selection for a cut: long = 60 to 75 s (process doc v1.0), short = 30 to 45 s.
  function defaults(card, cut) {
    // a prefix of the card in reading order: hook, core, then deep (long cut) or hook, core (short cut)
    var all = units(card).list, sel = [];
    var lo = cut === 'long' ? 60 : 30, hi = cut === 'long' ? 75 : 45;
    var order = cut === 'long' ? all : all.filter(function (u) { return u.sec === 'hook' || /^core/.test(u.sec); });
    for (var i = 0; i < order.length; i++) {
      var next = sel.concat([order[i]]);
      if (estDuration(next) <= hi || estDuration(sel) < lo || order[i].sec === 'hook') sel = next; else break;
    }
    return sel.map(function (u) { return u.id; });
  }
  function parseQuestion(q) {
    var words = [], key = [], inKey = false;
    String(q || '').split(/\s+/).forEach(function (w) {
      if (!w) return;
      var k = inKey || w.indexOf('{') >= 0;
      if (w.indexOf('{') >= 0) inKey = true;
      if (w.indexOf('}') >= 0) inKey = false;
      var clean = w.replace(/[{}]/g, '');
      if (k) key.push(clean);
      words.push({ w: clean, key: k });
    });
    return { text: words.map(function (w) { return w.w; }).join(' '), words: words, key: key.join(' ').replace(/[?.!,;:]+$/, '') };
  }
  function visualKind(card) {
    var v = card.visual;
    if (!v || typeof v !== 'object') return null;
    if (v.type === 'plate' && Array.isArray(v.shapes) && v.viewBox) return 'plate';
    if (v.type === 'bars' && Array.isArray(v.items) && v.items.length) return 'bars';
    if (v.type === 'mirror' && Array.isArray(v.items) && v.items.length >= 2) return 'mirror';
    return null;
  }
  function firstSentenceIfScale(caption) {
    if (typeof caption !== 'string') return '';
    var ss = sentences(caption) || [caption];
    return /scale|simplified/i.test(ss[0]) ? ss[0] : '';
  }

  // ---- geometry -------------------------------------------------------------------
  // Parse an absolute SVG path (M L H V C Q A Z) into polylines with lengths.
  function shape(d) {
    var tok = String(d).match(/[MLHVCQAZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [], i = 0, subs = [], cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = '';
    var num = function () { return parseFloat(tok[i++]); };
    while (i < tok.length) {
      if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++].toUpperCase();
      if (cmd === 'M') { x = num(); y = num(); sx = x; sy = y; cur = { pts: [[x, y]], closed: false }; subs.push(cur); cmd = 'L'; }
      else if (!cur) { i++; }
      else if (cmd === 'L') { x = num(); y = num(); cur.pts.push([x, y]); }
      else if (cmd === 'H') { x = num(); cur.pts.push([x, y]); }
      else if (cmd === 'V') { y = num(); cur.pts.push([x, y]); }
      else if (cmd === 'C') {
        var x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
        for (var k = 1; k <= 16; k++) { var u = k / 16, v = 1 - u; cur.pts.push([v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]); }
        x = x3; y = y3;
      } else if (cmd === 'Q') {
        var qx = num(), qy = num(), ex = num(), ey = num();
        for (var q = 1; q <= 16; q++) { var w = q / 16, z = 1 - w; cur.pts.push([z * z * x + 2 * z * w * qx + w * w * ex, z * z * y + 2 * z * w * qy + w * w * ey]); }
        x = ex; y = ey;
      } else if (cmd === 'A') {
        var rx = Math.abs(num()), ry = Math.abs(num()), phi = num() * Math.PI / 180, fa = num(), fs = num(), ax = num(), ay = num();
        arcPts(cur.pts, x, y, rx, ry, phi, fa, fs, ax, ay); x = ax; y = ay;
      } else if (cmd === 'Z') { cur.pts.push([sx, sy]); cur.closed = true; x = sx; y = sy; cmd = ''; }
      else i++;
    }
    var len = 0;
    subs.forEach(function (s) { s.len = 0; for (var j = 1; j < s.pts.length; j++) s.len += Math.hypot(s.pts[j][0] - s.pts[j - 1][0], s.pts[j][1] - s.pts[j - 1][1]); len += s.len; });
    return { subs: subs, len: len };
  }
  // SVG arc (endpoint form) to points, per the SVG implementation notes.
  function arcPts(out, x1, y1, rx, ry, phi, fa, fs, x2, y2) {
    if (!rx || !ry) { out.push([x2, y2]); return; }
    var c = Math.cos(phi), s = Math.sin(phi);
    var dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, xp = c * dx + s * dy, yp = -s * dx + c * dy;
    var lam = xp * xp / (rx * rx) + yp * yp / (ry * ry);
    if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    var num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp, den = rx * rx * yp * yp + ry * ry * xp * xp;
    var co = Math.sqrt(Math.max(0, num / den)) * (fa === fs ? -1 : 1);
    var cxp = co * rx * yp / ry, cyp = -co * ry * xp / rx;
    var cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2;
    var ang = function (ux, uy, vx, vy) { var a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy); return a; };
    var t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry), dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
    if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
    var n = Math.max(8, Math.ceil(Math.abs(dt) / (Math.PI / 24)));
    for (var k = 1; k <= n; k++) { var a = t1 + dt * k / n; out.push([cx + rx * Math.cos(a) * c - ry * Math.sin(a) * s, cy + rx * Math.cos(a) * s + ry * Math.sin(a) * c]); }
  }
  function circle(cx, cy, r) { return shape('M' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx + r) + ' ' + cy + ' Z'); }
  function rectS(x, y, w, h) { return shape('M' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z'); }
  function lineS(x1, y1, x2, y2) { return shape('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2); }
  function polyS(pts, close) {
    var p = String(pts).trim().split(/[\s,]+/).map(parseFloat), d = '';
    for (var i = 0; i + 1 < p.length; i += 2) d += (i ? ' L' : 'M') + p[i] + ' ' + p[i + 1];
    return shape(d + (close ? ' Z' : ''));
  }
  function trace(ctx, sh) { ctx.beginPath(); sh.subs.forEach(function (s) { s.pts.forEach(function (p, j) { if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); if (s.closed) ctx.closePath(); }); }
  function strokeOn(ctx, sh, p, lw, col, dash) {
    if (p <= 0) return;
    ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = dash ? 'butt' : 'round';
    ctx.setLineDash(dash || []);
    if (p >= 1) { trace(ctx, sh); ctx.stroke(); ctx.setLineDash([]); return; }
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
    ctx.stroke(); ctx.setLineDash([]);
  }
  function bbox(sh) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    sh.subs.forEach(function (s) { s.pts.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }); });
    return [x0, y0, x1 - x0, y1 - y0];
  }
  // ink flood: fill revealed by a wipe from the top
  function fillWipe(ctx, sh, p, col) {
    if (p <= 0) return;
    var b = bbox(sh);
    ctx.save();
    if (p < 1) { ctx.beginPath(); ctx.rect(b[0] - 2, b[1] - 2, b[2] + 4, (b[3] + 4) * p); ctx.clip(); }
    ctx.fillStyle = col; trace(ctx, sh); ctx.fill();
    ctx.restore();
  }
  // carve: grows from a point
  function carve(ctx, p, ox, oy, fn) { if (p <= 0) return; ctx.save(); ctx.translate(ox, oy); ctx.scale(p, p); ctx.translate(-ox, -oy); fn(); ctx.restore(); }

  // ---- build ----------------------------------------------------------------------
  function build(card, opts) {
    opts = opts || {};
    var cat = CAT[card.category] || null;
    var C = {};
    for (var k in BASE) C[k] = BASE[k];
    var th = cat || { accent: '#6E4A73', cov1: '#3A2840', cov2: '#2B1D2E' };
    C.accent = th.accent; C.cov1 = th.cov1; C.cov2 = th.cov2;
    var Q = parseQuestion(card.question);
    var CARD = {
      id: String(card.id || 'card').replace(/[^a-z0-9-]/gi, '-').toLowerCase(),
      kicker: String(card.category || '').toUpperCase(), category: String(card.category || '').toUpperCase(),
      question: Q.text, key: Q.key,
      sources: (card.sources || []).map(function (s) { return typeof s === 'string' ? s : String(s.label || s.url || ''); }).filter(Boolean)
    };
    var U = units(card);
    var sel = opts.select || defaults(card, opts.cut || 'long');
    var beatsU = U.list.filter(function (u) { return sel.indexOf(u.id) >= 0; });
    var vk = visualKind(card);
    var flags = [];
    if (!cat) flags.push('The category "' + card.category + '" has no site colour here, so the page used render.html’s plum.');
    U.problems.forEach(function (p) { flags.push(p + '.'); });

    // pages: hook shares the first core page; then one page per paragraph
    var PAGES = [];
    beatsU.forEach(function (u) {
      var key = pageKey(u.sec), last = PAGES[PAGES.length - 1];
      if (!last || last.key !== key) PAGES.push({ key: key, units: [] });
      PAGES[PAGES.length - 1].units.push(u);
    });
    function sceneTitleFor(key, tp) {
      var reg = DRAWN[card.id];
      if (!reg) return '';
      if (tp === 'drawn') { var sp = reg[key](HELP, C) || {}; return typeof sp.title === 'string' ? sp.title : ''; }
      if (tp === 'visual' && reg.titles && typeof reg.titles[key] === 'string') return reg.titles[key];
      return '';
    }
    var phraseN = 0, LATER = ['A closer look', 'Looking again', 'One more detail', 'Another angle', 'In practice'];
    PAGES.forEach(function (pg, i) {
      var hasDrawn = typeof sceneFn(card.id, pg.key) === 'function';
      var tplDefault = hasDrawn ? 'drawn' : vk ? (i === 0 ? 'visual' : (i % 2 ? 'emblem' : 'phrase')) : (i % 2 ? 'emblem' : 'phrase');
      var tp = (opts.figs && opts.figs[pg.key]) || tplDefault;
      if (tp === 'visual' && !vk) tp = 'phrase';
      if (tp === 'drawn' && !hasDrawn) tp = vk && i === 0 ? 'visual' : (i % 2 ? 'emblem' : 'phrase');
      pg.hasDrawn = hasDrawn;
      pg.tpl = tp;
      pg.phraseN = tp === 'phrase' ? phraseN++ : -1;
      // Each figure's title names what that figure shows. Titles are written next to each scene in drawings.js
      // (spec.title for a drawn page, the card's 'titles' entry for a page that shows the card's own visual).
      // A page with neither (a new card, or an extra page) falls back to the card's title on page 1 and to
      // plain framing words after that, never to a cut-down piece of the question.
      var sceneTitle = sceneTitleFor(pg.key, tp);
      pg.titleSource = sceneTitle ? 'scene' : i === 0 ? 'card' : 'framing';
      var defTitle = 'Fig. ' + (i + 1) + ' — ' + (sceneTitle || (i === 0 ? String(card.title || '') : LATER[(i - 1) % LATER.length]));
      pg.title = (opts.titles && typeof opts.titles[pg.key] === 'string') ? opts.titles[pg.key] : defTitle;
      pg.defTitle = defTitle;
    });

    // ---- timeline ----
    // Rough reading timing by default. opts.starts {beatId: seconds} pins a caption's start (to line it up
    // with a voiceover); unpinned captions follow on at reading speed. Each caption then runs until the next
    // one starts (or until its page turns). opts.minDuration holds the end card longer, e.g. for a long voiceover.
    var TL = { beats: [], pages: PAGES, turns: [] };
    (function () {
      var starts = opts.starts || {}, GAP = TURN + 0.2, MIN = 0.5;
      var t = 3.9, prevA = null, prevPage = -1;
      PAGES.forEach(function (pg, i) {
        pg.units.forEach(function (u, j) {
          var d = PAD + u.words / WPS, newPage = j === 0;
          var lo = prevA === null ? 3.9 : prevA + MIN + (newPage ? GAP : 0);
          var nat = j === 0 && i > 0 ? t + GAP : t;
          var pin = typeof starts[u.id] === 'number' && isFinite(starts[u.id]);
          var a = Math.max(lo, pin ? starts[u.id] : nat);
          TL.beats.push({ scene: i, text: u.text, words: u.words, a: a, b: a + d, id: u.id, pinned: pin, natural: d });
          if (newPage) { pg.a = a; pg.at = i === 0 ? 3.0 : a - GAP; }
          t = a + d; prevA = a; prevPage = i;
        });
      });
      // close each caption at the next one's start (or its page turn), never past its own page
      TL.beats.forEach(function (b, k) {
        var n = TL.beats[k + 1];
        if (!n) return;
        var limit = n.scene !== b.scene ? PAGES[n.scene].at : n.a;
        b.b = Math.max(b.a + 0.4, b.b > limit || Object.keys(starts).length ? limit : b.b);
      });
      PAGES.forEach(function (pg) { var bs = TL.beats.filter(function (b) { return b.scene === PAGES.indexOf(pg); }); pg.b = bs.length ? bs[bs.length - 1].b : pg.a; });
      TL.end = TL.beats.length ? TL.beats[TL.beats.length - 1].b : 3.0;
      var dur = TL.end + TURN + 3.3;
      if (typeof opts.minDuration === 'number' && isFinite(opts.minDuration)) dur = Math.max(dur, opts.minDuration);
      TL.duration = Math.ceil(dur * 30) / 30;
      TL.words = TL.beats.reduce(function (s, b) { return s + b.words; }, 0);
    })();

    // ---- fonts ----
    var F = {
      kicker: { font: '600 15px "Source Sans 3"', ls: 2.7 },
      q: { font: 'italic 400 44px "Playfair Display"', ls: 0, size: 44 },
      brand: { font: '700 18px "Playfair Display"', ls: 0.72 },
      mast: { font: '600 13px "Source Sans 3"', ls: 13 * 0.16 },
      fig: { font: 'italic 400 30px "Playfair Display"', ls: 0 },
      lcap: { font: '600 14px "Source Sans 3"', ls: 14 * 0.12 },
      lit: { font: 'italic 400 24px "Playfair Display"', ls: 0 },
      cap: { font: '600 27px "Source Sans 3"', ls: 0 },
      note: { font: 'italic 400 15px "Playfair Display"', ls: 0 },
      src: { font: '600 21px "Source Sans 3"', ls: 0 },
      big: { font: 'italic 400 56px "Playfair Display"', ls: 0 },
      qs: { font: 'italic 400 24px "Playfair Display"', ls: 0 },
      glyph: { font: '700 150px "Playfair Display"', ls: 0 }
    };
    function use(ctx, f) { ctx.font = f.font; ctx.letterSpacing = (f.ls || 0) + 'px'; }
    function met(ctx, f) { use(ctx, f); var m = ctx.measureText('Hg'); return { asc: m.fontBoundingBoxAscent || 0.8 * parseFloat(/(\d+)px/.exec(f.font)[1]), desc: m.fontBoundingBoxDescent || 0.25 * parseFloat(/(\d+)px/.exec(f.font)[1]) }; }
    function wrap(ctx, f, text, maxW) {
      use(ctx, f);
      var words = String(text).split(' '), lines = [], cur = '';
      words.forEach(function (w) {
        var tryS = cur ? cur + ' ' + w : w;
        if (cur && ctx.measureText(tryS).width > maxW) { lines.push(cur); cur = w; } else cur = tryS;
      });
      if (cur) lines.push(cur);
      return lines.map(function (s) { return { s: s, w: ctx.measureText(s).width }; });
    }
    function fontAt(f, size) { return { font: f.font.replace(/\d+px/, size + 'px'), ls: f.ls * size / parseFloat(/(\d+)px/.exec(f.font)[1]) }; }

    var L = null;
    function layout(ctx) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      L = {};
      var m = met(ctx, F.kicker); L.kicker = { x: 48, y: 300 + m.asc };
      // cover question, shrunk if it would run past 5 lines
      var qf = F.q, size = 44, words, lh, base;
      for (; size >= 32; size -= 4) {
        qf = fontAt(F.q, size); m = met(ctx, qf); lh = size * 1.18; base = 340 + (lh - (m.asc + m.desc)) / 2 + m.asc;
        use(ctx, qf);
        var sp = ctx.measureText(' ').width, x = 0, line = 0;
        words = Q.words.map(function (w) {
          var ww = ctx.measureText(w.w).width;
          if (x > 0 && x + ww > 444) { line++; x = 0; }
          var o = { w: w.w, x: 48 + x, y: base + line * lh, ww: ww, key: w.key }; x += ww + sp; return o;
        });
        if (line < 5) break;
      }
      L.qf = qf; L.words = words; L.under = [];
      words.forEach(function (w) {
        if (!w.key) return;
        var ww = w.ww; use(ctx, qf); var trimmed = w.w.replace(/[?.!,;:]+$/, ''); if (trimmed !== w.w) ww = ctx.measureText(trimmed).width;
        var last = L.under[L.under.length - 1];
        if (last && last.y === w.y + 9) last.x2 = w.x + ww; else L.under.push({ x1: w.x, x2: w.x + ww, y: w.y + 9 });
      });
      m = met(ctx, F.brand); L.brand = { x: 48, y: 870 - m.desc };
      // masthead, shrunk to fit one line
      var mf = F.mast, fn = 'FIELD NOTES · ' + CARD.category;
      for (var ms = 13; ms >= 10; ms -= 0.5) {
        mf = fontAt(F.mast, ms); use(ctx, mf);
        var w1 = ctx.measureText('DAILY CURIOSITY').width, w2 = ctx.measureText(fn).width;
        if (w1 + w2 + 20 <= 468) break;
      }
      m = met(ctx, mf); L.mf = mf; L.mast = { y: 58 + m.asc, rule: 58 + m.asc + m.desc + 10, fn: fn };
      use(ctx, mf); L.mast.fnw = ctx.measureText(fn).width;
      // figure titles, shrunk to fit
      L.figs = PAGES.map(function (pg) {
        var f = F.fig;
        for (var s = 30; s >= 18; s -= 1) { f = fontAt(F.fig, s); use(ctx, f); if (ctx.measureText(pg.title).width <= 468) break; }
        var mm = met(ctx, f); use(ctx, f);
        return { f: f, y: 110 + mm.asc, w: ctx.measureText(pg.title).width };
      });
      // captions: box left/right 32, padding 16/18, bottom 120, 27px/1.25, centred
      var cm = met(ctx, F.cap), clh = 27 * 1.25;
      L.caps = TL.beats.map(function (b) {
        var lines = wrap(ctx, F.cap, b.text, 540 - 64 - 36);
        var h = lines.length * clh + 32, top = 840 - h;
        return { lines: lines, top: top, h: h, base0: top + 16 + (clh - (cm.asc + cm.desc)) / 2 + cm.asc, lh: clh };
      });
      L.srcLines = CARD.sources.map(function (s) { return wrap(ctx, F.src, s, 420); });
      L.pageLayouts = PAGES.map(function (pg) { return layoutFig(ctx, pg); });
      ctx.restore();
      return L;
    }

    // ---- figure templates ------------------------------------------------------------
    var AREA = { x: 36, y: 150, w: 468, h: 470 };
    function layoutFig(ctx, pg) {
      if (pg.tpl === 'drawn') return layoutDrawn(ctx, pg);
      if (pg.tpl === 'visual') return vk === 'plate' ? layoutPlate(ctx) : vk === 'bars' ? layoutBars(ctx) : layoutMirror(ctx);
      if (pg.tpl === 'emblem') return { emblem: emblemShapes(card.category) };
      return layoutPhrase(ctx, pg);
    }
    function labelBoxes(ctx, labs, cs, ns) {
      var cf = fontAt(F.lcap, cs), nf = fontAt(F.lit, ns), cmm = met(ctx, cf), nmm = met(ctx, nf);
      return labs.map(function (l) {
        var f = l.note ? nf : cf, mm = l.note ? nmm : cmm, s = l.note ? l.text : l.text.toUpperCase();
        use(ctx, f); var w = ctx.measureText(s).width;
        var x = l.anchor === 'end' ? l.x - w : l.anchor === 'middle' ? l.x - w / 2 : l.x;
        return { s: s, f: f, note: l.note, x: x, y: l.y, w: w, top: l.y - mm.asc, bot: l.y + mm.desc };
      });
    }
    function overlaps(bs) {
      for (var i = 0; i < bs.length; i++) {
        var a = bs[i];
        if (a.x < 24 || a.x + a.w > 516) return true;
        for (var j = i + 1; j < bs.length; j++) {
          var b = bs[j];
          if (a.x < b.x + b.w + 6 && b.x < a.x + a.w + 6 && a.top < b.bot && b.top < a.bot) return true;
        }
      }
      return false;
    }
    function layoutPlate(ctx) {
      var v = card.visual, vb = String(v.viewBox).split(/[\s,]+/).map(parseFloat);
      var s = Math.min(AREA.w / vb[2], AREA.h / vb[3]), ox = AREA.x + (AREA.w - vb[2] * s) / 2 - vb[0] * s, oy = AREA.y + Math.max(0, (AREA.h - 40 - vb[3] * s) / 2) - vb[1] * s;
      var X = function (x) { return ox + x * s; }, Y = function (y) { return oy + y * s; };
      var shapes = [];
      v.shapes.forEach(function (sp) {
        var sh = null;
        if (sp.el === 'rect') sh = rectS(X(sp.x), Y(sp.y), sp.width * s, sp.height * s);
        else if (sp.el === 'circle') sh = circle(X(sp.cx), Y(sp.cy), sp.r * s);
        else if (sp.el === 'line') sh = lineS(X(sp.x1), Y(sp.y1), X(sp.x2), Y(sp.y2));
        else if (sp.el === 'polyline' || sp.el === 'polygon') {
          var p = String(sp.points).trim().split(/[\s,]+/).map(parseFloat), q = [];
          for (var i = 0; i + 1 < p.length; i += 2) q.push(X(p[i]), Y(p[i + 1]));
          sh = polyS(q.join(' '), sp.el === 'polygon');
        } else if (sp.el === 'path') {
          var raw = shape(sp.d);
          raw.subs.forEach(function (sub) { sub.pts = sub.pts.map(function (pt) { return [X(pt[0]), Y(pt[1])]; }); });
          var len = 0; raw.subs.forEach(function (sub) { sub.len = 0; for (var j = 1; j < sub.pts.length; j++) sub.len += Math.hypot(sub.pts[j][0] - sub.pts[j - 1][0], sub.pts[j][1] - sub.pts[j - 1][1]); len += sub.len; });
          raw.len = len; sh = raw;
        }
        if (!sh || !sh.subs.length) return;
        var tone = sp.tone === 'accent' ? C.accent : sp.tone === 'muted' ? C.muted : C.ink;
        shapes.push({ sh: sh, col: tone, lw: sp.tone === 'muted' ? 3 : 4, fill: !!sp.fill, dash: sp.dash ? [8, 7] : null });
      });
      var labs = (v.labels || []).filter(function (l) { return typeof l.text === 'string'; }).map(function (l) { return { x: X(l.x), y: Y(l.y), text: l.text, note: !!l.note, anchor: l.anchor }; });
      var best = null;
      [[14, 22], [14, 20], [13, 18], [13, 17], [12, 16], [12, 15], [11, 14]].some(function (z) { best = labelBoxes(ctx, labs, z[0], z[1]); return !overlaps(best); });
      var note = firstSentenceIfScale(v.caption);
      return { shapes: shapes, labels: best || [], note: note, noteY: Math.min(Y(vb[1] + vb[3]) + 34, 660) };
    }
    function layoutBars(ctx) {
      var v = card.visual, items = v.items.slice(0, 5), max = +v.max || Math.max.apply(null, items.map(function (it) { return +it.value || 0; })) || 1;
      var x0 = 48, wMax = 444, y = 210, rows = [];
      items.forEach(function (it) {
        var w = clamp((+it.value || 0) / max) * wMax;
        rows.push({ lab: String(it.label || ''), det: String(it.detail || ''), bar: rectS(x0, y + 44, Math.max(w, 2), 34), y: y });
        y += 120;
      });
      return { rows: rows, note: firstSentenceIfScale(v.caption) || '', noteY: y + 10 };
    }
    function layoutMirror(ctx) {
      var v = card.visual;
      return { panels: [0, 1].map(function (i) { var it = v.items[i]; return { lab: String(it.label || ''), det: String(it.detail || ''), x: 48 + i * 234, box: rectS(48 + i * 234 + 6, 250, 198, 250), mirror: i === 0 }; }) };
    }
    // First use: the cover question small, its key phrase large. Later uses: the card's tease small,
    // its title large, so a second phrase page doesn't repeat the first. All of it is approved card text.
    function layoutPhrase(ctx, pg) {
      var later = pg && pg.phraseN > 0;
      var bigText = later ? String(card.title || Q.key || '') : (Q.key || String(card.title || ''));
      var smallText = later ? String(card.tease || Q.text) : Q.text;
      var lines = wrap(ctx, F.big, bigText, 380), size = 56;
      while (lines.length > 3 && size > 36) { size -= 6; lines = wrap(ctx, fontAt(F.big, size), bigText, 380); }
      var bf = fontAt(F.big, size), qs = 24, qf = F.qs, qlines = wrap(ctx, qf, smallText, 360);
      var bm = met(ctx, bf), lh = size * 1.15;
      var tot = function () { return qlines.length * qs * 1.33 + 30 + lines.length * lh; };
      while (tot() > 330 && qs > 17) { qs -= 1; qf = fontAt(F.qs, qs); qlines = wrap(ctx, qf, smallText, 360); }
      var top = 380 - tot() / 2;
      return { bf: bf, lines: lines, qlines: qlines, qf: qf, qlh: qs * 1.33, top: top, lh: lh, asc: bm.asc, frame: rectS(72, 196, 396, 380), later: later };
    }

    // Hand-drawn scene for this card and page (drawings.js). Coordinates are in the 540x960 design space;
    // the drawing area is x 36-504, y 150-650 (captions start below about 670).
    var TONES = { ink: 'ink', accent: 'accent', muted: 'muted', gold: 'gold', wood: 'wood', ivory: 'ivory', cgold: 'cgold' };
    function tone(n) { return n && C[TONES[n] || ''] ? C[TONES[n]] : (typeof n === 'string' && /^#|^rgba?\(/.test(n) ? n : C.ink); }
    function layoutDrawn(ctx, pg) {
      var spec = DRAWN[card.id][pg.key](HELP, C) || {};
      var steps = [];
      (spec.steps || []).forEach(function (st) {
        var list = Array.isArray(st.sh) ? st.sh : [st.sh];
        list.forEach(function (sh, j) {
          if (typeof sh === 'string') sh = shape(sh);
          if (!sh || !sh.subs || !sh.subs.length) return;
          steps.push({ sh: sh, col: tone(st.tone || 'ink'), lw: st.lw === undefined ? 4 : st.lw, fill: st.fill ? tone(st.fill === true ? st.tone : st.fill) : null,
            alpha: st.alpha === undefined ? 1 : st.alpha, fillAlpha: st.fillAlpha, dash: st.dash ? (Array.isArray(st.dash) ? st.dash : [8, 7]) : null, at: st.at, dur: st.dur, tf: st.tf, fade: st.fade, noStroke: !!st.noStroke, grp: steps.length && j ? steps[steps.length - 1].grp : steps.length });
        });
      });
      var labs = (spec.labels || []).map(function (l) { return { x: l.x, y: l.y, text: String(l.text), note: !!l.note, anchor: l.anchor, at: l.at, tone: l.tone }; });
      var best = null;
      [[14, 22], [14, 20], [13, 18], [13, 17], [12, 16], [12, 15], [11, 14]].some(function (z) { best = labelBoxes(ctx, labs, z[0], z[1]); return !overlaps(best); });
      (best || []).forEach(function (b, k) { b.at = labs[k].at; b.tone = labs[k].tone; });
      return { drawn: true, steps: steps, labels: best || [], anim: spec.anim || null, under: spec.under || null };
    }

    // decorative category motifs (no facts, no words)
    function emblemShapes(category) {
      var S = [];
      var add = function (sh, kind, lw) { S.push({ sh: sh, kind: kind || 'ink', lw: lw || 4 }); };
      if (category === 'Science & Nature') {
        add(circle(250, 360, 120), 'ink', 4); add(circle(250, 360, 104), 'muted', 1.4);
        add(shape('M335 445 L420 530'), 'ink', 10);
        add(shape('M190 420 C190 330 250 280 320 290 C320 360 270 420 190 420 Z'), 'accent', 4);
        add(shape('M190 420 C230 380 270 340 312 298'), 'ink', 3);
        [[220, 388, 214, 352], [244, 364, 242, 326], [268, 340, 270, 306], [230, 378, 266, 380], [256, 352, 292, 352]].forEach(function (v) { add(lineS(v[0], v[1], v[2], v[3]), 'ink', 1.4); });
      } else if (category === 'Engineering & Technology') {
        for (var gx = 84; gx <= 456; gx += 31) add(lineS(gx, 200, gx, 560), 'muted', 1.4);
        for (var gy = 200; gy <= 560; gy += 30) add(lineS(72, gy, 468, gy), 'muted', 1.4);
        var d = '', n = 12, R = 122, r = 100;
        for (var i = 0; i < n; i++) {
          var a0 = i / n * 2 * Math.PI, a1 = a0 + 0.12, a2 = a0 + 0.30, a3 = a0 + 0.42, a4 = (i + 1) / n * 2 * Math.PI;
          var pt = function (a, rr) { return (270 + rr * Math.cos(a)).toFixed(1) + ' ' + (380 + rr * Math.sin(a)).toFixed(1); };
          d += (i ? ' L' : 'M') + pt(a0, r) + ' L' + pt(a1, R) + ' L' + pt(a2, R) + ' L' + pt(a3, r) + ' L' + pt(a4, r);
        }
        add(shape(d + ' Z'), 'ink', 4); add(circle(270, 380, 34), 'accent', 4); add(circle(270, 380, 64), 'ink', 3);
        add(shape('M120 540 A170 170 0 0 1 150 260'), 'accent', 3);
      } else if (category === 'History & Society') {
        add(shape('M120 230 L420 230 L420 540 L120 540 Z'), 'ink', 4);
        add(circle(120, 250, 20), 'ink', 4); add(circle(420, 520, 20), 'ink', 4);
        for (var ly = 280; ly <= 470; ly += 30) add(lineS(160, ly, ly % 60 ? 330 : 380, ly), 'muted', 3);
        add(circle(350, 470, 34), 'accent', 4); add(circle(350, 470, 22), 'accent', 1.4);
      } else {
        add(rectS(130, 210, 280, 300), 'ink', 4); add(rectS(150, 230, 240, 260), 'ink', 1.4);
        add(shape('M170 440 C220 360 270 470 320 380 C340 345 360 330 372 326'), 'accent', 6);
        add(circle(320, 290, 22), 'accent', 3);
        add(shape('M190 510 L160 590 M350 510 L380 590 M270 510 L270 590'), 'ink', 4);
      }
      return S;
    }

    // ---- scenes ----------------------------------------------------------------------
    var OX = 0;
    function ST(ctx, S) { ctx.setTransform(S, 0, 0, S, OX * S, 0); }
    function writeIn(ctx, f, text, x, y, p, col, w) {
      if (p <= 0) return;
      use(ctx, f); if (w === undefined) w = ctx.measureText(text).width;
      ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 80, (w + 20) * p + 20, 120); ctx.clip();
      ctx.fillStyle = col; ctx.fillText(text, x, y); ctx.restore();
    }
    function pageBg(ctx, S, i, t) {
      ST(ctx, S);
      ctx.fillStyle = C.ivory; ctx.fillRect(0, 0, 540, 960);
      ctx.fillStyle = C.accent; use(ctx, L.mf); ctx.textAlign = 'left';
      ctx.fillText('DAILY CURIOSITY', 36, L.mast.y);
      ctx.fillText(L.mast.fn, 504 - L.mast.fnw + L.mf.ls, L.mast.y);
      ctx.fillStyle = 'rgba(31,30,26,0.2)'; ctx.fillRect(36, L.mast.rule, 468, 1);
      var fg = L.figs[i], pg = PAGES[i];
      writeIn(ctx, fg.f, pg.title, 36, fg.y, EP(t, pg.at + 0.6, pg.at + 1.3), C.ink, fg.w);
    }
    function figure(ctx, S, i, t) {
      var pg = PAGES[i], lay = L.pageLayouts[i], a = pg.a, b = pg.b, span = Math.max(2, b - a);
      ST(ctx, S);
      if (pg.tpl === 'visual' && vk === 'plate') {
        var s0 = a + 0.5, dShapes = clamp(span * 0.35, 2.0, 6.0), n = lay.shapes.length || 1, step = dShapes / n;
        lay.shapes.forEach(function (sp, k) {
          var st = s0 + k * step, en = st + Math.max(0.5, step * 1.8);
          strokeOn(ctx, sp.sh, EP(t, st, en), sp.lw, sp.col, sp.dash);
          if (sp.fill) fillWipe(ctx, sp.sh, EP(t, en - 0.2, en + 0.4), sp.col);
        });
        var l0 = s0 + dShapes + 0.4, gap = clamp((b - 1.0 - l0) / Math.max(1, lay.labels.length), 0.35, 1.4);
        lay.labels.forEach(function (lb, k) { writeIn(ctx, lb.f, lb.s, lb.x, lb.y, EP(t, l0 + k * gap, l0 + k * gap + 0.7), lb.note ? C.ink : C.accent, lb.w); });
        if (lay.note) writeIn(ctx, F.note, lay.note, 36, lay.noteY, EP(t, l0 + lay.labels.length * gap, l0 + lay.labels.length * gap + 0.8), C.ink);
      } else if (pg.tpl === 'visual' && vk === 'bars') {
        var nb = lay.rows.length, per = clamp((span - 1) / nb, 0.8, 4);
        lay.rows.forEach(function (r, k) {
          var st = a + 0.5 + k * per;
          writeIn(ctx, fontAt(F.lcap, 14), r.lab.toUpperCase(), 48, r.y + 14, EP(t, st, st + 0.6), C.accent);
          strokeOn(ctx, r.bar, EP(t, st + 0.3, st + 1.2), 3, C.ink);
          fillWipe(ctx, r.bar, EP(t, st + 1.0, st + 1.5), C.accent);
          writeIn(ctx, F.lit, r.det, 48, r.y + 108, EP(t, st + 1.3, st + 2.0), C.ink);
        });
        if (lay.note) writeIn(ctx, F.note, lay.note, 36, lay.noteY, EP(t, a + 0.5 + nb * per, a + 1.3 + nb * per), C.ink);
      } else if (pg.tpl === 'visual' && vk === 'mirror') {
        lay.panels.forEach(function (pn, k) {
          var st = a + 0.5 + k * clamp(span / 2, 1.2, 4);
          strokeOn(ctx, pn.box, EP(t, st, st + 1.0), 4, C.ink);
          fillWipe(ctx, pn.box, EP(t, st + 0.8, st + 1.3), k === 0 ? C.wood : C.ivory);
          strokeOn(ctx, pn.box, 1, 4, C.ink);
          var gp = EP(t, st + 1.2, st + 1.9);
          if (gp > 0) {
            ctx.save(); ctx.globalAlpha = 1; use(ctx, F.glyph); ctx.fillStyle = C.ink; ctx.textAlign = 'center';
            var cx = pn.x + 105, cy = 430;
            ctx.translate(cx, cy); ctx.scale(pn.mirror ? -gp : gp, gp); ctx.fillText('R', 0, 0); ctx.restore(); ctx.textAlign = 'left';
          }
          writeIn(ctx, fontAt(F.lcap, 14), pn.lab.toUpperCase(), pn.x + 6, 226, EP(t, st + 1.6, st + 2.2), C.accent);
          writeIn(ctx, fontAt(F.lit, 22), pn.det, pn.x + 6, 540, EP(t, st + 2.0, st + 2.7), C.ink);
        });
      } else if (pg.tpl === 'drawn') {
        drawnFigure(ctx, S, pg, lay, t);
      } else if (pg.tpl === 'emblem') {
        var es = lay.emblem, d = clamp(span * 0.5, 2.5, 6), stp = d / es.length;
        es.forEach(function (e, k) {
          var col = e.kind === 'accent' ? C.accent : e.kind === 'muted' ? C.muted : C.ink;
          strokeOn(ctx, e.sh, EP(t, a + 0.4 + k * stp, a + 0.4 + k * stp + Math.max(0.6, stp * 2)), e.lw, col);
        });
      } else {
        var ph = lay;
        strokeOn(ctx, ph.frame, EP(t, a + 0.2, a + 1.4), 4, C.ink);
        [[72, 196], [468, 196], [468, 576], [72, 576]].forEach(function (c, k) {
          carve(ctx, EP(t, a + 1.0 + k * 0.12, a + 1.5 + k * 0.12), c[0], c[1], function () { ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(c[0], c[1], 7, 0, Math.PI * 2); ctx.fill(); });
        });
        var y = ph.top + ph.qlh * 0.75;
        ph.qlines.forEach(function (l, k) { writeIn(ctx, ph.qf, l.s, 270 - l.w / 2, y + k * ph.qlh, EP(t, a + 1.2 + k * 0.4, a + 1.9 + k * 0.4), 'rgba(31,30,26,0.7)', l.w); });
        y += (ph.qlines.length - 1) * ph.qlh + 30 + ph.asc + ph.qlh * 0.25;
        var k0 = a + 1.4 + ph.qlines.length * 0.4;
        ph.lines.forEach(function (l, k) {
          writeIn(ctx, ph.bf, l.s, 270 - l.w / 2, y + k * ph.lh, EP(t, k0 + k * 0.6, k0 + 0.8 + k * 0.6), C.accent, l.w);
        });
        var ul = EP(t, k0 + ph.lines.length * 0.6 + 0.4, k0 + ph.lines.length * 0.6 + 1.2), ly = y + (ph.lines.length - 1) * ph.lh + 14;
        var wmax = 0; ph.lines.forEach(function (l) { wmax = Math.max(wmax, l.w); });
        if (ul > 0) { ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(270 - wmax / 2, ly); ctx.lineTo(270 - wmax / 2 + wmax * ul, ly); ctx.stroke(); }
      }
    }
    // Timing for drawn scenes uses page fractions: f 0 is just after the page's first caption starts,
    // f 1 is just before its last caption ends. Unplaced steps share the opening stretch in order.
    function drawnFigure(ctx, S, pg, lay, t) {
      var a = pg.a, b = pg.b, span = Math.max(2.4, b - a), T0 = a + 0.3, TS = Math.max(1.5, span - 0.9);
      var T = function (f) { return T0 + f * TS; };
      var dEnd = Math.min(0.5, 7 / TS), n = Math.max(1, lay.steps.length);
      var groups = 0; lay.steps.forEach(function (s) { groups = Math.max(groups, s.grp + 1); });
      var Lc = { t: t, a: a, b: b, T: T, f: clamp((t - T0) / TS, -1, 2), lt: t - a, C: C, EP: EP, P: P, ease: ease, clamp: clamp };
      if (lay.under) { ctx.save(); lay.under(ctx, Lc, HELP); ctx.restore(); ST(ctx, S); }
      var gi = -1, gN = Math.max(1, groups);
      lay.steps.forEach(function (s, k) {
        var f0 = s.at !== undefined ? s.at : (s.grp / gN) * dEnd;
        var st = T(f0), en = st + (s.dur || Math.max(0.6, Math.min(2.2, 1.8 * dEnd * TS / gN)));
        var al = s.alpha;
        if (s.fade) al *= 1 - P(t, T(s.fade[0]), T(s.fade[1]));
        if (al <= 0 || t < st) return;
        ctx.save(); ctx.globalAlpha = al;
        if (s.tf) { var m = s.tf(Lc) || {}; ctx.translate((m.x || 0) + (m.ox || 0), (m.y || 0) + (m.oy || 0)); if (m.r) ctx.rotate(m.r); if (m.s !== undefined) ctx.scale(m.s, m.s); ctx.translate(-(m.ox || 0), -(m.oy || 0)); }
        if (s.fill) { ctx.save(); ctx.globalAlpha = al * (s.fillAlpha || 1); fillWipe(ctx, s.sh, EP(t, en - 0.25, en + 0.35), s.fill); ctx.restore(); }
        if (!s.noStroke) strokeOn(ctx, s.sh, EP(t, st, en), s.lw, s.col, s.dash);
        ctx.restore();
      });
      if (lay.anim) { ctx.save(); lay.anim(ctx, Lc, HELP); ctx.restore(); ST(ctx, S); }
      var nl = lay.labels.length, l0 = Math.min(0.62, dEnd + 0.04), gap = nl > 1 ? (0.86 - l0) / (nl - 1) : 0;
      lay.labels.forEach(function (lb, k) {
        var f = lb.at !== undefined ? lb.at : l0 + k * Math.min(gap, 0.12);
        writeIn(ctx, lb.f, lb.s, lb.x, lb.y, EP(t, T(f), T(f) + 0.7), lb.tone ? tone(lb.tone) : lb.note ? C.ink : C.accent, lb.w);
      });
    }
    function coverBg(ctx) {
      ctx.save(); ctx.translate(270, 336); ctx.scale(1, 768 / 648);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 648); g.addColorStop(0, C.cov1); g.addColorStop(1, C.cov2);
      ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 2400, 2400); ctx.restore();
    }
    function cover(ctx, S, t) {
      ST(ctx, S); coverBg(ctx);
      var a = P(t, 0.1, 0.6);
      if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = C.cgold; use(ctx, F.kicker); ctx.fillText(CARD.kicker, L.kicker.x, L.kicker.y); }
      ctx.fillStyle = C.ivory; use(ctx, L.qf);
      L.words.forEach(function (w, i) {
        var p = EP(t, 0.35 + i * 0.12, 0.65 + i * 0.12);
        if (p <= 0) return; ctx.globalAlpha = p; ctx.fillText(w.w, w.x, w.y + (1 - p) * 14);
      });
      ctx.globalAlpha = 1;
      var e = EP(t, Math.min(1.8, 0.65 + L.words.length * 0.12), Math.min(2.6, 1.45 + L.words.length * 0.12)), tot = 0;
      L.under.forEach(function (u) { tot += u.x2 - u.x1; });
      var left = tot * e;
      ctx.strokeStyle = C.cgold; ctx.lineWidth = 3; ctx.lineCap = 'butt';
      L.under.forEach(function (u) {
        if (left <= 0) return; var w = Math.min(left, u.x2 - u.x1); left -= w;
        ctx.beginPath(); ctx.moveTo(u.x1, u.y); ctx.lineTo(u.x1 + w, u.y); ctx.stroke();
      });
      ctx.globalAlpha = 0.85; ctx.fillStyle = C.ivory; use(ctx, F.brand); ctx.fillText('Daily Curiosity', L.brand.x, L.brand.y); ctx.globalAlpha = 1;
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
      var fh = fit(25), fp = { font: fh.font.replace(/(\d+)px/, function (m, n) { return Math.round(n * 1.2) + 'px'; }), ls: 0 };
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
      ctx.beginPath(); ctx.moveTo(X, 650); ctx.lineTo(X + MAXW * r, 650); ctx.stroke(); ctx.restore();
      var a = P(t, t0 + 0.05, t0 + 0.4);
      if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.cgold; ctx.font = fk.font; ctx.letterSpacing = fk.ls + 'px'; ctx.fillText('READ THE FULL CARD', X, 688); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = 0.8; put(fh, k.host, 730, EP(t, t0 + 0.1, t0 + 0.55), C.ivory); ctx.restore();
      var wp = put(fp, k.path, 772, EP(t, t0 + 0.25, t0 + 0.75), C.ivory);
      if (wp) {
        var u = EP(t, t0 + 0.7, t0 + 1.1);
        if (u > 0) { ctx.save(); ctx.strokeStyle = C.cgold; ctx.lineWidth = 3; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(X, 784); ctx.lineTo(X + wp * u, 784); ctx.stroke(); ctx.restore(); }
      }
      ctx.letterSpacing = '0px';
    }
    function endCard(ctx, S, t) {
      ST(ctx, S); coverBg(ctx);
      var t0 = TL.end + 0.5, a = P(t, t0, t0 + 0.4);
      endLink(ctx, t, t0, card.id, C);
      if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = C.cgold; use(ctx, F.kicker); ctx.fillText('SOURCES', 48, 300); }
      ctx.globalAlpha = 1;
      var y = 360;
      L.srcLines.forEach(function (lines, i) {
        var p = EP(t, t0 + 0.4 + i * 0.5, t0 + 1.2 + i * 0.5);
        lines.forEach(function (l, j) { writeIn(ctx, F.src, l.s, 48, y + j * 30, p, C.ivory, l.w); });
        y += lines.length * 30 + 26;
      });
      ctx.globalAlpha = 0.85; ctx.fillStyle = C.ivory; use(ctx, F.brand); ctx.fillText('Daily Curiosity', L.brand.x, L.brand.y); ctx.globalAlpha = 1;
    }
    var SCENES = [{ at: -1, fn: cover }];
    PAGES.forEach(function (pg, i) { SCENES.push({ at: pg.at, fn: function (ctx, S, t) { pageBg(ctx, S, i, t); figure(ctx, S, i, t); } }); });
    SCENES.push({ at: TL.end, fn: endCard });

    function captions(ctx, S, t) {
      ST(ctx, S);
      for (var i = 0; i < TL.beats.length; i++) {
        var b = TL.beats[i]; if (t < b.a || t >= b.b) continue;
        var al = Math.min(P(t, b.a, b.a + 0.2), 1 - P(t, b.b - 0.15, b.b)); if (al <= 0) return;
        var c = L.caps[i];
        ctx.globalAlpha = al; ctx.fillStyle = 'rgba(31,30,26,0.9)';
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(32, c.top, 476, c.h, 6); else ctx.rect(32, c.top, 476, c.h); ctx.fill();
        ctx.fillStyle = C.ivory; use(ctx, F.cap);
        c.lines.forEach(function (l, j) { ctx.fillText(l.s, 270 - l.w / 2, c.base0 + j * c.lh); });
        ctx.globalAlpha = 1; return;
      }
    }
    function draw(ctx, t, S, grain) {
      ST(ctx, S);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.setLineDash([]);
      var k = 0;
      for (var i = 1; i < SCENES.length; i++) if (t >= SCENES[i].at) k = i;
      var out = k > 0 ? P(t, SCENES[k].at, SCENES[k].at + TURN) : 1;
      SCENES[k].fn(ctx, S, t);
      if (out < 1) {
        var dx = -ease(out) * 540;
        ctx.save(); ctx.setTransform(S, 0, 0, S, dx * S, 0);
        if (out > 0) { ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowOffsetX = 20 * S; ctx.shadowBlur = 40 * S; }
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 540, 960); ctx.restore();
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

    // What on screen is not the card's approved hook/core/deep text, for the two-reviewer gate.
    flags.push('End card: “READ THE FULL CARD” and the card’s page address, ' + SITE + '/cards/' + card.id + '. Check the address opens this card before publishing.');
    PAGES.forEach(function (pg, i) {
      flags.push('Figure title ' + (i + 1) + ': “' + pg.title + '”' + (pg.title !== pg.defTitle ? ' (typed on this page, new framing words)' : pg.titleSource === 'card' ? ' (the card’s title)' : ' (new framing words)') + '.');
      if (pg.tpl === 'drawn') {
        var spec_ = DRAWN[card.id][pg.key](HELP, C) || {};
        var dl = (spec_.labels || []).map(function (l) { return '“' + (l.note ? String(l.text) : String(l.text).toUpperCase()) + '”'; });
        flags.push('Figure ' + (i + 1) + ' is a hand-drawn scene for this card (original simplified line art)' + (dl.length ? '. New label words: ' + dl.join(', ') + '.' : ', with no label words.'));
        (spec_.words || []).forEach(function (w) { flags.push('Figure ' + (i + 1) + ' also draws ' + w + '.'); });
      }
      if (pg.tpl === 'emblem') flags.push('Figure ' + (i + 1) + ' is a decorative ' + (card.category || '') + ' motif, not a drawing of the topic.');
      if (pg.tpl === 'phrase') flags.push('Figure ' + (i + 1) + (pg.phraseN > 0 ? ' shows the card’s tease and title' : ' shows the cover question and its underlined phrase') + ', no drawing of the topic.');
      if (pg.tpl === 'visual') flags.push('Figure ' + (i + 1) + ' redraws the card’s approved ' + vk + ' visual and its labels for video (labels shown in capitals; layout rescaled).');
    });

    return { C: C, CARD: CARD, TL: TL, F: F, layout: layout, draw: draw, pages: PAGES, flags: flags, visualKind: vk, drawnKeys: Object.keys(DRAWN[card.id] || {}).filter(function (k) { return sceneFn(card.id, k); }) };
  }

  // geometry helpers handed to drawings.js scene functions
  function ell(cx, cy, rx, ry) { return shape('M' + (cx + rx) + ' ' + cy + ' A' + rx + ' ' + ry + ' 0 1 1 ' + (cx - rx) + ' ' + cy + ' A' + rx + ' ' + ry + ' 0 1 1 ' + (cx + rx) + ' ' + cy + ' Z'); }
  function merge() { var o = { subs: [], len: 0 }; for (var i = 0; i < arguments.length; i++) { var s = arguments[i]; if (typeof s === 'string') s = shape(s); o.subs = o.subs.concat(s.subs); o.len += s.len; } return o; }
  var HELP = { shape: shape, circle: circle, rect: rectS, line: lineS, poly: polyS, ell: ell, merge: merge, strokeOn: strokeOn, fillWipe: fillWipe, trace: trace, carve: carve, clamp: clamp, ease: ease, EP: EP, P: P };
  function register(id, pages) { DRAWN[id] = pages; }
  function sceneFn(id, key) { var r = DRAWN[id]; return r && key !== 'titles' && typeof r[key] === 'function' ? r[key] : null; }
  function drawnFor(id) { return DRAWN[id] || null; }
  return { build: build, register: register, drawnFor: drawnFor, HELP: HELP, units: units, defaults: defaults, estDuration: estDuration, canonical: canonical, visualKind: visualKind, parseQuestion: parseQuestion, CAT: CAT, sentences: sentences };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCENGINE;
