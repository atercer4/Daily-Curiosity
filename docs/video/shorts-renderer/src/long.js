// Daily Curiosity deep dive: one whole card as a 16:9 YouTube video (1920x1080, 30 fps), Style C, the
// companion to the card's Short (Short first, then the deep dive).
// It reuses the Shorts engine for the timeline and the figures, and lays every frame out as an open
// notebook spread: the figure on the left page, the card's text on the right page, sentence by sentence.
//
//   intro     the category, the cover question and the tease (the site's cover), while Figure 1 draws in
//   hook      the card's title and hook
//   core      "The idea" paragraphs, one spread each
//   deep      "Look closer" paragraphs, one spread each
//   recall    "Remember this?": the prompt, a pause, then the reveal
//   end       the card's address, with one line saying the sources and more cards are on the site
//
// Every sentence on the right page is the card's own text, word for word. The section names are the
// headings the site itself uses for those parts of a card (SRC/app.js). Each figure is scaled to fill the left
// page and kept centred there while it draws in. The sources stay on the card's page
// (owner's decision, 24 Dec 2026: the deep dive tells the story, the site keeps the sources). Nothing here changes a Short.
// build(card, opts) returns the same interface the page and the headless tools use for a Short:
// { C, CARD, TL, W, H, layout(ctx), draw(ctx, t, S, grain), drawCover(ctx, S), pages, flags, srt() }.
// Design space 960x540, drawn at scale S (2 for 1920x1080).
var DCLONG = (function () {
  var E = typeof DCENGINE !== 'undefined' ? DCENGINE : require('./engine.js');
  var RICH = typeof DCRICH !== 'undefined' ? DCRICH : (typeof require !== 'undefined' ? require('./opening.js') : null);
  var W = 960, H = 540, WPS = 2.6, PAD = 0.35, TURN = 0.7, GAP = TURN + 0.2;
  // INTRO: the hook's first sentence starts here unless a voiceover time is set for it; the question and the tease
  // are on the right page until then. THINK: the pause between the recall prompt and its reveal. END_HOLD: how
  // long the end card holds after its page turn, long enough to read the address and the closing line.
  var INTRO = 5.0, THINK = 2.2, END_HOLD = 5.0;
  // The left page's figure box, below the figure title. Each page's figure (drawn in the Shorts' 540x960 design
  // space) is scaled to fill this box and centred in it; FIGMAX caps the scale so labels don't grow too large.
  var BOX = { x: 40, y: 104, w: 420, h: 404 }, FIGMAX = 1.3, FS0 = 0.86;
  var SECTION = { core: 'THE IDEA', deep: 'LOOK CLOSER' };

  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var P = function (t, a, b) { return b <= a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a), 0, 1); };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var EP = function (t, a, b) { return ease(P(t, a, b)); };
  var words = function (s) { return String(s || '').split(/\s+/).filter(Boolean).length; };
  function font(spec, size) { return spec.replace('#', size); }
  function use(ctx, f, ls) { ctx.font = f; ctx.letterSpacing = (ls || 0) + 'px'; }

  function build(card, opts) {
    opts = opts || {};
    var starts = opts.starts || {}, HL = !!opts.highlight;
    var U = E.units(card).list;
    var eStarts = {}; Object.keys(starts).forEach(function (k) { if (!/^recall\./.test(k)) eStarts[k] = starts[k]; });
    // opts.ends: when the last body sentence's narration ends, so a slow last sentence keeps its page until the
    // voice finishes it and the recall spread turns only then
    var eEnds = {}, ends0 = opts.ends || {}; Object.keys(ends0).forEach(function (k) { if (!/^recall\./.test(k)) eEnds[k] = ends0[k]; });
    if (U.length && !(typeof eStarts[U[0].id] === 'number' && isFinite(eStarts[U[0].id]))) eStarts[U[0].id] = INTRO;
    // Figures: a deep dive never shows the Shorts' stand-in box that repeats the cover question or the card's title
    // (the 'phrase' figure; owner, 1 Jan 2027). A page with no drawing of its own keeps the last drawing on screen
    // ('hold') rather than a stand-in (the box, or the decorative category motif unless it is picked on the page);
    // a first page with nothing before it shows the category motif.
    var userFigs = opts.figs || {}, engFigs = {};
    Object.keys(userFigs).forEach(function (k) { engFigs[k] = userFigs[k] === 'hold' || userFigs[k] === 'phrase' ? 'emblem' : userFigs[k]; });
    var eo = { select: U.map(function (u) { return u.id; }), captionMode: 'sentences', open: 'hot', starts: eStarts, ends: eEnds, extraScenes: true, figs: engFigs, titles: opts.titles || {} };
    var hero = null;
    if (opts.rich !== false && RICH && RICH.HEROES && Object.prototype.hasOwnProperty.call(RICH.HEROES, card.id)) {
      hero = RICH.HEROES[card.id];
      eo.opening = { page: hero.page, tpl: 'drawn', figStart: hero.figStart, flag: hero.flag };
    }
    var M = E.build(card, eo);
    var isStandIn = function (pg) { var u = userFigs[pg.key]; return u === 'hold' || u === 'phrase' || (!u && (pg.tpl === 'phrase' || pg.tpl === 'emblem')); };
    if (M.pages.length && isStandIn(M.pages[0]) && M.pages[0].tpl === 'phrase') { eo.figs[M.pages[0].key] = 'emblem'; M = E.build(card, eo); }
    var C = M.C, CARD = M.CARD, PAGES = M.pages, Q = E.parseQuestion(card.question);
    // HOLD[i]: the page whose figure page i shows (its own unless it would be a stand-in box)
    var HOLD = PAGES.map(function (pg, i) { return i > 0 && isStandIn(pg) ? -1 : i; });
    HOLD.forEach(function (h, i) { if (h < 0) HOLD[i] = HOLD[i - 1]; });
    // figure numbers count drawings, so a kept figure keeps its number and the next drawing takes the next one
    var figNo = 0;
    PAGES.forEach(function (pg, i) {
      var own = !(opts.titles && typeof opts.titles[pg.key] === 'string');
      pg.holds = HOLD[i] !== i ? HOLD[i] : -1;
      if (pg.holds >= 0) { pg.tpl = 'hold'; pg.defTitle = PAGES[pg.holds].title; if (own) pg.title = pg.defTitle; return; }
      figNo++;
      pg.defTitle = pg.defTitle.replace(/^Fig\. \d+/, 'Fig. ' + figNo);
      if (own) pg.title = pg.defTitle;
    });

    // ---- timeline: the engine's sentences, then the recall prompt and reveal, then the end card ----
    var beats = M.TL.beats.map(function (b) { var o = {}; for (var k in b) o[k] = b[k]; o.sec = b.id.split('.')[0]; return o; });
    var recall = card.recall && typeof card.recall.prompt === 'string' && typeof card.recall.reveal === 'string' ? card.recall : null;
    var lastEnd = M.TL.end, recallAt = null, endAt = lastEnd;
    if (recall) {
      recallAt = lastEnd;
      var pin = function (id) { return typeof starts[id] === 'number' && isFinite(starts[id]) ? starts[id] : null; };
      var pw = words(recall.prompt), rw = words(recall.reveal);
      var pa = Math.max(recallAt + GAP, pin('recall.0') === null ? recallAt + GAP : pin('recall.0'));
      var pb = pa + PAD + pw / WPS;
      var ra = Math.max(pa + 0.5, pin('recall.1') === null ? pb + THINK : pin('recall.1'));
      var rb = ra + PAD + rw / WPS + 1.2;
      var sc = PAGES.length;
      beats.push({ scene: sc, sec: 'recall', id: 'recall.0', text: recall.prompt, words: pw, a: pa, b: ra, pinned: pin('recall.0') !== null, natural: PAD + pw / WPS });
      beats.push({ scene: sc, sec: 'recall', id: 'recall.1', text: recall.reveal, words: rw, a: ra, b: rb, pinned: pin('recall.1') !== null, natural: PAD + rw / WPS });
      endAt = rb;
    }
    var TL = { beats: beats, pages: PAGES, end: endAt, hot: true, cap0: beats.length ? beats[0].a : INTRO };
    var dur = endAt + TURN + END_HOLD;
    if (typeof opts.minDuration === 'number' && isFinite(opts.minDuration)) dur = Math.max(dur, opts.minDuration);
    TL.duration = Math.ceil(dur * 30) / 30;
    TL.words = beats.reduce(function (s, b) { return s + b.words; }, 0);
    // spoken-word timing inside a sentence (the highlight follows it when a voiceover is loaded)
    beats.forEach(function (b) { b.speak = b.chunks && b.chunks.length ? b.chunks[b.chunks.length - 1].e - b.a : b.b - b.a; });
    beats.filter(function (b) { return b.sec === 'recall'; }).forEach(function (b) { b.speak = b.natural; });

    // spreads: one per engine page, then the recall spread, then the end card
    var SPREADS = PAGES.map(function (pg, i) { return { kind: 'page', i: i, at: i === 0 ? -1 : pg.at }; });
    if (recall) SPREADS.push({ kind: 'recall', at: recallAt });
    SPREADS.push({ kind: 'end', at: endAt });

    // right-page sections: the hook shares page 1 with the first core paragraph, so it gets its own section
    var SECS = [];
    beats.forEach(function (b, i) {
      if (b.sec === 'recall') return;
      var last = SECS[SECS.length - 1];
      if (!last || last.sec !== b.sec) SECS.push({ sec: b.sec, scene: b.scene, beats: [] });
      SECS[SECS.length - 1].beats.push(i);
    });

    // ---- fonts and layout ----
    var F = {
      mast: '600 #px "Source Sans 3"', kick: '600 #px "Source Sans 3"', fig: 'italic 400 #px "Playfair Display"',
      q: 'italic 400 #px "Playfair Display"', body: '400 #px "Source Sans 3"', brand: '700 #px "Playfair Display"',
      src: '600 #px "Source Sans 3"', reveal: '600 #px "Source Sans 3"'
    };
    var RX = 520, RW = 396, RTOP = 76, RBOT = 504;
    var L = null;
    function wrapWords(ctx, f, list, maxW) {
      use(ctx, f);
      var sp = ctx.measureText(' ').width, lines = [], cur = null;
      list.forEach(function (w) {
        var ww = ctx.measureText(w.s).width;
        if (!cur || (cur.items.length && cur.w + sp + ww > maxW)) { cur = { items: [], w: 0 }; lines.push(cur); }
        var x = cur.items.length ? cur.w + sp : 0;
        cur.items.push({ s: w.s, x: x, w: ww, k: w.k, key: w.key }); cur.w = x + ww;
      });
      return lines;
    }
    function wrapText(ctx, f, text, maxW) { return wrapWords(ctx, f, String(text).split(' ').filter(Boolean).map(function (s) { return { s: s }; }), maxW); }
    function asc(ctx, f) { use(ctx, f); var m = ctx.measureText('Hg'); return m.fontBoundingBoxAscent || 0.8 * parseFloat(/(\d+)px/.exec(f)[1]); }
    function underlines(lines, x0, y0, lh, f, ctx, dy) {
      var out = [];
      use(ctx, f);
      lines.forEach(function (ln, li) {
        ln.items.forEach(function (w) {
          if (!w.key) return;
          var trimmed = w.s.replace(/[?.!,;:]+$/, ''), ww = trimmed !== w.s ? ctx.measureText(trimmed).width : w.w;
          var y = y0 + li * lh + dy, last = out[out.length - 1];
          if (last && last.y === y) last.x2 = x0 + w.x + ww; else out.push({ x1: x0 + w.x, x2: x0 + w.x + ww, y: y });
        });
      });
      return out;
    }

    // Where page i's figure sits: the bounding box of its strokes (at rest) and labels, in the Shorts' screen space,
    // scaled to fill the left page's box and centred in it. A page whose template isn't a drawn scene keeps the
    // Shorts' whole figure area (x 28-512, y 150-586) as its box.
    function placeFigure(i) {
      var ly = M._L().pageLayouts[i], b = [1e9, 1e9, -1e9, -1e9];
      var add = function (x, y) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); };
      if (ly && ly.drawn) {
        ly.steps.forEach(function (st) { var pad = (st.lw || 0) / 2; st.sh.subs.forEach(function (sub) { sub.pts.forEach(function (q) { add(270 + FS0 * (q[0] - pad - 270), 152 + FS0 * (q[1] - pad - 150)); add(270 + FS0 * (q[0] + pad - 270), 152 + FS0 * (q[1] + pad - 150)); }); }); });
        ly.labels.forEach(function (lb) { add(lb.x, lb.top); add(lb.x + lb.w, lb.bot); });
      }
      if (!(b[2] > b[0])) b = [28, 150, 512, 586];
      var bw = b[2] - b[0], bh = b[3] - b[1], k = Math.min(BOX.w / bw, BOX.h / bh, FIGMAX);
      var pl = { k: k, x: BOX.x + (BOX.w - bw * k) / 2 - b[0] * k, y: BOX.y + (BOX.h - bh * k) / 2 - b[1] * k, box: b, ev: [] };
      // While a figure draws in, its later parts (lower down, usually) aren't there yet, so centring the finished
      // figure would leave the page half empty for most of the paragraph. So the figure glides, at its final size,
      // to keep what has been drawn so far centred on the page, settling where the finished figure is centred.
      if (ly && ly.drawn && ly.times) {
        var items = [];
        ly.steps.forEach(function (st, k2) {
          var q = [1e9, 1e9, -1e9, -1e9], pad = (st.lw || 0) / 2;
          st.sh.subs.forEach(function (sub) { sub.pts.forEach(function (pt) { var X = 270 + FS0 * (pt[0] - 270), Y = 152 + FS0 * (pt[1] - 150); q[0] = Math.min(q[0], X - pad); q[1] = Math.min(q[1], Y - pad); q[2] = Math.max(q[2], X + pad); q[3] = Math.max(q[3], Y + pad); }); });
          items.push({ t: ly.times.steps[k2].st, b: q });
        });
        ly.labels.forEach(function (lb, k2) { items.push({ t: ly.times.labels[k2], b: [lb.x, lb.top, lb.x + lb.w, lb.bot] }); });
        items.sort(function (p, q) { return p.t - q.t; });
        var u = null, lastY = null;
        items.forEach(function (it, j) {
          u = u ? [Math.min(u[0], it.b[0]), Math.min(u[1], it.b[1]), Math.max(u[2], it.b[2]), Math.max(u[3], it.b[3])] : it.b.slice();
          if (items[j + 1] && items[j + 1].t - it.t < 0.35) return;          // parts that start together move once
          var y = BOX.y + (BOX.h - (u[3] - u[1]) * k) / 2 - u[1] * k;
          if (lastY === null || Math.abs(y - lastY) >= 3) { pl.ev.push({ t: it.t, y: y }); lastY = y; }
        });
        if (pl.ev.length) pl.ev[pl.ev.length - 1].y = pl.y;                // ends exactly where the finished figure is centred
      }
      return pl;
    }
    // the figure's vertical place at time t (see placeFigure): eased glides between the targets
    function figY(pl, t) {
      if (!pl.ev.length) return pl.y;
      var y = pl.ev[0].y;
      for (var j = 1; j < pl.ev.length; j++) y += (pl.ev[j].y - pl.ev[j - 1].y) * EP(t, pl.ev[j].t - 0.2, pl.ev[j].t + 1.0);
      return y;
    }
    var PL = [];

    function layout(ctx) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      M.layout(ctx);
      PL = PAGES.map(function (pg, i) { return placeFigure(i); });
      // a page that keeps the figure before it shows it where that figure settled, with no glide
      PL = PL.map(function (pl, i) { var j = HOLD[i]; return j === i ? pl : { k: PL[j].k, x: PL[j].x, y: PL[j].y, box: PL[j].box, ev: [] }; });
      L = {};
      // masthead, shrunk to fit
      var fn = 'FIELD NOTES · ' + CARD.category, ms = 13;
      L.mf = font(F.mast, ms);
      use(ctx, L.mf, ms * 0.16); L.fnw = ctx.measureText(fn).width; L.fn = fn; L.mastY = 30 + asc(ctx, L.mf) * 0.5;
      // figure titles, shrunk to fit the left page
      L.figs = PAGES.map(function (pg) {
        for (var s = 22; s >= 15; s--) { var f = font(F.fig, s); use(ctx, f); var w = ctx.measureText(pg.title).width; if (w <= 420) return { f: f, w: w }; }
        return { f: font(F.fig, 15), w: ctx.measureText(pg.title).width };
      });
      // intro: the category, the question (key phrase underlined) and the tease
      var qw = Q.words.map(function (w) { return { s: w.w, key: w.key }; }), qs = 38, ql;
      for (; qs >= 26; qs -= 2) { ql = wrapWords(ctx, font(F.q, qs), qw, RW); if (ql.length <= 4) break; }
      var qlh = qs * 1.2, qa = asc(ctx, font(F.q, qs)), qy = 150 + qa;
      L.q = { f: font(F.q, qs), lines: ql, lh: qlh, y: qy, under: underlines(ql, RX, qy, qlh, font(F.q, qs), ctx, 8) };
      var tease = String(card.tease || ''), tf = font(F.q, 20), tl = wrapText(ctx, tf, tease, RW);
      L.tease = { f: tf, lines: tl, lh: 28, y: qy + (ql.length - 1) * qlh + 46 };
      // sections of body text: every sentence of the section in one paragraph, sized to fit the page
      L.secs = SECS.map(function (sc) {
        var head = sc.sec === 'hook' ? String(card.title || '') : '';
        var kick = sc.sec === 'hook' ? CARD.category : (SECTION[sc.sec.replace(/\d+$/, '')] || '');
        var top = RTOP + 24, hf = null, hl = [], hlh = 0;
        if (head) {
          hf = font(F.q, 30); hl = wrapText(ctx, hf, head, RW); hlh = 36;
          top += asc(ctx, hf) + (hl.length - 1) * hlh + 22;
        }
        var list = [];
        sc.beats.forEach(function (bi) { beats[bi].text.split(' ').filter(Boolean).forEach(function (s, wi) { list.push({ s: s, k: bi, wi: wi }); }); });
        var size = sc.sec === 'hook' ? 26 : 23, lines, lh;
        for (; size >= 16; size -= 1) {
          lh = size * 1.42; lines = wrapWords(ctx, font(F.body, size), list, RW);
          if (top + 14 + lines.length * lh <= RBOT) break;
        }
        var ba = asc(ctx, font(F.body, size));
        // word positions per sentence, for the spoken-word highlight
        var per = {};
        lines.forEach(function (ln, li) { ln.items.forEach(function (w) { (per[w.k] = per[w.k] || []).push({ s: w.s, x: RX + w.x, y: top + 14 + ba + li * lh, w: w.w }); }); });
        return { kick: kick, head: head, hf: hf, hl: hl, hlh: hlh, headY: RTOP + 24 + (hf ? asc(ctx, hf) : 0), f: font(F.body, size), per: per, size: size };
      });
      // recall spread
      if (recall) {
        var pf, pl, ps = 40;
        for (; ps >= 28; ps -= 2) { pf = font(F.q, ps); pl = wrapText(ctx, pf, recall.prompt, 760); if (pl.length <= 3) break; }
        var py = 140 + asc(ctx, pf), plh = ps * 1.22;
        var rf = font(F.reveal, 24), rl = wrapText(ctx, rf, recall.reveal, 740), rs = 24;
        while (rl.length > 3 && rs > 18) { rs -= 2; rf = font(F.reveal, rs); rl = wrapText(ctx, rf, recall.reveal, 740); }
        var ruleY = py + (pl.length - 1) * plh + 34;
        L.recall = { pf: pf, pl: pl, py: py, plh: plh, rf: rf, rl: rl, rlh: rs * 1.4, ruleY: ruleY, ry: ruleY + 24 + asc(ctx, rf) };
      }
      ctx.restore();
      return L;
    }

    // ---- drawing helpers ----
    function ST(ctx, S, dx) { ctx.setTransform(S, 0, 0, S, (dx || 0) * S, 0); }
    function writeIn(ctx, f, text, x, y, p, col, ls) {
      if (p <= 0) return;
      use(ctx, f, ls); var w = ctx.measureText(text).width;
      ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 80, (w + 20) * p + 20, 120); ctx.clip();
      ctx.fillStyle = col; ctx.fillText(text, x, y); ctx.restore();
    }
    function goldLines(ctx, list, p, col, lw) {
      var tot = 0; list.forEach(function (u) { tot += u.x2 - u.x1; });
      var left = tot * p; if (left <= 0) return;
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'butt';
      list.forEach(function (u) { if (left <= 0) return; var w = Math.min(left, u.x2 - u.x1); left -= w; ctx.beginPath(); ctx.moveTo(u.x1, u.y); ctx.lineTo(u.x1 + w, u.y); ctx.stroke(); });
      ctx.restore();
    }
    function darkBg(ctx) {
      var g = ctx.createRadialGradient(380, 230, 0, 380, 230, 720); g.addColorStop(0, C.cov1); g.addColorStop(1, C.cov2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    function brand(ctx, a) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.ivory; use(ctx, font(F.brand, 18), 0.72); ctx.fillText('Daily Curiosity', 96, 486); ctx.restore(); }

    // paper texture, drifting light and vignette over the whole frame (the Shorts' richer look, laid out for 16:9)
    var PAPER = null;
    function texture(ctx, t, S, dark) {
      if (!RICH || opts.rich === false || !opts.createCanvas) return;
      if (!PAPER) PAPER = RICH.makePaper(opts.createCanvas);
      ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0);
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = dark ? 0.3 : 0.5;
      ctx.save(); ctx.translate(W, 0); ctx.rotate(Math.PI / 2); ctx.drawImage(PAPER, 0, 0, 540, 960); ctx.restore();
      var lx = 480 + 300 * Math.sin(t * 0.17 + 0.6), ly = 210 + 50 * Math.sin(t * 0.11);
      var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 520);
      // softer than the Shorts' light, so the right page's text keeps its full ink colour
      g.addColorStop(0, dark ? 'rgba(226,184,103,0.12)' : 'rgba(255,246,222,0.24)'); g.addColorStop(1, 'rgba(255,246,222,0)');
      ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var v = ctx.createRadialGradient(480, 270, 300, 480, 270, 640);
      v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(226,212,186,1)');
      ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = dark ? 0.35 : 0.45; ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // the spread's paper: masthead across both pages, a soft fold down the middle
    function paper(ctx, S, dx) {
      ST(ctx, S, dx);
      ctx.fillStyle = C.ivory; ctx.fillRect(0, 0, W, H);
      var g = ctx.createLinearGradient(456, 0, 504, 0);
      g.addColorStop(0, 'rgba(120,95,60,0)'); g.addColorStop(0.5, 'rgba(120,95,60,0.10)'); g.addColorStop(1, 'rgba(120,95,60,0)');
      ctx.fillStyle = g; ctx.fillRect(456, 0, 48, H);
      ctx.fillStyle = 'rgba(31,30,26,0.14)'; ctx.fillRect(479.5, 64, 1, 446);
      ctx.fillStyle = C.accent; use(ctx, L.mf, 13 * 0.16); ctx.textAlign = 'left';
      ctx.fillText('DAILY CURIOSITY', 40, L.mastY);
      ctx.fillText(L.fn, 920 - L.fnw + 13 * 0.16, L.mastY);
      ctx.fillStyle = 'rgba(31,30,26,0.2)'; ctx.fillRect(40, L.mastY + 10, 880, 1);
    }

    // the right page for one section at time t
    function sectionText(ctx, S, dx, si, t, alpha) {
      var sc = SECS[si], ly = L.secs[si];
      if (!sc || alpha <= 0) return;
      ST(ctx, S, dx); ctx.save(); ctx.globalAlpha = alpha;
      var t0 = beats[sc.beats[0]].a;
      if (ly.kick) writeIn(ctx, font(F.kick, 13), ly.kick, RX, RTOP + 6, EP(t, t0 - 0.6, t0 - 0.1), C.accent, 2.3);
      if (ly.head) ly.hl.forEach(function (l, k) { writeIn(ctx, ly.hf, l.items.map(function (w) { return w.s; }).join(' '), RX, ly.headY + k * ly.hlh, EP(t, t0 - 0.5 + k * 0.2, t0 + 0.2 + k * 0.2), C.ink); });
      use(ctx, ly.f);
      sc.beats.forEach(function (bi) {
        var b = beats[bi], ws = ly.per[bi];
        if (!ws || t < b.a) return;
        var on = P(t, b.a, b.a + 0.3), cur = t < b.b, a = cur ? on : 0.42 + 0.58 * (1 - P(t, b.b, b.b + 0.4));
        var tot = 0; ws.forEach(function (w) { tot += w.s.length + 1; });
        var acc = 0;
        ws.forEach(function (w) {
          var wa = b.a + b.speak * acc / tot; acc += w.s.length + 1; var wb = b.a + b.speak * acc / tot;
          ctx.globalAlpha = alpha * (cur ? on : a);
          ctx.fillStyle = HL && cur && t >= wa && t < wb ? C.accent : C.ink;
          ctx.fillText(w.s, w.x, w.y);
        });
      });
      ctx.restore();
    }

    function spreadPage(ctx, S, i, t, dx) {
      paper(ctx, S, dx);
      var pg = PAGES[i], fg = L.figs[i], ta = i === 0 ? 0.3 : pg.at + 0.6;
      ST(ctx, S, dx); writeIn(ctx, fg.f, pg.title, 40, 84, EP(t, ta, ta + 0.7), C.ink);
      // the figure, from the Shorts engine, placed on the left page
      var pl = PL[i], py = figY(pl, t), fj = HOLD[i];
      // a held figure is already drawn: its clock carries on from where its own page ended, so any motion in it
      // (rain, drifting particles) keeps going
      var ft = fj === i ? t : PAGES[fj].b + 0.5 + Math.max(0, t - pg.at);
      M.figurePage(ctx, S * pl.k, fj, ft, S * (pl.x + (dx || 0)), S * py);
      if (i === 0 && hero && M.openingOn()) {
        var ly0 = M._L().pageLayouts[0], ends = ly0 && ly0.times ? ly0.times.steps.map(function (s) { return s.en; }) : null;
        var until = hero.end; if (ends && hero.lastStep !== undefined && ends[hero.lastStep] !== undefined) until = Math.max(until, ends[hero.lastStep] + 0.5);
        if (t <= until) {
          var s = S * pl.k, FS = FS0;
          ctx.save(); ctx.setTransform(s * FS, 0, 0, s * FS, S * (pl.x + (dx || 0)) + s * 270 * (1 - FS), S * py + s * (152 - 150 * FS));
          hero.draw(ctx, t, C, FS, ends); ctx.restore();
        }
      }
      // the right page: on page 1 the intro, then the hook, then the first core paragraph
      var mine = []; SECS.forEach(function (sc, k) { if (sc.scene === i) mine.push(k); });
      if (i === 0) {
        var h0 = beats.length ? beats[0].a : INTRO, out = 1 - P(t, h0 - 0.5, h0 - 0.1);
        if (out > 0) intro(ctx, S, dx, t, out);
      }
      mine.forEach(function (k, j) {
        var t0 = beats[SECS[k].beats[0]].a, nx = mine[j + 1] !== undefined ? beats[SECS[mine[j + 1]].beats[0]].a : Infinity;
        var a = (j === 0 && i > 0 ? 1 : P(t, t0 - 0.6, t0 - 0.2)) * (1 - P(t, nx - 0.55, nx - 0.15));
        sectionText(ctx, S, dx, k, t, a);
      });
    }
    function intro(ctx, S, dx, t, alpha) {
      ST(ctx, S, dx); ctx.save(); ctx.globalAlpha = alpha;
      writeIn(ctx, font(F.kick, 13), CARD.category, RX, RTOP + 6, EP(t, 0.1, 0.6), C.accent, 2.3);
      var q = L.q, n = 0;
      q.lines.forEach(function (ln, li) {
        ln.items.forEach(function (w) {
          var p = EP(t, 0.2 + n * 0.08, 0.5 + n * 0.08); n++;
          if (p <= 0) return;
          use(ctx, q.f); ctx.globalAlpha = alpha * p; ctx.fillStyle = C.ink; ctx.fillText(w.s, RX + w.x, q.y + li * q.lh + (1 - p) * 10);
        });
      });
      ctx.globalAlpha = alpha;
      var ue = 0.5 + n * 0.08;
      goldLines(ctx, q.under, EP(t, ue, ue + 0.6), C.gold, 3);
      L.tease.lines.forEach(function (ln, k) { writeIn(ctx, L.tease.f, ln.items.map(function (w) { return w.s; }).join(' '), RX, L.tease.y + k * L.tease.lh, EP(t, ue + 0.4 + k * 0.25, ue + 1.1 + k * 0.25), 'rgba(31,30,26,0.72)'); });
      ctx.restore();
    }
    function recallSpread(ctx, S, t, dx) {
      ST(ctx, S, dx); darkBg(ctx);
      var R = L.recall, b0 = beats[beats.length - 2], b1 = beats[beats.length - 1];
      writeIn(ctx, font(F.kick, 15), 'REMEMBER THIS?', 96, 104, EP(t, b0.a - 0.6, b0.a - 0.1), C.cgold, 2.7);
      R.pl.forEach(function (l, k) { writeIn(ctx, R.pf, l.items.map(function (w) { return w.s; }).join(' '), 96, R.py + k * R.plh, EP(t, b0.a + k * 0.35, b0.a + 0.8 + k * 0.35), C.ivory); });
      goldLines(ctx, [{ x1: 96, x2: 216, y: R.ruleY }], EP(t, b1.a - 0.3, b1.a + 0.3), C.cgold, 3);
      R.rl.forEach(function (l, k) { writeIn(ctx, R.rf, l.items.map(function (w) { return w.s; }).join(' '), 96, R.ry + k * R.rlh, EP(t, b1.a + k * 0.4, b1.a + 0.9 + k * 0.4), 'rgba(249,245,232,0.88)'); });
      brand(ctx, 0.85);
    }
    var SITE = 'atercer4.github.io/Daily-Curiosity';
    // the closing line: the sources (and the rest of the cards) are on the site, not in the video
    var END_LINE = 'The sources and more cards are on the site.';
    function endSpread(ctx, S, t, dx) {
      ST(ctx, S, dx); darkBg(ctx);
      var t0 = endAt + TURN * 0.6;
      ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = C.cgold; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(96, 150); ctx.lineTo(96 + 330 * EP(t, t0, t0 + 0.4), 150); ctx.stroke(); ctx.restore();
      writeIn(ctx, font(F.kick, 15), 'READ THE FULL CARD', 96, 186, EP(t, t0 + 0.05, t0 + 0.5), C.cgold, 2.7);
      var hf = font(F.src, 24), pf = font(F.src, 30), path = '/cards/' + card.id;
      use(ctx, pf); var pw = ctx.measureText(path).width;
      if (pw > 360) { pf = font(F.src, Math.floor(30 * 360 / pw)); use(ctx, pf); pw = ctx.measureText(path).width; }
      use(ctx, hf); if (ctx.measureText(SITE).width > 360) hf = font(F.src, 20);
      ctx.save(); ctx.globalAlpha = 0.8; writeIn(ctx, hf, SITE, 96, 232, EP(t, t0 + 0.1, t0 + 0.6), C.ivory); ctx.restore();
      writeIn(ctx, pf, path, 96, 276, EP(t, t0 + 0.25, t0 + 0.8), C.ivory);
      goldLines(ctx, [{ x1: 96, x2: 96 + pw, y: 290 }], EP(t, t0 + 0.7, t0 + 1.1), C.cgold, 3);
      writeIn(ctx, font(F.q, 26), END_LINE, 96, 352, EP(t, t0 + 1.1, t0 + 1.9), 'rgba(249,245,232,0.82)');
      brand(ctx, 0.85);
    }
    function drawSpread(ctx, S, k, t, dx) {
      var sp = SPREADS[k];
      if (sp.kind === 'page') spreadPage(ctx, S, sp.i, t, dx);
      else if (sp.kind === 'recall') recallSpread(ctx, S, t, dx);
      else endSpread(ctx, S, t, dx);
    }
    function isDark(k) { return SPREADS[k].kind !== 'page'; }

    function draw(ctx, t, S, grain) {
      ctx.save();
      ST(ctx, S); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.setLineDash([]);
      var k = 0;
      for (var i = 1; i < SPREADS.length; i++) if (t >= SPREADS[i].at) k = i;
      var out = k > 0 ? P(t, SPREADS[k].at, SPREADS[k].at + TURN) : 1;
      drawSpread(ctx, S, k, t, 0);
      texture(ctx, t, S, isDark(k));
      if (out < 1) {
        // the old spread slides off to the left with a soft shadow (Style C page turn)
        var dx = -ease(out) * W;
        ctx.save(); ctx.setTransform(S, 0, 0, S, dx * S, 0);
        if (out > 0) { ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowOffsetX = 20 * S; ctx.shadowBlur = 40 * S; }
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.setTransform(S, 0, 0, S, 0, 0); ctx.rect(0, 0, Math.max(0, W + dx), H); ctx.clip();
        drawSpread(ctx, S, k - 1, t, dx);
        texture(ctx, t, S, isDark(k - 1));
        ctx.restore();
      }
      ctx.letterSpacing = '0px';
      if (grain) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 0.22; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(grain, 0, 0);
      }
      ctx.restore();
    }

    // the thumbnail: the site's cover (category, question, tease) on the category's dark colour
    function drawCover(ctx, S) {
      ctx.save(); ST(ctx, S); darkBg(ctx);
      var f = font(F.kick, 18), qs = 66, ql, qf;
      writeIn(ctx, f, CARD.category, 96, 132, 1, C.cgold, 3.2);
      var qw = Q.words.map(function (w) { return { s: w.w, key: w.key }; });
      for (; qs >= 44; qs -= 2) { qf = font(F.q, qs); ql = wrapWords(ctx, qf, qw, 780); if (ql.length <= 3) break; }
      var lh = qs * 1.16, y = 156 + asc(ctx, qf);
      ctx.fillStyle = C.ivory; use(ctx, qf);
      ql.forEach(function (ln, li) { ctx.fillText(ln.items.map(function (w) { return w.s; }).join(' '), 96, y + li * lh); });
      goldLines(ctx, underlines(ql, 96, y, lh, qf, ctx, 12), 1, C.cgold, 4);
      var tf = font(F.q, 24), tl = wrapText(ctx, tf, String(card.tease || ''), 700), ty = y + (ql.length - 1) * lh + 62;
      ctx.fillStyle = 'rgba(249,245,232,0.8)'; use(ctx, tf);
      tl.forEach(function (ln, k) { ctx.fillText(ln.items.map(function (w) { return w.s; }).join(' '), 96, ty + k * 32); });
      brand(ctx, 0.85);
      ctx.restore();
      texture(ctx, 0, S, true);
    }

    // captions for the YouTube upload: the question and tease on the intro, then every sentence, word for word
    function srt() {
      var ts = function (s) { s = Math.max(0, s); var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60, ms = Math.round((x - Math.floor(x)) * 1000); if (ms === 1000) { ms = 0; x += 1; } return [h, m, Math.floor(x)].map(function (v) { return String(v).padStart(2, '0'); }).join(':') + ',' + String(ms).padStart(3, '0'); };
      var cues = [], h0 = beats.length ? beats[0].a : INTRO;
      cues.push({ a: 0.2, b: h0 - 0.1, text: Q.text });
      beats.forEach(function (b) { cues.push({ a: b.a, b: Math.max(b.a + 0.8, Math.min(b.b, b.a + b.natural + 2.5)), text: b.text }); });
      return cues.map(function (c, i) { return (i + 1) + '\n' + ts(c.a) + ' --> ' + ts(c.b) + '\n' + c.text + '\n'; }).join('\n');
    }

    // what on screen isn't the card's approved text, for the two-reviewer gate
    var flags = M.flags.filter(function (f) {
      var m = /^Figure (?:title )?(\d+)\b/.exec(f);
      return !/^End card:/.test(f) && !(m && PAGES[+m[1] - 1] && PAGES[+m[1] - 1].holds >= 0);
    });
    PAGES.forEach(function (pg, i) {
      if (pg.holds < 0) return;
      // a title typed on the page for a kept figure is new wording on screen, so it stays on the review list
      var custom = opts.titles && typeof opts.titles[pg.key] === 'string' && pg.title !== PAGES[pg.holds].title;
      if (custom) flags.push('Figure title ' + (i + 1) + ': “' + pg.title + '” (new framing words).');
      flags.push('Figure ' + (i + 1) + ' has no drawing of its own, so Figure ' + (pg.holds + 1) + '’s drawing stays on screen' + (custom ? ' under the title above.' : ' with its title.'));
    });
    flags.unshift('Format: the deep dive, a 16:9 video (1920×1080), laid out as an open notebook: figure on the left page, the card’s sentences on the right page.');
    flags.push('Section headings “THE IDEA”, “LOOK CLOSER” and “REMEMBER THIS?” are the headings the site uses for those parts of a card.');
    if (recall) flags.push('“Remember this?” spread: the card’s recall prompt, a ' + THINK.toFixed(1) + ' s pause, then its reveal (both approved card text).');
    flags.push('End card: “READ THE FULL CARD”, the card’s page address ' + SITE + '/cards/' + card.id + ' and the line “' + END_LINE + '” (new framing words). The sources aren’t shown in the video; they stay on the card’s page. Check the address opens this card before publishing.');
    PAGES.forEach(function (pg, i) {
      var ex = E.extraFor(card.id);
      if (pg.tpl === 'drawn' && ex && typeof ex[pg.key] === 'function' && !(E.drawnFor(card.id) || {})[pg.key]) flags.push('Figure ' + (i + 1) + ' was drawn for the deep dive only; the Shorts don’t use it.');
    });

    return {
      C: C, CARD: CARD, TL: TL, W: W * 2, H: H * 2, format: 'deep-dive', layout: layout, draw: draw, drawCover: drawCover,
      pages: PAGES, flags: flags, visualKind: M.visualKind, srt: srt, engine: M,
      spreads: function () { return SPREADS.map(function (s) { return { kind: s.kind, at: s.at }; }); },
      // still frames for review: the thumbnail, the opening, two points on each figure page, the recall prompt and reveal, the end card
      stillTimes: function () {
        var out = [-1, Math.min(3.8, (beats[0] || { a: INTRO }).a - 1.2)];
        PAGES.forEach(function (p) { var a = Math.max(p.at + 0.9, 0.3); out.push(a + (p.b - a) * 0.45, p.b - 0.4); });
        if (recall) { out.push(beats[beats.length - 2].a + 2.5, beats[beats.length - 1].b - 0.4); }
        out.push(TL.duration - 0.3);
        return out;
      },
      // paper sounds (src/sfx.js): a page-turn rustle as each spread turns, including the recall spread and the end
      // card (owner, 1 Jan 2027). No pencil: the deep dive's figures are drawn at the Shorts' pace, and page turns only
      // is the owner's pick for the Shorts too.
      sounds: function () { return { turns: SPREADS.slice(1).map(function (s) { return s.at; }).filter(function (x) { return x > 0; }), strokes: [], labels: [] }; },
      figPlace: function (i) { return PL[i]; }, figY: function (i, t) { return figY(PL[i], t); }, BOX: BOX,
      _L: function () { return L; }
    };
  }
  return { build: build, INTRO: INTRO, W: W, H: H };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = DCLONG;
