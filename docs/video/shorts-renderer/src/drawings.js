// Daily Curiosity hand-drawn figure scenes, Style C. Original simplified line art, one scene per page
// (core0 holds the hook too). Each scene illustrates only what that card's approved text says.
// Coordinates: 540x960 design space, drawing area x 36-504, y 150-650. Labels are new on-screen words
// for the two-reviewer check; the engine lists them in the page's flags.
(function () {
  var E = typeof DCENGINE !== 'undefined' ? DCENGINE : require('./engine.js');
  var R = function (id, pages) { E.register(id, pages); };

  // ---- small drawing kit -------------------------------------------------------------
  var f1 = function (v) { return Math.round(v * 10) / 10; };
  function env(x, y, w, h) { return 'M' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z M' + x + ' ' + y + ' L' + f1(x + w / 2) + ' ' + f1(y + h * 0.55) + ' L' + (x + w) + ' ' + y; }
  function house(x, y, s) { return 'M' + x + ' ' + (y + 60 * s) + ' L' + x + ' ' + (y + 26 * s) + ' L' + (x + 30 * s) + ' ' + y + ' L' + (x + 60 * s) + ' ' + (y + 26 * s) + ' L' + (x + 60 * s) + ' ' + (y + 60 * s) + ' Z M' + (x + 22 * s) + ' ' + (y + 60 * s) + ' L' + (x + 22 * s) + ' ' + (y + 38 * s) + ' L' + (x + 38 * s) + ' ' + (y + 38 * s) + ' L' + (x + 38 * s) + ' ' + (y + 60 * s); }
  function bowl(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + ' Q' + cx + ' ' + f1(cy + r * 1.25) + ' ' + (cx + r) + ' ' + cy + ' Z M' + f1(cx - r * 0.35) + ' ' + f1(cy + r * 0.6) + ' L' + f1(cx - r * 0.4) + ' ' + f1(cy + r * 0.8) + ' L' + f1(cx + r * 0.4) + ' ' + f1(cy + r * 0.8) + ' L' + f1(cx + r * 0.35) + ' ' + f1(cy + r * 0.6); }
  function person(cx, cy, s) { return 'M' + f1(cx + 14 * s) + ' ' + f1(cy - 34 * s) + ' A' + f1(14 * s) + ' ' + f1(14 * s) + ' 0 1 1 ' + f1(cx - 14 * s) + ' ' + f1(cy - 34 * s) + ' A' + f1(14 * s) + ' ' + f1(14 * s) + ' 0 1 1 ' + f1(cx + 14 * s) + ' ' + f1(cy - 34 * s) + ' Z M' + f1(cx - 28 * s) + ' ' + f1(cy + 22 * s) + ' Q' + f1(cx - 28 * s) + ' ' + f1(cy - 12 * s) + ' ' + cx + ' ' + f1(cy - 12 * s) + ' Q' + f1(cx + 28 * s) + ' ' + f1(cy - 12 * s) + ' ' + f1(cx + 28 * s) + ' ' + f1(cy + 22 * s); }
  function coin(H, cx, cy, r) { return H.merge(H.circle(cx, cy, r), H.rect(cx - r * 0.3, cy - r * 0.3, r * 0.6, r * 0.6)); }
  function lines(x, y, w, n, gap, short) { var d = ''; for (var i = 0; i < n; i++) d += 'M' + x + ' ' + (y + i * gap) + ' L' + f1(x + (short && i === n - 1 ? w * 0.55 : w)) + ' ' + (y + i * gap) + ' '; return d; }
  function arrow(x1, y1, x2, y2, hd) {
    hd = hd || 12; var a = Math.atan2(y2 - y1, x2 - x1), p = function (ang) { return f1(x2 - hd * Math.cos(a + ang)) + ' ' + f1(y2 - hd * Math.sin(a + ang)); };
    return 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + ' M' + p(0.5) + ' L' + x2 + ' ' + y2 + ' L' + p(-0.5);
  }
  function curveArrow(x1, y1, qx, qy, x2, y2, hd) {
    hd = hd || 12; var a = Math.atan2(y2 - qy, x2 - qx), p = function (ang) { return f1(x2 - hd * Math.cos(a + ang)) + ' ' + f1(y2 - hd * Math.sin(a + ang)); };
    return 'M' + x1 + ' ' + y1 + ' Q' + qx + ' ' + qy + ' ' + x2 + ' ' + y2 + ' M' + p(0.5) + ' L' + x2 + ' ' + y2 + ' L' + p(-0.5);
  }
  // deterministic "random" numbers, so a drawing is the same on every render
  function seq(seed, n, lo, hi) { var s = seed, o = []; for (var i = 0; i < n; i++) { s = (s * 1103515245 + 12345) % 2147483648; o.push(lo + (s / 2147483648) * (hi - lo)); } return o; }
  // a slide-in transform: moves from (dx, dy) to rest between page fractions f0 and f1
  function slide(dx, dy, f0, f1_) { return function (L) { var k = 1 - L.EP(L.t, L.T(f0), L.T(f1_)); return { x: dx * k, y: dy * k }; }; }
  function wiggle(ctx, L, x, y, h, col, ph) {
    // a rising wisp of steam
    var k = (L.t * 0.6 + ph) % 1; ctx.globalAlpha = Math.sin(k * Math.PI) * 0.6; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); for (var i = 0; i <= 12; i++) { var u = i / 12, yy = y - k * 18 - u * h, xx = x + Math.sin(u * 6 + L.t * 2 + ph * 6) * 6; if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); ctx.globalAlpha = 1;
  }

  // ===================================================================== batch 1
  // ---- washoku: hook + core0, core1, deep0
  R('washoku', {
    // A recipe is one small sheet inside a larger loop of producing, preparing and eating.
    core0: function (H) {
      return {
        title: 'A recipe inside a larger loop',
        steps: [
          { sh: H.rect(222, 330, 96, 124), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: lines(236, 356, 68, 5, 18, true), tone: 'muted', lw: 3 },
          { sh: H.circle(270, 392, 168), tone: 'accent', lw: 3, dash: [10, 9] },
          // producing: a sprout in a row of soil
          { sh: 'M226 212 L314 212 M270 212 L270 176 M270 192 Q252 172 236 180 Q250 196 270 192 M270 184 Q288 162 306 170 Q292 188 270 184', tone: 'ink', lw: 4 },
          // preparing: a pot with a lid
          { sh: 'M392 476 L392 520 Q392 538 412 538 L460 538 Q480 538 480 520 L480 476 Z M384 476 L488 476 M410 466 Q436 448 462 466 M436 452 L436 446 M384 492 L374 492 M488 492 L498 492', tone: 'ink', fill: 'ivory', lw: 4 },
          // eating: a bowl
          { sh: bowl(110, 486, 52), tone: 'ink', fill: 'ivory', lw: 4 },
          { sh: 'M70 486 Q110 470 150 486', tone: 'accent', lw: 3 }
        ],
        labels: [
          { text: 'Recipe', x: 270, y: 474, anchor: 'middle' },
          { text: 'Producing', x: 270, y: 240, anchor: 'middle' },
          { text: 'Preparing', x: 436, y: 568, anchor: 'middle' },
          { text: 'Eating', x: 110, y: 568, anchor: 'middle' }
        ],
        anim: function (ctx, L) { if (L.f > 0.3) [0, 0.33, 0.66].forEach(function (ph, i) { wiggle(ctx, L, 420 + i * 16, 440, 30, 'rgba(31,30,26,0.5)', ph); }); }
      };
    },
    // Choosing, making and gathering around shared food at a family mealtime.
    core1: function (H) {
      return {
        title: 'Choosing, making, gathering',
        steps: [
          { sh: 'M70 470 L470 470 M70 470 L70 486 L470 486 L470 470 M100 486 L100 560 M440 486 L440 560', tone: 'ink', lw: 4 },
          { sh: [bowl(150, 452, 30), bowl(230, 452, 30), bowl(310, 452, 30), bowl(390, 452, 30)], tone: 'ink', lw: 3.5 },
          { sh: [person(130, 380, 1), person(222, 362, 1.05), person(318, 362, 1.05), person(410, 380, 1)], tone: 'accent', lw: 4 },
          { sh: 'M84 210 L188 210 L188 300 L84 300 Z M98 230 L174 230 M98 250 L174 250 M98 270 L150 270', tone: 'ink', lw: 3, at: 0.55 },
          { sh: 'M352 222 L456 222 M368 222 L376 300 L432 300 L440 222 M392 196 L404 222', tone: 'ink', lw: 3, at: 0.62 }
        ],
        labels: [
          { text: 'Choosing', x: 136, y: 330, anchor: 'middle', at: 0.6 },
          { text: 'Making', x: 404, y: 330, anchor: 'middle', at: 0.68 },
          { text: 'Gathering', x: 270, y: 600, anchor: 'middle', at: 0.76 }
        ],
        anim: function (ctx, L) { if (L.f > 0.2) [150, 230, 310, 390].forEach(function (x, i) { wiggle(ctx, L, x, 436, 26, 'rgba(31,30,26,0.45)', i * 0.27); }); }
      };
    },
    // What a written recipe preserves, beside what taking part teaches.
    deep0: function (H) {
      return {
        title: 'A written recipe and taking part',
        steps: [
          { sh: 'M270 180 L270 600', tone: 'muted', lw: 1.5, dash: [6, 8] },
          { sh: H.rect(70, 230, 160, 210), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: [H.circle(92, 266, 5), H.circle(92, 302, 5), H.circle(92, 338, 5)], tone: 'accent', lw: 3, fill: 'accent' },
          { sh: lines(108, 266, 100, 3, 36), tone: 'ink', lw: 3 },
          { sh: lines(86, 384, 128, 2, 22, true), tone: 'muted', lw: 3 },
          // taking part: a calendar leaf and two people working together over one bowl
          { sh: 'M310 214 L382 214 L382 286 L310 286 Z M310 234 L382 234 M328 206 L328 222 M364 206 L364 222', tone: 'ink', lw: 3, at: 0.5 },
          { sh: [person(342, 400, 0.95), person(432, 400, 0.95)], tone: 'accent', lw: 4, at: 0.56 },
          { sh: bowl(387, 446, 34), tone: 'ink', lw: 3.5, at: 0.64 }
        ],
        labels: [
          { text: 'A written recipe', x: 150, y: 210, anchor: 'middle', at: 0.2 },
          { text: 'ingredients, quantities,', x: 150, y: 500, anchor: 'middle', note: true, at: 0.3 },
          { text: 'a sequence of actions', x: 150, y: 528, anchor: 'middle', note: true, at: 0.34 },
          { text: 'Taking part', x: 390, y: 196, anchor: 'middle', at: 0.6 },
          { text: 'when, who works together,', x: 390, y: 528, anchor: 'middle', note: true, at: 0.72 },
          { text: 'why a dish belongs', x: 390, y: 556, anchor: 'middle', note: true, at: 0.76 }
        ]
      };
    }
  });

  // ---- penny-black
  function stamp(H, x, y, w, h) {
    // a black adhesive stamp with a pale profile, simplified
    var d = 'M' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z';
    var cx = x + w / 2, cy = y + h * 0.46, s = w / 60;
    var prof = 'M' + f1(cx + 10 * s) + ' ' + f1(cy - 16 * s) + ' Q' + f1(cx - 2 * s) + ' ' + f1(cy - 22 * s) + ' ' + f1(cx - 10 * s) + ' ' + f1(cy - 10 * s) + ' Q' + f1(cx - 14 * s) + ' ' + f1(cy - 2 * s) + ' ' + f1(cx - 13 * s) + ' ' + f1(cy + 2 * s) + ' L' + f1(cx - 17 * s) + ' ' + f1(cy + 6 * s) + ' L' + f1(cx - 12 * s) + ' ' + f1(cy + 8 * s) + ' Q' + f1(cx - 12 * s) + ' ' + f1(cy + 16 * s) + ' ' + f1(cx - 4 * s) + ' ' + f1(cy + 16 * s) + ' L' + f1(cx - 4 * s) + ' ' + f1(cy + 24 * s) + ' L' + f1(cx + 14 * s) + ' ' + f1(cy + 24 * s) + ' Q' + f1(cx + 18 * s) + ' ' + f1(cy) + ' ' + f1(cx + 10 * s) + ' ' + f1(cy - 16 * s) + ' Z';
    return { box: d, prof: prof };
  }
  R('penny-black', {
    // Before: distance and sheets, and the recipient often paid. Then: weight, and the 1840 stamp.
    core0: function (H) {
      var st = stamp(H, 420, 470, 44, 52);
      return {
        title: 'Charged by distance, then by weight',
        steps: [
          { sh: house(52, 196, 1), tone: 'ink', lw: 3.5 },
          { sh: house(428, 196, 1), tone: 'ink', lw: 3.5 },
          { sh: 'M120 240 Q270 170 420 240', tone: 'accent', lw: 3, dash: [10, 9] },
          { sh: env(240, 232, 60, 40), tone: 'ink', fill: 'ivory', lw: 3, tf: slide(-140, 30, 0.04, 0.28) },
          { sh: 'M226 306 L274 306 L274 360 L226 360 Z M232 300 L280 300 L280 354 M238 294 L286 294 L286 348', tone: 'ink', lw: 3 },
          { sh: coin(H, 458, 290, 16), tone: 'gold', lw: 3 },
          { sh: 'M36 400 L504 400', tone: 'muted', lw: 1.5, at: 0.42 },
          // after reform: a balance and a stamped letter
          { sh: 'M150 600 L150 470 M100 600 L200 600 M90 482 L210 482 M90 482 L66 540 L114 540 Z M210 482 L186 540 L234 540 Z M150 464 L150 470', tone: 'ink', lw: 3.5, at: 0.48 },
          { sh: env(70, 518, 40, 22), tone: 'ink', fill: 'ivory', lw: 2.5, at: 0.56 },
          { sh: env(330, 460, 150, 100), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.68 },
          { sh: st.box, tone: 'ink', fill: 'ink', lw: 2, at: 0.78 },
          { sh: st.prof, tone: 'ivory', fill: 'ivory', lw: 1, at: 0.82 }
        ],
        labels: [
          { text: 'Distance', x: 270, y: 186, anchor: 'middle', at: 0.18 },
          { text: 'Sheets', x: 250, y: 388, anchor: 'middle', at: 0.24 },
          { text: 'Recipient', x: 458, y: 340, anchor: 'middle', at: 0.3 },
          { text: 'Weight', x: 150, y: 634, anchor: 'middle', at: 0.6 },
          { text: '1840', x: 405, y: 600, anchor: 'middle', at: 0.86 }
        ]
      };
    },
    // The sender pays before dispatch; the stamp travels with the letter.
    core1: function (H) {
      var mv = function (L) { var k = L.EP(L.t, L.T(0.45), L.T(0.8)); return { x: k * 300, y: -Math.sin(k * Math.PI) * 60 }; };
      var st = stamp(H, 134, 340, 26, 30);
      return {
        title: 'The sender pays first',
        steps: [
          { sh: house(52, 400, 1.2), tone: 'ink', lw: 3.5 },
          { sh: house(416, 400, 1.2), tone: 'ink', lw: 3.5 },
          { sh: 'M136 396 Q290 250 444 396', tone: 'accent', lw: 3, dash: [10, 9], at: 0.36 },
          { sh: coin(H, 90, 300, 18), tone: 'gold', lw: 3.5, at: 0.05, fade: [0.28, 0.36] },
          { sh: arrow(112, 300, 140, 330, 10), tone: 'gold', lw: 3, at: 0.1, fade: [0.28, 0.36] },
          { sh: env(100, 330, 70, 48), tone: 'ink', fill: 'ivory', lw: 3, at: 0.02, tf: mv },
          { sh: st.box, tone: 'ink', fill: 'ink', lw: 1.5, at: 0.22, tf: mv },
          { sh: st.prof, tone: 'ivory', fill: 'ivory', lw: 0.8, at: 0.25, tf: mv }
        ],
        labels: [
          { text: 'Sender', x: 88, y: 504, anchor: 'middle', at: 0.08 },
          { text: 'before dispatch', x: 88, y: 534, anchor: 'middle', note: true, at: 0.16 },
          { text: 'Recipient', x: 452, y: 504, anchor: 'middle', at: 0.82 }
        ]
      };
    },
    // The stamp connects the recipient's side and the postal service's side.
    deep0: function (H) {
      var st = stamp(H, 220, 250, 100, 120);
      return {
        title: 'Who the stamp connects',
        steps: [
          { sh: st.box, tone: 'ink', fill: 'ink', lw: 3 },
          { sh: st.prof, tone: 'ivory', fill: 'ivory', lw: 1.5 },
          { sh: person(110, 520, 1.2), tone: 'accent', lw: 4, at: 0.3 },
          { sh: env(60, 572, 64, 40), tone: 'ink', fill: 'ivory', lw: 3, at: 0.36 },
          { sh: 'M380 470 L380 610 L490 610 L490 470 M370 472 L500 472 L500 456 L370 456 Z M420 610 L420 572 L450 572 L450 610 M392 500 L412 500 L412 530 L392 530 Z M458 500 L478 500 L478 530 L458 530 Z', tone: 'ink', lw: 3.5, at: 0.5 },
          { sh: curveArrow(220, 340, 150, 360, 120, 440, 12), tone: 'gold', lw: 3, at: 0.62 },
          { sh: curveArrow(320, 340, 400, 360, 432, 440, 12), tone: 'gold', lw: 3, at: 0.68 }
        ],
        labels: [
          { text: 'Recipient', x: 110, y: 640, anchor: 'middle', at: 0.34 },
          { text: 'Postal service', x: 435, y: 640, anchor: 'middle', at: 0.56 }
        ]
      };
    }
  });

  // ---- ming-banknote
  function noteSheet(H, x, y, w, h) {
    return { outer: H.rect(x, y, w, h), inner: H.rect(x + 10, y + 10, w - 20, h - 20) };
  }
  function coinString(H, x, y, n, gap, r) {
    var cs = []; for (var i = 0; i < n; i++) cs.push(coin(H, x + i * gap, y, r)); return cs;
  }
  R('ming-banknote', {
    // The note names one string (guan) of 1,000 bronze cash coins and pictures coins on its surface.
    core0: function (H) {
      var ns = noteSheet(H, 60, 180, 210, 330), rows = [];
      for (var r = 0; r < 3; r++) rows.push({ sh: coinString(H, 104 + (r % 2) * 6, 330 + r * 28, 7, 20, 8), tone: 'ink', lw: 2, at: 0.2 + r * 0.05 });
      // a string of cash coins on a cord, broken in the middle to show it runs on (1,000 coins can't be drawn)
      var hang = []; for (var k = 0; k < 9; k++) if (k !== 4) hang.push(coin(H, 400, 232 + k * 34, 15));
      return {
        title: 'A note worth one string of coins',
        steps: [
          { sh: ns.outer, tone: 'ink', fill: 'wood', lw: 4 },
          { sh: ns.inner, tone: 'ink', lw: 2 },
          { sh: lines(96, 220, 138, 3, 22), tone: 'muted', lw: 3 },
          { sh: H.rect(92, 310, 146, 104), tone: 'accent', lw: 2.5, at: 0.16 }
        ].concat(rows, [
          { sh: lines(96, 442, 138, 2, 22, true), tone: 'muted', lw: 3, at: 0.36 },
          { sh: 'M400 200 L400 548', tone: 'gold', lw: 2.5, at: 0.5 },
          { sh: hang, tone: 'gold', lw: 3, at: 0.54 },
          { sh: 'M384 362 L416 354 M384 374 L416 366', tone: 'ink', lw: 3, at: 0.62 }
        ]),
        labels: [
          { text: 'Printed coins', x: 165, y: 540, anchor: 'middle', at: 0.3 },
          { text: 'One string (guan)', x: 400, y: 584, anchor: 'middle', at: 0.66 },
          { text: '1,000 bronze cash coins', x: 400, y: 612, anchor: 'middle', note: true, at: 0.72 },
          { text: 'simplified, not to scale', x: 60, y: 640, note: true, at: 0.8 }
        ]
      };
    },
    // Earlier dynasties already used paper money; the Ming note shows an authority presenting a claim.
    core1: function (H) {
      var ns = noteSheet(H, 250, 190, 190, 300);
      return {
        title: 'Paper money before the Ming',
        steps: [
          { sh: [H.rect(60, 250, 90, 140), H.rect(80, 236, 90, 140), H.rect(100, 222, 90, 140)], tone: 'muted', lw: 2.5, dash: [7, 6] },
          { sh: arrow(200, 310, 236, 310, 10), tone: 'muted', lw: 2.5 },
          { sh: ns.outer, tone: 'ink', fill: 'wood', lw: 4, at: 0.3 },
          { sh: ns.inner, tone: 'ink', lw: 2, at: 0.34 },
          { sh: lines(282, 226, 126, 4, 20), tone: 'ink', lw: 3, at: 0.4 },
          { sh: coinString(H, 296, 340, 5, 24, 9), tone: 'ink', lw: 2, at: 0.48 },
          { sh: lines(282, 382, 126, 2, 20, true), tone: 'ink', lw: 3, at: 0.52 },
          { sh: lines(282, 226, 126, 4, 20), tone: 'accent', lw: 3, at: 0.62 },
          { sh: H.rect(284, 324, 122, 32), tone: 'accent', lw: 2.5, at: 0.66 },
          { sh: lines(282, 382, 126, 2, 20, true), tone: 'accent', lw: 3, at: 0.7 }
        ],
        labels: [
          { text: 'Earlier dynasties', x: 125, y: 420, anchor: 'middle', at: 0.16 },
          { text: 'Ming', x: 345, y: 526, anchor: 'middle', at: 0.44 },
          { text: 'printed words and images,', x: 345, y: 566, anchor: 'middle', note: true, at: 0.7 },
          { text: 'an authority presenting a claim', x: 345, y: 594, anchor: 'middle', note: true, at: 0.76 }
        ]
      };
    },
    // Coins pictured; paper in the hands.
    deep0: function (H) {
      var ns = noteSheet(H, 180, 300, 180, 270), ghosts = [];
      for (var k = 0; k < 7; k++) ghosts.push(coin(H, 162 + k * 36, 210 + Math.sin(k * 0.9) * 6, 13));
      return {
        title: 'Coins pictured on paper',
        steps: [
          { sh: ns.outer, tone: 'ink', fill: 'wood', lw: 4 },
          { sh: ns.inner, tone: 'ink', lw: 2 },
          { sh: coinString(H, 216, 420, 5, 27, 10), tone: 'ink', lw: 2.5 },
          // hands holding the sheet at both sides
          { sh: 'M180 470 Q150 470 140 500 L132 560 Q140 590 176 586 L196 584 M180 470 Q196 476 196 494 L190 520', tone: 'accent', lw: 4, at: 0.26 },
          { sh: 'M360 470 Q390 470 400 500 L408 560 Q400 590 364 586 L344 584 M360 470 Q344 476 344 494 L350 520', tone: 'accent', lw: 4, at: 0.3 },
          { sh: ghosts, tone: 'gold', lw: 2.5, dash: [5, 5], at: 0.5 },
          { sh: 'M162 230 L162 280 M270 236 L270 290 M378 230 L378 280', tone: 'gold', lw: 2, dash: [4, 6], at: 0.6 }
        ],
        labels: [
          { text: 'The picture of coins', x: 270, y: 176, anchor: 'middle', at: 0.58 },
          { text: 'Paper', x: 270, y: 616, anchor: 'middle', at: 0.36 }
        ]
      };
    }
  });

  // ---- tree-ring-calendar: one shared sequence of ring widths, so every match in these drawings is real
  var RW = seq(7, 60, 4, 15);
  function ringLines(x, y, h, from, to, k) {
    var d = '', xx = x;
    for (var i = from; i < to; i++) { xx += RW[i] * k; d += 'M' + f1(xx) + ' ' + y + ' L' + f1(xx) + ' ' + (y + h) + ' '; }
    return { d: d, w: xx - x };
  }
  function stripW(from, to, k) { var w = 0; for (var i = from; i < to; i++) w += RW[i] * k; return w; }
  function rings(H, cx, cy, from, to, k) {
    var out = [], r = 6;
    for (var i = from; i < to; i++) { r += RW[i] * k; out.push(H.ell(cx, cy, r, r * 0.94)); }
    return out;
  }
  R('tree-ring-calendar', {
    // Ring widths form patterns; two trees share a run of wider and narrower rings. The strips sit 10 px lower
    // (24 Dec 2026) so the label between them and the slices touches neither.
    core0: function (H) {
      var a0 = 0, a1 = 20, b0 = 8, b1 = 28, k = 420 / stripW(0, 28, 1), xa = 60, wa = stripW(a0, a1, k), xb = xa + stripW(a0, b0, k), wb = stripW(b0, b1, k);
      var la = ringLines(xa, 430, 50, a0, a1, k), lb = ringLines(xb, 530, 50, b0, b1, k);
      var ink = [];
      for (var i = b0; i < a1; i++) { var xx = xa + stripW(a0, i + 1, k); ink.push('M' + f1(xx) + ' 480 L' + f1(xx) + ' 530'); }
      return {
        title: 'Matching ring patterns',
        steps: [
          { sh: rings(H, 150, 280, 0, 9, 1.1), tone: 'ink', lw: 2 },
          { sh: H.ell(150, 280, 12 + stripW(0, 9, 1.1), 0.94 * (12 + stripW(0, 9, 1.1))), tone: 'ink', lw: 4 },
          { sh: rings(H, 390, 280, 4, 13, 1.1), tone: 'ink', lw: 2 },
          { sh: H.ell(390, 280, 12 + stripW(4, 13, 1.1), 0.94 * (12 + stripW(4, 13, 1.1))), tone: 'ink', lw: 4 },
          { sh: H.rect(xa, 430, wa, 50), tone: 'ink', fill: 'wood', lw: 3, at: 0.3 },
          { sh: la.d, tone: 'ink', lw: 2, at: 0.34 },
          { sh: H.rect(xb, 530, wb, 50), tone: 'ink', fill: 'wood', lw: 3, at: 0.42, tf: slide(80, 0, 0.42, 0.62) },
          { sh: lb.d, tone: 'ink', lw: 2, at: 0.44, tf: slide(80, 0, 0.42, 0.62) },
          { sh: ink, tone: 'accent', lw: 2, dash: [4, 4], at: 0.66 }
        ],
        labels: [
          { text: 'Wider and narrower rings', x: 270, y: 418, anchor: 'middle', at: 0.36 },
          { text: 'Matching sequences', x: 270, y: 614, anchor: 'middle', at: 0.72 },
          { text: 'simplified', x: 36, y: 640, note: true, at: 0.8 }
        ]
      };
    },
    // A living tree overlaps older timber, which overlaps still older wood.
    core1: function (H) {
      var s1 = [30, 60], s2 = [14, 44], s3 = [0, 28], k = 420 / stripW(0, 60, 1);
      var x3 = 50, x2 = x3 + stripW(0, 14, k), x1 = x3 + stripW(0, 30, k);
      var g = function (rng, x, y) { return [H.rect(x, y, stripW(rng[0], rng[1], k), 46), ringLines(x, y, 46, rng[0], rng[1], k).d]; };
      var a = g(s1, x1, 210), b = g(s2, x2, 330), c = g(s3, x3, 450);
      var ov1 = x1 + 0, ov1w = stripW(30, 44, k), ov2 = x2, ov2w = stripW(14, 28, k);
      return {
        title: 'Overlapping timbers',
        steps: [
          { sh: a[0], tone: 'ink', fill: 'wood', lw: 3, tf: slide(60, 0, 0, 0.18) },
          { sh: a[1], tone: 'ink', lw: 1.8, tf: slide(60, 0, 0, 0.18) },
          { sh: b[0], tone: 'ink', fill: 'wood', lw: 3, at: 0.18, tf: slide(60, 0, 0.18, 0.34) },
          { sh: b[1], tone: 'ink', lw: 1.8, at: 0.2, tf: slide(60, 0, 0.18, 0.34) },
          { sh: H.rect(ov1, 256, ov1w, 74), tone: 'accent', lw: 2.5, dash: [6, 5], at: 0.36 },
          { sh: c[0], tone: 'ink', fill: 'wood', lw: 3, at: 0.42, tf: slide(60, 0, 0.42, 0.58) },
          { sh: c[1], tone: 'ink', lw: 1.8, at: 0.44, tf: slide(60, 0, 0.42, 0.58) },
          { sh: H.rect(ov2, 376, ov2w, 74), tone: 'accent', lw: 2.5, dash: [6, 5], at: 0.6 },
          { sh: arrow(470, 560, 70, 560, 14), tone: 'gold', lw: 3, at: 0.7 }
        ],
        labels: [
          { text: 'Living tree', x: x1 - 12, y: 240, anchor: 'end', at: 0.1 },
          { text: 'Older timber', x: x2 - 12, y: 360, anchor: 'end', at: 0.28 },
          { text: 'Still older wood', x: x3, y: 524, at: 0.52 },
          { text: 'beyond any one tree’s lifetime', x: 270, y: 596, anchor: 'middle', note: true, at: 0.76 },
          { text: 'simplified', x: 36, y: 640, note: true, at: 0.84 }
        ]
      };
    },
    // Two torn pieces of patterned ribbon; the shared section shows how they fit.
    deep0: function (H) {
      // ribbon pattern: a repeating run of marks with uneven spacing, so only one placement matches
      var gaps = seq(3, 24, 10, 26), pos = [0], i; for (i = 0; i < gaps.length; i++) pos.push(pos[i] + gaps[i]);
      var unit = function (x0, y, from, to) {
        var d = ''; for (var j = from; j < to; j++) { var x = x0 + pos[j] - pos[from]; d += 'M' + f1(x) + ' ' + (y + 8) + ' L' + f1(x + 6) + ' ' + (y + 28) + ' L' + f1(x) + ' ' + (y + 48) + ' '; }
        return d;
      };
      var torn = function (x, y, w, h, left, right) {
        var d = 'M' + x + ' ' + y + ' L' + (x + w) + ' ' + y, z;
        if (right) { for (z = 1; z <= 6; z++) d += ' L' + (x + w + (z % 2 ? 8 : -6)) + ' ' + f1(y + z * h / 6); } else d += ' L' + (x + w) + ' ' + (y + h);
        d += ' L' + x + ' ' + (y + h);
        if (left) { for (z = 5; z >= 0; z--) d += ' L' + (x + (z % 2 ? -8 : 6)) + ' ' + f1(y + z * h / 6); } else d += ' Z';
        return d;
      };
      var aW = pos[14] - pos[0] + 14, xA = 50, xB = xA + pos[9] - pos[0], bW = pos[22] - pos[9] + 14;
      return {
        title: 'Two pieces that fit',
        steps: [
          { sh: torn(xA, 240, aW, 56, false, true), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: unit(xA + 7, 240, 0, 14), tone: 'accent', lw: 3 },
          { sh: torn(xB, 380, bW, 56, true, false), tone: 'ink', fill: 'wood', lw: 3, at: 0.12, tf: slide(60, 40, 0.12, 0.3) },
          { sh: unit(xB + 7, 380, 9, 22), tone: 'accent', lw: 3, at: 0.14, tf: slide(60, 40, 0.12, 0.3) },
          { sh: H.rect(xB, 226, pos[14] - pos[9] + 14, 224), tone: 'gold', lw: 3, dash: [8, 6], at: 0.5 },
          { sh: arrow(xB + 30, 344, xB + 30, 310, 10), tone: 'gold', lw: 3, at: 0.58 }
        ],
        labels: [
          { text: 'Shared section', x: xB + (pos[14] - pos[9] + 14) / 2, y: 488, anchor: 'middle', at: 0.62 }
        ]
      };
    }
  });

  // Deep dive only (src/long.js): figures for the two "Look closer" paragraphs the Shorts don't reach.
  // Registered as extra scenes, so no Short's default sentences or figures change.
  if (E.registerExtra) E.registerExtra('tree-ring-calendar', {
    // A living tree's dated rings; an older beam shares part of the pattern; matching places the beam's older
    // rings on the calendar too; more overlapping samples reach further back; wood in old buildings helps.
    deep1: function (H) {
      var t0 = 22, t1 = 50, b0 = 6, b1 = 32, k = 420 / stripW(b0, t1, 1), x0 = 60;
      var xt = x0 + stripW(b0, t0, k), wt = stripW(t0, t1, k), wb = stripW(b0, b1, k), ws = stripW(t0, b1, k), wo = stripW(b0, t0, k);
      var tree = ringLines(xt, 214, 46, t0, t1, k), beam = ringLines(x0, 344, 46, b0, b1, k);
      // dated rings: a short tick under each of the living tree's rings
      var ticks = '', xx = xt;
      for (var i = t0; i < t1; i++) { xx += RW[i] * k; ticks += 'M' + f1(xx) + ' 262 L' + f1(xx) + ' 272 '; }
      var known = 'M' + xt + ' 278 L' + f1(xt + wt) + ' 278';
      // the beam's older rings, now on the same calendar: the tick row carried on to the left
      var older = '', xo = x0;
      for (var j = b0; j < t0; j++) { xo += RW[j] * k; older += 'M' + f1(xo) + ' 398 L' + f1(xo) + ' 408 '; }
      // an old building with its roof beam picked out
      var bx = 330, by = 470;
      var bldg = 'M' + bx + ' 600 L' + bx + ' 520 L' + (bx + 140) + ' 520 L' + (bx + 140) + ' 600 Z M' + (bx + 54) + ' 600 L' + (bx + 54) + ' 556 L' + (bx + 86) + ' 556 L' + (bx + 86) + ' 600';
      var roof = 'M' + (bx - 14) + ' 522 L' + (bx + 70) + ' ' + by + ' L' + (bx + 154) + ' 522';
      return {
        title: 'Placing an older beam',
        steps: [
          { sh: H.rect(xt, 214, wt, 46), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: tree.d, tone: 'ink', lw: 1.8 },
          { sh: 'M' + f1(xt + wt) + ' 206 Q' + f1(xt + wt + 10) + ' 237 ' + f1(xt + wt) + ' 268', tone: 'ink', lw: 4 },
          { sh: ticks, tone: 'accent', lw: 2, at: 0.08 },
          { sh: known, tone: 'accent', lw: 2.5, at: 0.1 },
          { sh: H.rect(x0, 344, wb, 46), tone: 'ink', fill: 'wood', lw: 3, at: 0.2, tf: slide(-70, 0, 0.2, 0.36) },
          { sh: beam.d, tone: 'ink', lw: 1.8, at: 0.22, tf: slide(-70, 0, 0.2, 0.36) },
          { sh: [H.rect(xt, 207, ws, 53), H.rect(xt, 340, ws, 54)], tone: 'gold', lw: 3, dash: [8, 6], at: 0.4 },
          { sh: 'M' + f1(xt + ws / 2) + ' 276 L' + f1(xt + ws / 2) + ' 308', tone: 'gold', lw: 2.5, dash: [4, 5], at: 0.46 },
          { sh: older, tone: 'accent', lw: 2, at: 0.52 },
          { sh: 'M' + x0 + ' 414 L' + f1(x0 + wo) + ' 414', tone: 'accent', lw: 2.5, at: 0.54 },
          { sh: arrow(f1(x0 + wo + 30), 440, 70, 440, 12), tone: 'gold', lw: 3, at: 0.66 },
          { sh: bldg, tone: 'ink', fill: 'wood', fillAlpha: 0.5, lw: 3.5, at: 0.76 },
          { sh: 'M' + (bx + 16) + ' 536 L' + (bx + 40) + ' 536 L' + (bx + 40) + ' 558 L' + (bx + 16) + ' 558 Z M' + (bx + 28) + ' 536 L' + (bx + 28) + ' 558 M' + (bx + 16) + ' 547 L' + (bx + 40) + ' 547 M' + (bx + 100) + ' 536 L' + (bx + 124) + ' 536 L' + (bx + 124) + ' 558 L' + (bx + 100) + ' 558 Z M' + (bx + 112) + ' 536 L' + (bx + 112) + ' 558 M' + (bx + 100) + ' 547 L' + (bx + 124) + ' 547 M' + (bx - 16) + ' 602 L' + (bx + 156) + ' 602', tone: 'ink', lw: 2, at: 0.8 },
          { sh: roof, tone: 'ink', lw: 3.5, at: 0.78 },
          { sh: 'M' + (bx - 4) + ' 516 L' + (bx + 144) + ' 516', tone: 'accent', lw: 6, at: 0.84 }
        ],
        labels: [
          { text: 'Living tree', x: xt - 12, y: 244, anchor: 'end', at: 0.04 },
          { text: 'known dates', x: xt + wt / 2, y: 304, anchor: 'middle', note: true, at: 0.14 },
          { text: 'Older wooden beam', x: x0, y: 330, at: 0.3 },
          { text: 'Shared rings', x: xt + ws / 2, y: 192, anchor: 'middle', at: 0.44 },
          { text: 'on a calendar too', x: x0, y: 470, note: true, at: 0.6 },
          { text: 'further into the past', x: x0, y: 498, note: true, at: 0.7 },
          { text: 'Old buildings', x: bx + 70, y: 632, anchor: 'middle', at: 0.86 },
          { text: 'simplified', x: 36, y: 640, note: true, at: 0.9 }
        ]
      };
    },
    // Rings answer when the wood grew; buildings and objects such as pottery help explain how people used it.
    // A ring count gives a length of time; a matching pattern helps locate that time in history.
    deep2: function (H) {
      var sl = rings(H, 118, 262, 0, 7, 1.0), so = 12 + stripW(0, 7, 1.0);
      var hx = 236, hy = 206;
      var pot = 'M410 214 Q406 228 416 236 Q376 262 386 308 Q396 338 424 338 Q452 338 462 308 Q472 262 432 236 Q442 228 438 214 Z';
      // rim, neck ring, two bands and a zigzag between them, and a line under the shoulder
      var potBand = 'M404 214 L444 214 M414 236 L434 236 M390 276 L458 276 M388 294 L460 294 M392 315 Q424 324 456 315', zz = 'M394 290';
      for (var zx = 394, zi = 0; zx <= 454; zx += 6, zi++) zz += ' L' + zx + ' ' + (zi % 2 ? 280 : 290);
      potBand += ' ' + zz;
      var span = 196, y1 = 470, y2 = 576, xs = 150;
      var bracket = function (x, y) { return 'M' + x + ' ' + (y - 12) + ' L' + x + ' ' + (y + 12) + ' M' + (x + span) + ' ' + (y - 12) + ' L' + (x + span) + ' ' + (y + 12) + ' ' + arrow(x + span / 2, y, x + 4, y, 10) + ' ' + arrow(x + span / 2, y, x + span - 4, y, 10); };
      var axis = 'M60 ' + y2 + ' L480 ' + y2, axTicks = '';
      for (var ax = 80; ax <= 460; ax += 38) axTicks += 'M' + ax + ' ' + (y2 - 7) + ' L' + ax + ' ' + (y2 + 7) + ' ';
      var placed = 'M' + (xs + 72) + ' ' + y2 + ' L' + (xs + 72 + span) + ' ' + y2;
      return {
        title: 'When, and how it was used',
        steps: [
          { sh: sl, tone: 'ink', lw: 2 },
          { sh: H.ell(118, 262, so, so * 0.94), tone: 'ink', fill: 'wood', fillAlpha: 0.5, lw: 4 },
          // a timber-framed house and a clay pot, drawn with the same wood wash and fine lines as the slice
          { sh: house(hx, hy, 1.5), tone: 'ink', fill: 'wood', fillAlpha: 0.5, lw: 4, at: 0.16 },
          { sh: 'M266 219 L296 219 M251 232 L311 232 M246 252 L326 252 M244 256 L260 256 L260 272 L244 272 Z M252 256 L252 272 M244 264 L260 264 M300 256 L316 256 L316 272 L300 272 Z M308 256 L308 272 M300 264 L316 264', tone: 'ink', lw: 2, at: 0.18 },
          { sh: 'M302 228 L302 210 L312 210 L312 236', tone: 'ink', lw: 3, at: 0.19 },
          { sh: 'M222 298 L340 298', tone: 'muted', lw: 2, at: 0.19 },
          { sh: pot, tone: 'ink', fill: 'wood', fillAlpha: 0.5, lw: 4, at: 0.2 },
          { sh: potBand, tone: 'ink', lw: 2, at: 0.22 },
          { sh: 'M410 337 L413 345 L435 345 L438 337', tone: 'ink', lw: 3, at: 0.23 },
          { sh: bracket(xs, y1), tone: 'ink', lw: 3, at: 0.62 },
          { sh: axis, tone: 'ink', lw: 3, at: 0.74 },
          { sh: axTicks, tone: 'muted', lw: 2, at: 0.76 },
          { sh: bracket(xs, y1), tone: 'gold', lw: 3, at: 0.8, tf: function (L) { var k = L.EP(L.t, L.T(0.8), L.T(0.9)); return { x: 72 * k, y: (y2 - y1) * k }; } },
          { sh: placed, tone: 'accent', lw: 6, at: 0.9 }
        ],
        labels: [
          { text: 'Rings', x: 118, y: 366, anchor: 'middle', at: 0.1 },
          { text: 'when the wood grew', x: 118, y: 394, anchor: 'middle', note: true, at: 0.42 },
          { text: 'Buildings', x: hx + 45, y: 366, anchor: 'middle', at: 0.2 },
          { text: 'Pottery', x: 424, y: 366, anchor: 'middle', at: 0.24 },
          { text: 'how people used it', x: 352, y: 394, anchor: 'middle', note: true, at: 0.5 },
          { text: 'Ring count', x: 60, y: 440, at: 0.62 },
          { text: 'a length of time', x: xs + span + 14, y: y1 + 6, note: true, at: 0.66 },
          { text: 'Matching pattern', x: 60, y: y2 - 28, at: 0.84 },
          { text: 'located in history', x: 270, y: y2 + 44, anchor: 'middle', note: true, at: 0.92 }
        ]
      };
    }
  });

  // ===================================================================== batch 2
  // ---- coral-partners: a polyp in section, simplified and not to scale
  function polyp(H, cx, base, w, h) {
    var l = cx - w / 2, r = cx + w / 2, top = base - h;
    var body = 'M' + l + ' ' + base + ' L' + l + ' ' + (top + 20) + ' Q' + l + ' ' + top + ' ' + (l + 20) + ' ' + top + ' L' + (r - 20) + ' ' + top + ' Q' + r + ' ' + top + ' ' + r + ' ' + (top + 20) + ' L' + r + ' ' + base;
    var inner = 'M' + (l + 14) + ' ' + base + ' L' + (l + 14) + ' ' + (top + 30) + ' Q' + (l + 14) + ' ' + (top + 14) + ' ' + (l + 30) + ' ' + (top + 14) + ' L' + (r - 30) + ' ' + (top + 14) + ' Q' + (r - 14) + ' ' + (top + 14) + ' ' + (r - 14) + ' ' + (top + 30) + ' L' + (r - 14) + ' ' + base;
    var tent = '', n = 5;
    for (var i = 0; i < n; i++) {
      var x = l + 22 + i * (w - 44) / (n - 1), lean = (i - (n - 1) / 2) * 14;
      tent += 'M' + f1(x) + ' ' + top + ' Q' + f1(x + lean * 0.4) + ' ' + (top - 40) + ' ' + f1(x + lean) + ' ' + (top - 70) + ' ';
    }
    var skel = H.rect(l - 30, base, w + 60, 50), hatch = '';
    for (var hx = l - 20; hx < r + 12; hx += 18) hatch += 'M' + hx + ' ' + (base + 50) + ' L' + (hx + 16) + ' ' + base + ' ';
    var alg = []; var pts = seq(11, 40, 0, 1);
    for (var k = 0; k < 20; k++) alg.push(H.circle(f1(l + 22 + pts[k] * (w - 44)), f1(top + 26 + pts[k + 20] * (h - 40)), 4));
    return { body: body, inner: inner, tent: tent, skel: skel, hatch: hatch, algae: alg, top: top };
  }
  R('coral-partners', {
    // Coral gives shelter and materials; algae use sunlight to make food and share some.
    core0: function (H) {
      var P1 = polyp(H, 170, 560, 180, 210);
      return {
        title: 'Coral and algae as partners',
        steps: [
          { sh: P1.skel, tone: 'ink', fill: 'ivory', lw: 3 },
          { sh: P1.hatch, tone: 'muted', lw: 1.5 },
          { sh: P1.body, tone: 'ink', fill: 'wood', lw: 4 },
          { sh: P1.tent, tone: 'ink', lw: 4 },
          { sh: P1.inner, tone: 'muted', lw: 2 },
          { sh: P1.algae, tone: 'gold', fill: 'gold', lw: 1.5, at: 0.18 },
          // the exchange, drawn as a small loop beside the coral
          { sh: H.circle(410, 320, 44), tone: 'ink', lw: 3.5, at: 0.3 },
          { sh: H.circle(410, 520, 30), tone: 'gold', fill: 'gold', fillAlpha: 0.35, lw: 3.5, at: 0.32 },
          { sh: 'M248 470 L374 516', tone: 'gold', lw: 2, dash: [5, 6], at: 0.34 },
          { sh: curveArrow(370, 356, 336, 420, 384, 494, 11), tone: 'accent', lw: 3, at: 0.38 },
          { sh: curveArrow(436, 494, 486, 420, 446, 360, 11), tone: 'accent', lw: 3, at: 0.6 },
          { sh: H.circle(470, 196, 20), tone: 'gold', lw: 3, at: 0.5 },
          { sh: 'M470 166 L470 158 M470 226 L470 234 M440 196 L432 196 M500 196 L508 196', tone: 'gold', lw: 3, at: 0.52 },
          { sh: arrow(452, 214, 422, 488, 11), tone: 'gold', lw: 2.5, dash: [8, 6], at: 0.54 }
        ],
        labels: [
          { text: 'Coral', x: 410, y: 326, anchor: 'middle', tone: 'ink', at: 0.34 },
          { text: 'Algae', x: 410, y: 584, anchor: 'middle', at: 0.36 },
          { text: 'microscopic', x: 410, y: 610, anchor: 'middle', note: true, at: 0.4 },
          { text: 'shelter,', x: 352, y: 412, anchor: 'end', note: true, at: 0.44 },
          { text: 'materials', x: 352, y: 436, anchor: 'end', note: true, at: 0.46 },
          { text: 'food', x: 500, y: 420, anchor: 'end', note: true, at: 0.64 },
          { text: 'sunlight', x: 440, y: 160, anchor: 'end', note: true, at: 0.56 },
          { text: 'simplified, not to scale', x: 36, y: 652, note: true, at: 0.8 }
        ]
      };
    },
    // Warm water: the algae are lost, pale tissue shows the white skeleton. It can recover.
    core1: function (H) {
      var A = polyp(H, 140, 440, 150, 170), B = polyp(H, 400, 440, 150, 170);
      return {
        title: 'Losing the algae',
        steps: [
          { sh: [A.skel, B.skel], tone: 'ink', fill: 'ivory', lw: 3 },
          { sh: [A.body, A.tent], tone: 'ink', fill: 'wood', lw: 3.5 },
          { sh: A.algae, tone: 'gold', fill: 'gold', lw: 1.5 },
          { sh: arrow(232, 360, 304, 360, 12), tone: 'accent', lw: 3.5, at: 0.18 },
          // thermometer for unusually warm water
          { sh: 'M262 300 L262 240 Q262 228 270 228 Q278 228 278 240 L278 300 M270 296 L270 260', tone: 'ink', lw: 3, at: 0.2 },
          { sh: H.circle(270, 310, 13), tone: 'accent', fill: 'accent', lw: 3, at: 0.22 },
          { sh: [B.body, B.tent], tone: 'muted', lw: 3, dash: [6, 5], at: 0.3 },
          { sh: B.hatch, tone: 'ink', lw: 2, at: 0.36 },
          { sh: curveArrow(400, 570, 270, 624, 150, 572, 12), tone: 'accent', lw: 3, dash: [8, 6], at: 0.66 }
        ],
        labels: [
          { text: 'Unusually warm water', x: 270, y: 186, anchor: 'middle', at: 0.24 },
          { text: 'White skeleton', x: 400, y: 520, anchor: 'middle', at: 0.44 },
          { text: 'coral bleaching', x: 400, y: 546, anchor: 'middle', note: true, at: 0.48 },
          { text: 'can recover if conditions improve', x: 270, y: 652, anchor: 'middle', note: true, at: 0.72 }
        ],
        anim: function (ctx, L) {
          // the algae leaving the pale coral
          if (L.f < 0.28) return; var k = L.EP(L.t, L.T(0.28), L.T(0.5)), pts = seq(19, 24, 0, 1);
          ctx.fillStyle = L.C.gold;
          for (var i = 0; i < 12; i++) { ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(345 + pts[i] * 110, 300 + pts[i + 12] * 120 - k * 70, 4, 0, Math.PI * 2); ctx.fill(); }
          ctx.globalAlpha = 1;
        }
      };
    },
    // Two ways of getting energy in one patch of tissue: tentacles catch food, algae use light.
    deep0: function (H) {
      var P1 = polyp(H, 270, 560, 200, 200);
      return {
        title: 'Two ways to get energy',
        steps: [
          { sh: P1.skel, tone: 'ink', fill: 'ivory', lw: 3 },
          { sh: P1.body, tone: 'ink', fill: 'wood', lw: 4 },
          { sh: P1.tent, tone: 'accent', lw: 5 },
          { sh: P1.algae, tone: 'gold', fill: 'gold', lw: 1.5, at: 0.2 },
          { sh: 'M470 330 L404 384 M490 352 L420 410 M500 386 L430 436', tone: 'gold', lw: 3, at: 0.46 }
        ],
        labels: [
          { text: 'Tentacles catch food', x: 50, y: 200, at: 0.3 },
          { text: 'Algae use light', x: 500, y: 316, anchor: 'end', at: 0.52 },
          { text: 'two different organisms', x: 270, y: 652, anchor: 'middle', note: true, at: 0.7 }
        ],
        anim: function (ctx, L) {
          // a speck of food drifting to a tentacle tip
          if (L.f < 0.22) return; var k = L.EP(L.t, L.T(0.22), L.T(0.42));
          ctx.fillStyle = L.C.ink; ctx.beginPath(); ctx.arc(120 + k * 74, 230 + k * 52 + Math.sin(k * 6) * 6, 5, 0, Math.PI * 2); ctx.fill();
        }
      };
    }
  });

  // ---- basalt-columns
  function hexNet(cx, cy, r, cols, rows, wob) {
    // a top-down network of mostly six-sided cells, with a little irregularity
    var d = '', w = Math.sqrt(3) * r, ws = seq(wob || 5, cols * rows * 6, wob ? -r * 0.12 : 0, wob ? r * 0.12 : 0), q = 0;
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var x = cx + (i - (cols - 1) / 2) * w + (j % 2 ? w / 2 : 0), y = cy + (j - (rows - 1) / 2) * r * 1.5;
      for (var k = 0; k <= 6; k++) { var a = Math.PI / 6 + k * Math.PI / 3, rr = r + ws[q + (k % 6)]; d += (k ? ' L' : 'M') + f1(x + rr * Math.cos(a)) + ' ' + f1(y + rr * Math.sin(a)); }
      q += 6; d += ' ';
    }
    return d;
  }
  function poly(cx, cy, r, n, rot, sq) { var d = ''; for (var k = 0; k <= n; k++) { var a = (rot || 0) + k * 2 * Math.PI / n; d += (k ? ' L' : 'M') + f1(cx + r * Math.cos(a)) + ' ' + f1(cy + r * (sq || 0.45) * Math.sin(a)); } return d; }
  R('basalt-columns', {
    // Cooling lava contracts and cracks into polygons; the cracks extend inward as columns.
    core0: function (H) {
      var cracks = [];
      for (var x = 96; x <= 444; x += 58) cracks.push({ sh: 'M' + x + ' 440 L' + x + ' 620', tone: 'ink', lw: 3, at: 0.5 + (x - 96) / 58 * 0.02, dur: 3 });
      return {
        title: 'Cooling lava cracks',
        steps: [
          { sh: hexNet(270, 240, 28, 7, 3, 0), tone: 'ink', lw: 3 },
          { sh: H.rect(66, 440, 408, 180), tone: 'ink', fill: 'wood', lw: 4, at: 0.36 },
          { sh: 'M120 432 Q112 418 120 404 Q128 390 120 376 M270 432 Q262 418 270 404 Q278 390 270 376 M420 432 Q412 418 420 404 Q428 390 420 376', tone: 'accent', lw: 3, at: 0.4 }
        ].concat(cracks),
        labels: [
          { text: 'A network of polygons', x: 270, y: 344, anchor: 'middle', at: 0.18 },
          { text: 'top view', x: 36, y: 344, note: true, at: 0.2 },
          { text: 'heat escapes', x: 345, y: 404, anchor: 'middle', note: true, at: 0.44 },
          { text: 'Cracks extend as cooling continues inward', x: 270, y: 652, anchor: 'middle', note: true, at: 0.64 }
        ]
      };
    },
    // Many six-sided columns, some five-sided; nobody cut or stacked them.
    core1: function (H) {
      var cols = [[90, 6, 420], [150, 6, 400], [210, 5, 430], [270, 6, 380], [330, 6, 410], [390, 5, 390], [450, 6, 425]];
      var sides = [], tops = [];
      cols.forEach(function (c, i) {
        var x = c[0], top = c[2], r = 30;
        sides.push('M' + (x - r) + ' ' + top + ' L' + (x - r) + ' 610 M' + (x + r) + ' ' + top + ' L' + (x + r) + ' 610');
        tops.push({ sh: poly(x, top, r, c[1], c[1] === 6 ? 0 : -Math.PI / 2), tone: c[1] === 5 ? 'accent' : 'ink', fill: c[1] === 5 ? 'wood' : 'ivory', lw: 3, at: 0.3 + i * 0.03 });
      });
      return {
        title: 'Mostly six-sided columns',
        steps: [{ sh: sides, tone: 'ink', lw: 3 }, { sh: 'M50 610 L490 610', tone: 'ink', lw: 4 }].concat(tops, [
          { sh: poly(150, 230, 40, 6, 0, 1), tone: 'ink', lw: 3, at: 0.6 },
          { sh: poly(390, 232, 40, 5, -Math.PI / 2, 1), tone: 'accent', lw: 3, at: 0.66 }
        ]),
        labels: [
          { text: 'Six sides', x: 150, y: 318, anchor: 'middle', at: 0.64 },
          { text: 'Five sides', x: 390, y: 318, anchor: 'middle', at: 0.7 },
          { text: 'simplified', x: 36, y: 652, note: true, at: 0.8 }
        ]
      };
    },
    // Columns grow perpendicular to the cooling surface.
    deep0: function (H) {
      var up = '', side = '';
      for (var x = 76; x <= 236; x += 32) up += 'M' + x + ' 260 L' + x + ' 560 ';
      for (var y = 280; y <= 540; y += 32) side += 'M300 ' + y + ' L460 ' + y + ' ';
      return {
        title: 'Columns across the cooling surface',
        steps: [
          { sh: 'M60 260 L252 260', tone: 'accent', lw: 6 },
          { sh: arrow(156, 252, 156, 196, 12), tone: 'accent', lw: 3 },
          { sh: up, tone: 'ink', lw: 3, at: 0.14, dur: 2.5 },
          { sh: 'M60 560 L252 560', tone: 'ink', lw: 2 },
          { sh: 'M460 264 L460 556', tone: 'accent', lw: 6, at: 0.45 },
          { sh: arrow(468, 410, 500, 410, 10), tone: 'accent', lw: 3, at: 0.47 },
          { sh: side, tone: 'ink', lw: 3, at: 0.52, dur: 2.5 }
        ],
        labels: [
          { text: 'Cooling surface', x: 156, y: 184, anchor: 'middle', at: 0.1 },
          { text: 'upright columns', x: 156, y: 600, anchor: 'middle', note: true, at: 0.3 },
          { text: 'a different cooling boundary', x: 380, y: 600, anchor: 'middle', note: true, at: 0.64 },
          { text: 'simplified', x: 36, y: 652, note: true, at: 0.8 }
        ]
      };
    }
  });

  // ---- autumn-pigments: leaf colours drawn as blends; amounts are not measured
  var LEAF = { green: '#5E7F3E', yellow: '#D9A62E', red: '#A23A2E' };
  function leaf(cx, top, s) {
    var y = function (v) { return f1(top + v * s); }, x = function (v) { return f1(cx + v * s); };
    return { out: 'M' + x(0) + ' ' + y(400) + ' Q' + x(-120) + ' ' + y(280) + ' ' + x(-80) + ' ' + y(130) + ' Q' + x(-50) + ' ' + y(40) + ' ' + x(0) + ' ' + y(0) + ' Q' + x(50) + ' ' + y(40) + ' ' + x(80) + ' ' + y(130) + ' Q' + x(120) + ' ' + y(280) + ' ' + x(0) + ' ' + y(400) + ' Z',
      veins: 'M' + x(0) + ' ' + y(440) + ' L' + x(0) + ' ' + y(30) + ' M' + x(0) + ' ' + y(320) + ' L' + x(-60) + ' ' + y(250) + ' M' + x(0) + ' ' + y(320) + ' L' + x(60) + ' ' + y(250) + ' M' + x(0) + ' ' + y(230) + ' L' + x(-55) + ' ' + y(160) + ' M' + x(0) + ' ' + y(230) + ' L' + x(55) + ' ' + y(160) + ' M' + x(0) + ' ' + y(140) + ' L' + x(-34) + ' ' + y(90) + ' M' + x(0) + ' ' + y(140) + ' L' + x(34) + ' ' + y(90) };
  }
  function leafPaint(ctx, L, H, lf, layers) {
    // layers: [[colour, alpha]] painted in order inside the leaf outline
    var sh = H.shape(lf.out); ctx.save(); H.trace(ctx, sh); ctx.clip();
    layers.forEach(function (ly) { if (ly[1] <= 0) return; ctx.globalAlpha = ly[1]; ctx.fillStyle = ly[0]; ctx.fillRect(0, 0, 540, 960); });
    ctx.restore(); ctx.globalAlpha = 1;
    H.strokeOn(ctx, sh, 1, 4, L.C.ink); H.strokeOn(ctx, H.shape(lf.veins), 1, 2.5, L.C.ink);
  }
  R('autumn-pigments', {
    // Chlorophyll breaks down; carotenoids that were already there become easier to see.
    core0: function (H) {
      var lf = leaf(270, 190, 1);
      return {
        title: 'Green fades, yellow shows',
        steps: [{ sh: lf.out, tone: 'ink', lw: 4, dur: 2 }, { sh: lf.veins, tone: 'ink', lw: 2.5, at: 0.06 }],
        under: null,
        anim: function (ctx, L) {
          if (L.f < 0.12) return; var on = L.EP(L.t, L.T(0.12), L.T(0.2)), g = 1 - L.EP(L.t, L.T(0.45), L.T(0.75));
          leafPaint(ctx, L, H, lf, [[LEAF.yellow, on], [LEAF.green, on * g]]);
        },
        labels: [
          { text: 'Chlorophyll', x: 360, y: 300, tone: LEAF.green, at: 0.2 },
          { text: 'Carotenoids', x: 360, y: 470, tone: '#9A6E12', at: 0.7 },
          { text: 'present alongside', x: 360, y: 498, note: true, at: 0.74 },
          { text: 'the green', x: 360, y: 524, note: true, at: 0.76 }
        ]
      };
    },
    // Red and purple anthocyanins are made during autumn; light and temperature play a part.
    core1: function (H) {
      var lf = leaf(250, 176, 0.92);
      return {
        title: 'New red pigments',
        steps: [
          { sh: lf.out, tone: 'ink', lw: 4, dur: 2 }, { sh: lf.veins, tone: 'ink', lw: 2.5, at: 0.05 },
          { sh: H.circle(430, 230, 22), tone: 'gold', lw: 3, at: 0.6 },
          { sh: 'M430 196 L430 186 M430 264 L430 274 M396 230 L386 230 M464 230 L474 230', tone: 'gold', lw: 3, at: 0.62 },
          { sh: 'M422 420 L422 362 Q422 352 430 352 Q438 352 438 362 L438 420', tone: 'ink', lw: 3, at: 0.68 },
          { sh: H.circle(430, 430, 12), tone: 'accent', fill: 'accent', lw: 3, at: 0.7 }
        ],
        anim: function (ctx, L) {
          if (L.f < 0.1) return; var on = L.EP(L.t, L.T(0.1), L.T(0.18)), g = 1 - L.EP(L.t, L.T(0.2), L.T(0.5)), r = L.EP(L.t, L.T(0.25), L.T(0.55));
          leafPaint(ctx, L, H, lf, [[LEAF.yellow, on], [LEAF.green, on * g], [LEAF.red, on * r * 0.9]]);
        },
        labels: [
          { text: 'Anthocyanins', x: 250, y: 622, anchor: 'middle', tone: LEAF.red, at: 0.42 },
          { text: 'made during autumn', x: 250, y: 650, anchor: 'middle', note: true, at: 0.46 },
          { text: 'Light', x: 430, y: 312, anchor: 'middle', at: 0.66 },
          { text: 'Temperature', x: 430, y: 478, anchor: 'middle', at: 0.74 }
        ]
      };
    },
    // Same season, two routes: one leaf mainly reveals colour, the other also makes new colour.
    deep0: function (H) {
      var a = leaf(140, 200, 0.78), b = leaf(400, 200, 0.78);
      return {
        title: 'Two routes to autumn color',
        steps: [{ sh: [a.out, b.out], tone: 'ink', lw: 4, dur: 2 }],
        anim: function (ctx, L) {
          if (L.f < 0.08) return; var on = L.EP(L.t, L.T(0.08), L.T(0.16)), g = 1 - L.EP(L.t, L.T(0.2), L.T(0.5)), r = L.EP(L.t, L.T(0.3), L.T(0.6));
          leafPaint(ctx, L, H, a, [[LEAF.yellow, on], [LEAF.green, on * g]]);
          leafPaint(ctx, L, H, b, [[LEAF.yellow, on], [LEAF.green, on * g], [LEAF.red, on * r * 0.9]]);
        },
        labels: [
          { text: 'mainly reveals', x: 140, y: 590, anchor: 'middle', note: true, at: 0.5 },
          { text: 'existing color', x: 140, y: 618, anchor: 'middle', note: true, at: 0.52 },
          { text: 'also contains newly', x: 400, y: 590, anchor: 'middle', note: true, at: 0.62 },
          { text: 'produced color', x: 400, y: 618, anchor: 'middle', note: true, at: 0.64 }
        ]
      };
    }
  });

  // ---- stainless-surface: the film is drawn far thicker than it really is
  function steelBlock(H, x, y, w, h) {
    var hatch = ''; for (var hx = x + 10; hx < x + w + h; hx += 22) { var x0 = Math.max(x, hx - h), y0 = hx - h < x ? y + h - (hx - x) : y; hatch += 'M' + f1(Math.min(hx, x + w)) + ' ' + f1(hx > x + w ? y + (hx - x - w) : y) + ' L' + f1(x0) + ' ' + f1(hx - h < x ? y + (hx - x) : y + h) + ' '; }
    return { box: H.rect(x, y, w, h), hatch: hatch };
  }
  R('stainless-surface', {
    // Chromium in the steel helps form a thin oxide film that limits corrosion. Not paint.
    core0: function (H) {
      var b = steelBlock(H, 70, 360, 400, 220), dots = [], p = seq(4, 28, 0, 1);
      for (var i = 0; i < 14; i++) dots.push(H.circle(f1(90 + p[i] * 360), f1(390 + p[i + 14] * 170), 6));
      return {
        title: 'A thin protective film',
        steps: [
          { sh: b.box, tone: 'ink', fill: 'ivory', lw: 4 },
          { sh: b.hatch, tone: 'muted', lw: 1.5 },
          { sh: dots, tone: 'accent', fill: 'accent', lw: 2, at: 0.16 },
          { sh: H.rect(70, 348, 400, 12), tone: 'accent', fill: 'gold', lw: 2.5, at: 0.34 },
          { sh: arrow(470, 290, 420, 342, 12), tone: 'ink', lw: 3, at: 0.44 }
        ],
        labels: [
          { text: 'Stainless steel', x: 470, y: 612, anchor: 'end', at: 0.08 },
          { text: 'Chromium', x: 70, y: 612, at: 0.2 },
          { text: 'Thin protective oxide film', x: 476, y: 280, anchor: 'end', at: 0.42 },
          { text: 'part of the material, not paint', x: 270, y: 230, anchor: 'middle', note: true, at: 0.6 },
          { text: 'simplified; film drawn far thicker than it is', x: 36, y: 646, note: true, at: 0.76 }
        ]
      };
    },
    // A scratch breaks the film; where oxygen is available, the film can form again.
    core1: function (H) {
      var b = steelBlock(H, 70, 380, 400, 200);
      var heal = function (L) { return {}; };
      return {
        title: 'A scratch, then a new film',
        steps: [
          { sh: 'M70 380 L240 380 L270 430 L300 380 L470 380 L470 580 L70 580 Z', tone: 'ink', fill: 'ivory', lw: 4 },
          { sh: b.hatch, tone: 'muted', lw: 1.5 },
          { sh: 'M70 368 L236 368 L236 380 L70 380 Z M304 368 L470 368 L470 380 L304 380 Z', tone: 'accent', fill: 'gold', lw: 2.5, at: 0.1 },
          { sh: 'M242 378 L270 428 L298 378', tone: 'gold', lw: 7, at: 0.58, dur: 3 },
          { sh: [arrow(200, 240, 248, 360, 12), arrow(340, 240, 292, 360, 12)], tone: 'ink', lw: 3, at: 0.44 }
        ],
        labels: [
          { text: 'Scratch', x: 270, y: 470, anchor: 'middle', at: 0.2 },
          { text: 'Oxygen', x: 270, y: 226, anchor: 'middle', at: 0.46 },
          { text: 'the film can form again', x: 270, y: 624, anchor: 'middle', note: true, at: 0.66 },
          { text: 'simplified; not immune to damage', x: 36, y: 652, note: true, at: 0.8 }
        ]
      };
    },
    // Corrosion begins at the boundary where metal meets its environment.
    deep0: function (H) {
      var b = steelBlock(H, 130, 300, 280, 200);
      return {
        title: 'Where metal meets its surroundings',
        steps: [
          { sh: b.box, tone: 'ink', fill: 'ivory', lw: 4 },
          { sh: b.hatch, tone: 'muted', lw: 1.5 },
          { sh: H.rect(120, 290, 300, 220), tone: 'accent', lw: 4, dash: [10, 8], at: 0.4 }
        ],
        labels: [
          { text: 'Steel', x: 270, y: 410, anchor: 'middle', tone: 'ink', at: 0.2 },
          { text: 'Environment', x: 270, y: 240, anchor: 'middle', at: 0.3 },
          { text: 'where metal meets its environment', x: 270, y: 560, anchor: 'middle', note: true, at: 0.5 }
        ]
      };
    }
  });

  // ===================================================================== batch 3
  // ---- qr-recovery: a QR-style grid, simplified; not a working code
  function qrModules(n, seed) {
    var r = seq(seed, n * n, 0, 1), on = [];
    var finder = function (i, j) {
      var inF = function (a, b) { return i >= a && i < a + 7 && j >= b && j < b + 7; };
      if (inF(0, 0) || inF(0, n - 7) || inF(n - 7, 0)) {
        var a = i < 7 ? 0 : n - 7, b = j < 7 ? 0 : n - 7, di = i - a, dj = j - b;
        return (di === 0 || di === 6 || dj === 0 || dj === 6 || (di >= 2 && di <= 4 && dj >= 2 && dj <= 4)) ? 1 : 0;
      }
      if (i < 8 && (j < 8 || j >= n - 8) || i >= n - 8 && j < 8) return 0;
      return -1;
    };
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { var f = finder(i, j); on.push(f === -1 ? (r[i * n + j] > 0.52 ? 2 : 0) : f); }
    return on;
  }
  var QR = { n: 21, x: 99, y: 186, m: 16 };
  function qrDraw(ctx, L, k, ecCol, hideFn) {
    var mods = qrModules(QR.n, 29), n = QR.n;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var v = mods[i * n + j]; if (!v) continue;
      var order = (i + j) / (2 * n - 2); if (order > k) continue;
      if (hideFn && hideFn(i, j)) continue;
      var ec = v === 2 && (i >= 13 || j >= 14) && !(i < 8 && j >= n - 8);
      ctx.fillStyle = ec ? ecCol : L.C.ink;
      ctx.fillRect(QR.x + j * QR.m, QR.y + i * QR.m, QR.m, QR.m);
    }
  }
  function inSmudge(i, j) { var dx = j - 6.5, dy = i - 12; return dx * dx / 16 + dy * dy / 9 < 1; }
  R('qr-recovery', {
    // Error-correction data sits beside the message; a smudge hides part; the reader reconstructs it.
    core0: function (H) {
      var g = QR.n * QR.m;
      return {
        title: 'Message plus recovery data',
        steps: [{ sh: H.rect(QR.x - 12, QR.y - 12, g + 24, g + 24), tone: 'ink', lw: 3 }],
        anim: function (ctx, L) {
          var k = L.EP(L.t, L.T(0.02), L.T(0.3)), sm = L.EP(L.t, L.T(0.4), L.T(0.5)), rec = L.EP(L.t, L.T(0.6), L.T(0.8));
          qrDraw(ctx, L, k, L.C.accent);
          if (sm > 0) {
            ctx.globalAlpha = 0.85 * sm; ctx.fillStyle = '#8C7B62';
            ctx.beginPath(); ctx.ellipse(QR.x + 6.5 * QR.m + 8, QR.y + 12 * QR.m + 8, 4.3 * QR.m, 3.2 * QR.m, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          }
          if (rec > 0) {
            // the reader's reconstruction of the hidden squares, drawn as outlines
            var mods = qrModules(QR.n, 29), n = QR.n, cnt = 0; ctx.strokeStyle = L.C.gold; ctx.lineWidth = 2;
            for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (mods[i * n + j] && inSmudge(i, j)) { cnt++; if (cnt / 30 > rec) continue; ctx.strokeRect(QR.x + j * QR.m + 2, QR.y + i * QR.m + 2, QR.m - 4, QR.m - 4); }
          }
        },
        labels: [
          { text: 'Message', x: 99, y: 572, tone: 'ink', at: 0.3 },
          { text: 'Error-correction data', x: 435, y: 572, anchor: 'end', at: 0.34 },
          { text: 'dirty or damaged', x: 99, y: 604, note: true, at: 0.48 },
          { text: 'reconstructed', x: 435, y: 604, anchor: 'end', note: true, tone: 'gold', at: 0.78 },
          { text: 'simplified, not a working code', x: 36, y: 652, note: true, at: 0.84 }
        ]
      };
    },
    // Four levels: more protection needs more space, and recovery still has limits.
    core1: function (H) {
      var steps = [], msg = 170;
      [40, 80, 125, 170].forEach(function (ec, i) {
        var y = 236 + i * 76;
        steps.push({ sh: H.rect(70, y, msg, 34), tone: 'ink', fill: 'ink', fillAlpha: 0.85, lw: 2.5, at: 0.06 + i * 0.1 });
        steps.push({ sh: H.rect(70 + msg, y, ec, 34), tone: 'accent', fill: 'accent', fillAlpha: 0.55, lw: 2.5, at: 0.1 + i * 0.1 });
      });
      steps.push({ sh: arrow(70, 556, 420, 556, 12), tone: 'gold', lw: 3, at: 0.56 });
      return {
        title: 'Four levels of protection',
        steps: steps,
        labels: [
          { text: 'Four error-correction levels', x: 70, y: 212, at: 0.04 },
          { text: 'message', x: 155, y: 546, anchor: 'middle', note: true, at: 0.5 },
          { text: 'More protection requires more space', x: 70, y: 592, at: 0.6 },
          { text: 'proportions illustrative', x: 504, y: 262, anchor: 'end', note: true, at: 0.8 }
        ]
      };
    },
    // Redundancy without a second complete copy: the error-correction data constrains the gap.
    deep0: function (H) {
      return {
        title: 'Filling the gap',
        steps: [
          { sh: H.rect(60, 250, 300, 50), tone: 'ink', fill: 'ink', fillAlpha: 0.85, lw: 3 },
          { sh: H.rect(360, 250, 110, 50), tone: 'accent', fill: 'accent', fillAlpha: 0.55, lw: 3 },
          { sh: H.rect(60, 330, 300, 50), tone: 'muted', lw: 2.5, dash: [8, 7], at: 0.18 },
          { sh: 'M60 330 L360 380 M60 380 L360 330', tone: 'muted', lw: 2.5, at: 0.26 },
          // damaged message: a gap the constraints help fill
          { sh: 'M60 450 L170 450 L170 500 L60 500 Z M250 450 L360 450 L360 500 L250 500 Z', tone: 'ink', fill: 'ink', fillAlpha: 0.85, lw: 3, at: 0.42 },
          { sh: H.rect(360, 450, 110, 50), tone: 'accent', fill: 'accent', fillAlpha: 0.55, lw: 3, at: 0.44 },
          { sh: curveArrow(414, 444, 320, 400, 214, 446, 11), tone: 'gold', lw: 3, at: 0.56 },
          { sh: H.rect(170, 450, 80, 50), tone: 'gold', lw: 3, dash: [6, 5], at: 0.7 }
        ],
        labels: [
          { text: 'Message', x: 60, y: 238, tone: 'ink', at: 0.08 },
          { text: 'Error-correction data', x: 470, y: 238, anchor: 'end', at: 0.12 },
          { text: 'not a second complete copy', x: 210, y: 410, anchor: 'middle', note: true, at: 0.3 },
          { text: 'constrains what the original', x: 60, y: 548, note: true, at: 0.74 },
          { text: 'message could have been', x: 60, y: 576, note: true, at: 0.78 }
        ]
      };
    }
  });

  // ---- ultramarine
  var BLUE = '#2B4A9B';
  function rock(cx, cy, s) { return 'M' + f1(cx - 60 * s) + ' ' + f1(cy + 30 * s) + ' L' + f1(cx - 70 * s) + ' ' + f1(cy - 10 * s) + ' L' + f1(cx - 30 * s) + ' ' + f1(cy - 44 * s) + ' L' + f1(cx + 26 * s) + ' ' + f1(cy - 40 * s) + ' L' + f1(cx + 66 * s) + ' ' + f1(cy - 6 * s) + ' L' + f1(cx + 56 * s) + ' ' + f1(cy + 32 * s) + ' Z M' + f1(cx - 30 * s) + ' ' + f1(cy - 44 * s) + ' L' + f1(cx - 6 * s) + ' ' + f1(cy + 4 * s) + ' L' + f1(cx + 26 * s) + ' ' + f1(cy - 40 * s) + ' M' + f1(cx - 6 * s) + ' ' + f1(cy + 4 * s) + ' L' + f1(cx + 56 * s) + ' ' + f1(cy + 32 * s); }
  function pile(cx, by, w, h) { return 'M' + (cx - w / 2) + ' ' + by + ' Q' + f1(cx - w / 4) + ' ' + f1(by - h * 1.1) + ' ' + cx + ' ' + (by - h) + ' Q' + f1(cx + w / 4) + ' ' + f1(by - h * 1.1) + ' ' + (cx + w / 2) + ' ' + by + ' Z'; }
  R('ultramarine', {
    // Lapis lazuli from Afghanistan, by long-distance trade, made into a costly blue pigment.
    core0: function (H) {
      return {
        title: 'From mineral to pigment',
        steps: [
          { sh: rock(140, 280, 1), tone: 'ink', fill: BLUE, fillAlpha: 0.9, lw: 3.5 },
          { sh: 'M204 332 Q300 420 396 348', tone: 'accent', lw: 3, dash: [10, 9], at: 0.26 },
          { sh: arrow(390, 352, 412, 338, 12), tone: 'accent', lw: 3, at: 0.36 },
          { sh: pile(410, 300, 130, 64), tone: 'ink', fill: BLUE, lw: 3.5, at: 0.4 },
          { sh: 'M340 300 L480 300', tone: 'ink', lw: 3, at: 0.42 },
          { sh: coin(H, 410, 520, 34), tone: 'gold', lw: 4, at: 0.66 }
        ],
        labels: [
          { text: 'Lapis lazuli', x: 140, y: 354, anchor: 'middle', at: 0.12 },
          { text: 'Afghanistan', x: 140, y: 380, anchor: 'middle', note: true, at: 0.16 },
          { text: 'long-distance trade', x: 280, y: 440, anchor: 'middle', note: true, at: 0.32 },
          { text: 'Natural ultramarine', x: 410, y: 226, anchor: 'middle', at: 0.46 },
          { text: 'quality varied widely', x: 410, y: 330, anchor: 'middle', note: true, at: 0.54 },
          { text: 'Costly', x: 410, y: 586, anchor: 'middle', at: 0.7 }
        ]
      };
    },
    // A range of blues; Raphael used ultramarine as a final glaze.
    core1: function (H) {
      var sw = ['#26406E', '#3A5A8C', BLUE, '#5574A8', '#2E5C7A'], steps = [];
      sw.forEach(function (c, i) { steps.push({ sh: H.rect(70 + i * 82, 220, 64, 64), tone: 'ink', fill: c, lw: 2.5, at: 0.04 + i * 0.05 }); });
      steps.push({ sh: H.rect(90, 420, 360, 70), tone: 'ink', fill: 'wood', lw: 3, at: 0.4 });
      steps.push({ sh: H.rect(90, 390, 360, 30), tone: 'ink', fill: '#7F93B8', lw: 2.5, at: 0.46 });
      steps.push({ sh: H.rect(90, 374, 360, 16), tone: 'ink', fill: BLUE, fillAlpha: 0.8, lw: 2.5, at: 0.58 });
      steps.push({ sh: arrow(470, 350, 452, 378, 10), tone: 'ink', lw: 3, at: 0.62 });
      return {
        title: 'A range of blues',
        steps: steps,
        labels: [
          { text: 'A range of blues', x: 70, y: 316, at: 0.3 },
          { text: 'Final glaze', x: 470, y: 340, anchor: 'end', at: 0.64 },
          { text: 'Raphael', x: 90, y: 340, note: true, at: 0.66 },
          { text: 'pigment, quality, how it was applied', x: 270, y: 540, anchor: 'middle', note: true, at: 0.76 },
          { text: 'simplified layers, not to scale', x: 36, y: 652, note: true, at: 0.84 }
        ]
      };
    },
    // On the panel, colour looks weightless; in the workshop, it was a substance from a mineral source.
    deep0: function (H) {
      return {
        title: 'Panel and workshop',
        steps: [
          { sh: H.rect(60, 210, 220, 300), tone: 'ink', fill: 'ivory', lw: 4 },
          { sh: H.rect(74, 224, 192, 272), tone: 'ink', lw: 1.5 },
          { sh: 'M120 480 Q130 360 170 300 Q200 270 222 300 Q250 380 240 480 Z', tone: 'ink', fill: BLUE, fillAlpha: 0.9, lw: 3, at: 0.14 },
          { sh: rock(400, 300, 0.75), tone: 'ink', fill: BLUE, fillAlpha: 0.9, lw: 3, at: 0.46 },
          { sh: pile(400, 470, 110, 50), tone: 'ink', fill: BLUE, lw: 3, at: 0.54 },
          { sh: 'M340 470 L460 470', tone: 'ink', lw: 3, at: 0.56 },
          { sh: arrow(400, 346, 400, 400, 10), tone: 'muted', lw: 3, at: 0.5 },
          { sh: arrow(334, 440, 262, 410, 12), tone: 'gold', lw: 3, dash: [8, 6], at: 0.66 }
        ],
        labels: [
          { text: 'On a finished panel', x: 170, y: 548, anchor: 'middle', at: 0.2 },
          { text: 'In the workshop', x: 400, y: 236, anchor: 'middle', at: 0.44 },
          { text: 'a substance obtained', x: 400, y: 512, anchor: 'middle', note: true, at: 0.6 },
          { text: 'and handled', x: 400, y: 536, anchor: 'middle', note: true, at: 0.62 },
          { text: 'a mineral source behind an area of blue', x: 270, y: 610, anchor: 'middle', note: true, at: 0.74 }
        ]
      };
    }
  });

  // ---- gothic-light
  var GLASS = ['#9A2E2E', '#2F4F8F', '#C99A2E', '#3F6E4E'];
  function lancet(x, y, w, h) { var cx = x + w / 2, sh = w * 0.9; return 'M' + x + ' ' + (y + h) + ' L' + x + ' ' + (y + sh) + ' Q' + x + ' ' + f1(y + sh * 0.3) + ' ' + cx + ' ' + y + ' Q' + (x + w) + ' ' + f1(y + sh * 0.3) + ' ' + (x + w) + ' ' + (y + sh) + ' L' + (x + w) + ' ' + (y + h) + ' Z'; }
  function glassPanes(x, y, w, h, rows) {
    var out = [], ph = (h - w * 0.9) / rows;
    for (var r = 0; r < rows; r++) for (var c = 0; c < 2; c++) out.push({ d: 'M' + f1(x + c * w / 2) + ' ' + f1(y + w * 0.9 + r * ph) + ' L' + f1(x + (c + 1) * w / 2) + ' ' + f1(y + w * 0.9 + r * ph) + ' L' + f1(x + (c + 1) * w / 2) + ' ' + f1(y + w * 0.9 + (r + 1) * ph) + ' L' + f1(x + c * w / 2) + ' ' + f1(y + w * 0.9 + (r + 1) * ph) + ' Z', col: GLASS[(r + c * 2 + r * c) % 4] });
    return out;
  }
  R('gothic-light', {
    // Pointed arches, ribbed vaults and external supports make room for larger windows.
    core0: function (H) {
      var panes = glassPanes(232, 300, 76, 230, 4).map(function (p, i) { return { sh: p.d, tone: 'ink', fill: p.col, fillAlpha: 0.85, lw: 1.5, at: 0.5 + i * 0.02 }; });
      return {
        title: 'Arches, vaults and supports',
        steps: [
          { sh: 'M170 600 L170 330 M370 600 L370 330 M150 600 L390 600', tone: 'ink', lw: 4 },
          { sh: 'M170 330 Q176 250 270 210 Q364 250 370 330', tone: 'ink', lw: 4 },
          { sh: 'M170 330 L270 210 L370 330 M220 280 L270 210 L320 280', tone: 'muted', lw: 2, at: 0.14 },
          { sh: 'M60 600 L60 340 L96 340 L96 600 M444 600 L444 340 L480 340 L480 600', tone: 'ink', lw: 4, at: 0.24 },
          { sh: 'M96 360 Q130 320 170 330 M444 360 Q410 320 370 330 M96 440 Q130 400 170 410 M444 440 Q410 400 370 410', tone: 'ink', lw: 3.5, at: 0.3 },
          { sh: lancet(232, 300, 76, 230), tone: 'ink', lw: 3, at: 0.46 }
        ].concat(panes),
        labels: [
          { text: 'Pointed arches', x: 270, y: 196, anchor: 'middle', at: 0.1 },
          { text: 'Ribbed vaults', x: 270, y: 290, anchor: 'middle', tone: 'ink', at: 0.18 },
          { text: 'External supports', x: 36, y: 632, at: 0.3 },
          { text: 'Larger windows', x: 504, y: 632, anchor: 'end', at: 0.6 },
          { text: 'simplified section', x: 504, y: 176, anchor: 'end', note: true, at: 0.8 }
        ]
      };
    },
    // Windows with scenes from the Bible and the lives of saints fill the space with coloured light.
    core1: function (H) {
      var steps = [{ sh: lancet(196, 190, 148, 330), tone: 'ink', lw: 4 }];
      [[270, 300], [270, 390], [270, 470]].forEach(function (m, i) {
        steps.push({ sh: H.circle(m[0], m[1], 34), tone: 'ink', fill: GLASS[i % 4], fillAlpha: 0.85, lw: 3, at: 0.12 + i * 0.08 });
        steps.push({ sh: person(m[0], m[1] + 14, 0.62), tone: 'ivory', lw: 2.5, at: 0.16 + i * 0.08 });
      });
      steps.push({ sh: 'M80 610 L460 610', tone: 'ink', lw: 3, at: 0.3 });
      return {
        title: 'Windows of colored light',
        steps: steps,
        anim: function (ctx, L) {
          var k = L.EP(L.t, L.T(0.45), L.T(0.65)); if (k <= 0) return;
          [[150, 0], [230, 1], [310, 2], [390, 3]].forEach(function (p, i) {
            ctx.globalAlpha = k * (0.32 + 0.12 * Math.sin(L.t * 2.2 + i * 1.7)); ctx.fillStyle = GLASS[p[1]];
            ctx.beginPath(); ctx.moveTo(250 + i * 14, 520); ctx.lineTo(262 + i * 14, 520); ctx.lineTo(p[0] + 60, 604); ctx.lineTo(p[0], 604); ctx.closePath(); ctx.fill();
          });
          ctx.globalAlpha = 1;
        },
        labels: [
          { text: 'Scenes from the Bible', x: 36, y: 178, at: 0.36 },
          { text: 'and the lives of saints', x: 36, y: 204, note: true, at: 0.4 },
          { text: 'glimmering colored light', x: 270, y: 640, anchor: 'middle', note: true, at: 0.7 }
        ]
      };
    },
    // The light passes into the same space the viewer stands in.
    deep0: function (H) {
      var panes = glassPanes(70, 220, 60, 200, 3).map(function (p) { return { sh: p.d, tone: 'ink', fill: p.col, fillAlpha: 0.85, lw: 1.2, at: 0.1 }; });
      return {
        title: 'Light inside the space',
        steps: [
          { sh: 'M100 180 L100 600 M100 600 L480 600', tone: 'ink', lw: 4 },
          { sh: lancet(70, 220, 60, 200), tone: 'ink', fill: 'ivory', lw: 3 }
        ].concat(panes, [{ sh: person(380, 560, 1.3), tone: 'ink', lw: 4, at: 0.4 }]),
        anim: function (ctx, L) {
          var k = L.EP(L.t, L.T(0.25), L.T(0.5)); if (k <= 0) return;
          GLASS.forEach(function (c, i) {
            ctx.globalAlpha = k * (0.28 + 0.1 * Math.sin(L.t * 2 + i)); ctx.fillStyle = c;
            ctx.beginPath(); ctx.moveTo(130, 280 + i * 30); ctx.lineTo(130, 300 + i * 30); ctx.lineTo(300 + i * 40, 600); ctx.lineTo(250 + i * 40, 600); ctx.closePath(); ctx.fill();
          });
          ctx.globalAlpha = 1;
        },
        labels: [
          { text: 'Colored glass', x: 150, y: 200, at: 0.16 },
          { text: 'the same space as the viewer', x: 290, y: 640, anchor: 'middle', note: true, at: 0.62 }
        ]
      };
    }
  });

  // ---- rosetta-scripts: the marks are made-up stand-ins for each script, not real writing
  function glyphRow(x, y, w, kind, seed) {
    var d = '', r = seq(seed, 80, 0, 1), xx = x, i = 0;
    while (xx < x + w - 14) {
      var a = r[i % 80], b = r[(i + 7) % 80];
      if (kind === 'h') {
        if (a < 0.33) d += 'M' + f1(xx + 6) + ' ' + f1(y - 6) + ' A6 6 0 1 1 ' + f1(xx + 5.9) + ' ' + f1(y - 6.1) + ' ';
        else if (a < 0.66) d += 'M' + f1(xx) + ' ' + y + ' L' + f1(xx + 12) + ' ' + y + ' M' + f1(xx + 6) + ' ' + y + ' L' + f1(xx + 6) + ' ' + f1(y - 14) + ' ';
        else d += 'M' + f1(xx) + ' ' + f1(y - 12) + ' Q' + f1(xx + 6) + ' ' + f1(y - 2 - b * 6) + ' ' + f1(xx + 12) + ' ' + f1(y - 12) + ' ';
        xx += 18;
      } else if (kind === 'd') {
        d += 'M' + f1(xx) + ' ' + f1(y - 4) + ' Q' + f1(xx + 4) + ' ' + f1(y - 12 * a) + ' ' + f1(xx + 8) + ' ' + f1(y - 4) + ' Q' + f1(xx + 12) + ' ' + f1(y + 3 * b) + ' ' + f1(xx + 16) + ' ' + f1(y - 6) + ' ';
        xx += 18 + b * 6;
      } else {
        d += a < 0.5 ? 'M' + f1(xx) + ' ' + y + ' L' + f1(xx + 5) + ' ' + f1(y - 12) + ' L' + f1(xx + 10) + ' ' + y + ' ' : 'M' + f1(xx) + ' ' + f1(y - 12) + ' L' + f1(xx) + ' ' + y + ' M' + f1(xx) + ' ' + f1(y - 6) + ' L' + f1(xx + 8) + ' ' + f1(y - 6) + ' ';
        xx += 14 + (b > 0.8 ? 8 : 0);
      }
      i++;
    }
    return d;
  }
  function stoneBands(x, w, ys, kinds) { return ys.map(function (y, i) { var d = ''; for (var l = 0; l < 3; l++) d += glyphRow(x, y + l * 24, w, kinds[i], 13 + i * 5 + l); return d; }); }
  R('rosetta-scripts', {
    // One decree in hieroglyphs, Demotic and Ancient Greek; the Greek could still be read.
    core0: function (H) {
      var b = stoneBands(96, 270, [232, 362, 492], ['h', 'd', 'g']);
      return {
        title: 'One decree, three scripts',
        steps: [
          { sh: 'M80 200 L150 186 L230 196 L300 182 L380 194 L380 590 L80 590 Z', tone: 'ink', fill: 'wood', lw: 4 },
          { sh: 'M80 326 L380 326 M80 456 L380 456', tone: 'muted', lw: 1.5, dash: [6, 6] },
          { sh: b[0], tone: 'ink', lw: 2.2, at: 0.16 },
          { sh: b[1], tone: 'ink', lw: 2.2, at: 0.22 },
          { sh: b[2], tone: 'ink', lw: 2.2, at: 0.28 },
          { sh: 'M392 210 Q410 210 410 230 L410 420 Q410 440 392 440', tone: 'gold', lw: 3, at: 0.5 },
          { sh: H.rect(74, 464, 312, 92), tone: 'accent', lw: 3.5, at: 0.7 }
        ],
        labels: [
          { text: 'Hieroglyphs', x: 230, y: 314, anchor: 'middle', at: 0.3 },
          { text: 'Demotic', x: 230, y: 444, anchor: 'middle', at: 0.34 },
          { text: 'Ancient Greek', x: 230, y: 580, anchor: 'middle', at: 0.38 },
          { text: 'two ways of', x: 422, y: 318, note: true, at: 0.54 },
          { text: 'writing', x: 422, y: 344, note: true, at: 0.56 },
          { text: 'Egyptian', x: 422, y: 370, note: true, at: 0.58 },
          { text: 'still readable', x: 230, y: 622, anchor: 'middle', note: true, at: 0.74 },
          { text: 'marks are stand-ins, not the real text', x: 36, y: 654, note: true, at: 0.84 }
        ]
      };
    },
    // Same decree: the readable text gives something to compare with the unfamiliar writing.
    core1: function (H) {
      var g = stoneBands(70, 170, [250], ['g'])[0], h = stoneBands(300, 170, [250], ['h'])[0];
      return {
        title: 'Reading by comparison',
        steps: [
          { sh: H.rect(56, 210, 196, 110), tone: 'accent', fill: 'wood', lw: 3 },
          { sh: g, tone: 'ink', lw: 2.2, at: 0.06 },
          { sh: H.rect(288, 210, 196, 110), tone: 'ink', fill: 'wood', lw: 3, at: 0.14 },
          { sh: h, tone: 'ink', lw: 2.2, at: 0.18 },
          { sh: ['M250 240 L290 240', 'M250 264 L290 264', 'M250 288 L290 288'], tone: 'gold', lw: 3, dash: [5, 5], at: 0.36 },
          { sh: 'M210 420 L330 420 M236 420 L236 470 L250 470 M262 420 L262 456 L276 456 M210 420 Q190 420 190 400 Q190 380 210 380 Q230 380 230 400 Q230 420 210 420', tone: 'gold', lw: 4, at: 0.56 }
        ],
        labels: [
          { text: 'Readable', x: 154, y: 350, anchor: 'middle', at: 0.1 },
          { text: 'Unfamiliar', x: 386, y: 350, anchor: 'middle', at: 0.2 },
          { text: 'the same decree', x: 270, y: 196, anchor: 'middle', note: true, at: 0.4 },
          { text: 'A key to decipherment', x: 270, y: 526, anchor: 'middle', at: 0.62 },
          { text: 'not an instant translation', x: 270, y: 556, anchor: 'middle', note: true, at: 0.7 }
        ]
      };
    },
    // Three kinds of writing, three uses, on one stone.
    deep0: function (H) {
      var b = stoneBands(70, 200, [232, 362, 492], ['h', 'd', 'g']);
      return {
        title: 'Three kinds of writing',
        steps: [
          { sh: 'M56 200 L120 188 L200 198 L284 186 L284 590 L56 590 Z', tone: 'ink', fill: 'wood', lw: 4 },
          { sh: 'M56 326 L284 326 M56 456 L284 456', tone: 'muted', lw: 1.5, dash: [6, 6] },
          { sh: b, tone: 'ink', lw: 2.2, at: 0.1 },
          { sh: ['M294 256 L320 256', 'M294 386 L320 386', 'M294 516 L320 516'], tone: 'gold', lw: 3, at: 0.3 }
        ],
        labels: [
          { text: 'Hieroglyphs', x: 330, y: 250, at: 0.32 },
          { text: 'a message from priests', x: 330, y: 278, note: true, at: 0.36 },
          { text: 'Demotic', x: 330, y: 380, at: 0.46 },
          { text: 'everyday Egyptian', x: 330, y: 408, note: true, at: 0.5 },
          { text: 'writing', x: 330, y: 432, note: true, at: 0.52 },
          { text: 'Greek', x: 330, y: 510, at: 0.6 },
          { text: 'the administration', x: 330, y: 538, note: true, at: 0.64 }
        ]
      };
    }
  });

  // ===================================================================== batch 4
  // ---- carnegie-libraries
  function library(x, y, w, s) {
    s = s || 1; var ph = 40 * s, eh = 16 * s, ch = 110 * s, sh = 12 * s, d = '';
    d += 'M' + x + ' ' + f1(y + ph) + ' L' + f1(x + w / 2) + ' ' + y + ' L' + (x + w) + ' ' + f1(y + ph) + ' Z ';
    d += 'M' + x + ' ' + f1(y + ph) + ' L' + x + ' ' + f1(y + ph + eh) + ' L' + (x + w) + ' ' + f1(y + ph + eh) + ' L' + (x + w) + ' ' + f1(y + ph) + ' ';
    var top = y + ph + eh, bot = top + ch;
    for (var i = 0; i < 4; i++) { var cx = x + w * (0.12 + i * 0.253), cw = 7 * s; d += 'M' + f1(cx - cw) + ' ' + f1(top) + ' L' + f1(cx - cw) + ' ' + f1(bot) + ' M' + f1(cx + cw) + ' ' + f1(top) + ' L' + f1(cx + cw) + ' ' + f1(bot) + ' '; }
    var dx = x + w / 2; d += 'M' + f1(dx - 14 * s) + ' ' + f1(bot) + ' L' + f1(dx - 14 * s) + ' ' + f1(bot - 54 * s) + ' L' + f1(dx + 14 * s) + ' ' + f1(bot - 54 * s) + ' L' + f1(dx + 14 * s) + ' ' + f1(bot) + ' ';
    d += 'M' + f1(x - 10 * s) + ' ' + f1(bot) + ' L' + f1(x + w + 10 * s) + ' ' + f1(bot) + ' L' + f1(x + w + 10 * s) + ' ' + f1(bot + sh) + ' L' + f1(x - 10 * s) + ' ' + f1(bot + sh) + ' Z ';
    d += 'M' + f1(x - 20 * s) + ' ' + f1(bot + sh) + ' L' + f1(x + w + 20 * s) + ' ' + f1(bot + sh) + ' L' + f1(x + w + 20 * s) + ' ' + f1(bot + 2 * sh) + ' L' + f1(x - 20 * s) + ' ' + f1(bot + 2 * sh) + ' Z';
    return d;
  }
  R('carnegie-libraries', {
    // A grant pays for the building; the community supplies a site and commits to supporting it.
    core0: function (H) {
      return {
        title: 'A grant and a promise',
        steps: [
          { sh: library(200, 214, 150), tone: 'ink', fill: 'ivory', lw: 3.5 },
          { sh: coin(H, 84, 232, 24), tone: 'gold', lw: 4, at: 0.12 },
          { sh: arrow(112, 244, 178, 290, 12), tone: 'gold', lw: 3, at: 0.18 },
          { sh: 'M160 404 L390 404 L404 436 L146 436 Z', tone: 'accent', lw: 3, dash: [9, 7], at: 0.3 },
          { sh: [house(44, 486, 0.85), house(100, 486, 0.85), house(156, 486, 0.85)], tone: 'ink', fill: 'wood', lw: 3, at: 0.4 },
          { sh: arrow(150, 480, 196, 444, 12), tone: 'accent', lw: 3, at: 0.46 },
          { sh: H.rect(372, 466, 92, 100), tone: 'ink', fill: 'ivory', lw: 3, at: 0.58 },
          { sh: lines(386, 490, 64, 4, 18, true), tone: 'muted', lw: 3, at: 0.62 },
          { sh: arrow(222, 520, 362, 520, 12), tone: 'accent', lw: 3, at: 0.6 }
        ],
        labels: [
          { text: 'Building grant', x: 40, y: 182, at: 0.12 },
          { text: 'Site', x: 412, y: 430, at: 0.32 },
          { text: 'Community', x: 128, y: 584, anchor: 'middle', at: 0.44 },
          { text: 'Ongoing support', x: 418, y: 590, anchor: 'middle', at: 0.66 },
          { text: 'construction kept separate from running costs', x: 270, y: 616, anchor: 'middle', note: true, at: 0.8 }
        ]
      };
    },
    // The donated building is only part of it: support has to continue after opening day.
    core1: function (H) {
      var steps = [
        { sh: library(70, 234, 110, 0.7), tone: 'ink', fill: 'ivory', lw: 3 },
        { sh: arrow(60, 380, 490, 380, 14), tone: 'muted', lw: 3, at: 0.18 },
        { sh: 'M125 370 L125 392', tone: 'ink', lw: 4, at: 0.2 }
      ];
      [230, 310, 390, 470].forEach(function (x, i) {
        steps.push({ sh: 'M' + x + ' 372 L' + x + ' 388', tone: 'ink', lw: 3, at: 0.36 + i * 0.08 });
        steps.push({ sh: coin(H, x, 342, 15), tone: 'gold', lw: 3.5, at: 0.38 + i * 0.08 });
      });
      steps.push({ sh: 'M206 312 L206 302 L494 302 L494 312', tone: 'accent', lw: 3, at: 0.72 });
      return {
        title: 'Support after opening day',
        steps: steps,
        labels: [
          { text: 'Donated building', x: 125, y: 422, anchor: 'middle', at: 0.16 },
          { text: 'opening day', x: 125, y: 448, anchor: 'middle', note: true, at: 0.24 },
          { text: 'Ongoing support', x: 350, y: 286, anchor: 'middle', at: 0.76 },
          { text: 'after the doors opened', x: 350, y: 422, anchor: 'middle', note: true, at: 0.8 },
          { text: 'the building was only part of the project', x: 270, y: 512, anchor: 'middle', note: true, at: 0.86 }
        ]
      };
    },
    // A local resolution: annual support promised in return for the building grant.
    deep0: function (H) {
      var steps = [
        { sh: H.rect(190, 196, 160, 220), tone: 'ink', fill: 'ivory', lw: 3.5 },
        { sh: 'M212 228 L328 228', tone: 'ink', lw: 5, at: 0.06 },
        { sh: lines(212, 262, 116, 6, 22, true), tone: 'muted', lw: 3, at: 0.1 },
        { sh: 'M212 392 L300 392', tone: 'ink', lw: 2.5, at: 0.18 },
        { sh: [house(38, 300, 0.8), house(92, 300, 0.8)], tone: 'ink', fill: 'wood', lw: 3, at: 0.24 },
        { sh: arrow(148, 326, 184, 326, 10), tone: 'accent', lw: 3, at: 0.3 },
        { sh: coin(H, 444, 306, 28), tone: 'gold', lw: 4, at: 0.36 },
        { sh: arrow(408, 292, 358, 292, 12), tone: 'gold', lw: 3, at: 0.42 },
        { sh: arrow(358, 322, 408, 322, 12), tone: 'accent', lw: 3, at: 0.46 },
        { sh: 'M70 496 L470 496', tone: 'muted', lw: 2.5, at: 0.52 }
      ];
      [120, 220, 320, 420].forEach(function (x, i) {
        steps.push({ sh: H.rect(x - 24, 472, 48, 48), tone: 'ink', fill: 'ivory', lw: 3, at: 0.54 + i * 0.05 });
        steps.push({ sh: coin(H, x, 496, 11), tone: 'gold', lw: 3, at: 0.56 + i * 0.05 });
      });
      return {
        title: 'A yearly commitment',
        steps: steps,
        labels: [
          { text: 'Local resolution', x: 270, y: 182, anchor: 'middle', at: 0.06 },
          { text: 'simplified form', x: 504, y: 182, anchor: 'end', note: true, at: 0.9 },
          { text: 'Community', x: 90, y: 384, anchor: 'middle', at: 0.28 },
          { text: 'Building grant', x: 444, y: 368, anchor: 'middle', at: 0.4 },
          { text: 'Annual support', x: 270, y: 562, anchor: 'middle', at: 0.66 },
          { text: 'a commitment about what happens after construction', x: 270, y: 594, anchor: 'middle', note: true, at: 0.8 }
        ]
      };
    }
  });

  // ---- roman-amphorae
  function amph(cx, top, h, w) {
    var y = function (k) { return f1(top + h * k); }, hw = w / 2;
    return {
      body: 'M' + f1(cx - 9) + ' ' + top + ' L' + f1(cx - 9) + ' ' + y(0.22) + ' Q' + f1(cx - hw) + ' ' + y(0.24) + ' ' + f1(cx - hw) + ' ' + y(0.42) + ' Q' + f1(cx - hw) + ' ' + y(0.78) + ' ' + f1(cx - 5) + ' ' + y(0.94) + ' L' + cx + ' ' + (top + h) + ' L' + f1(cx + 5) + ' ' + y(0.94) + ' Q' + f1(cx + hw) + ' ' + y(0.78) + ' ' + f1(cx + hw) + ' ' + y(0.42) + ' Q' + f1(cx + hw) + ' ' + y(0.24) + ' ' + f1(cx + 9) + ' ' + y(0.22) + ' L' + f1(cx + 9) + ' ' + top + ' Z',
      handles: 'M' + f1(cx - 9) + ' ' + y(0.05) + ' Q' + f1(cx - w * 0.36) + ' ' + y(0.05) + ' ' + f1(cx - w * 0.36) + ' ' + y(0.27) + ' M' + f1(cx + 9) + ' ' + y(0.05) + ' Q' + f1(cx + w * 0.36) + ' ' + y(0.05) + ' ' + f1(cx + w * 0.36) + ' ' + y(0.27),
      rim: 'M' + f1(cx - 12) + ' ' + top + ' L' + f1(cx + 12) + ' ' + top
    };
  }
  function amphSteps(a, at, fill) { return [{ sh: a.body, tone: 'ink', fill: fill || 'wood', lw: 3.5, at: at }, { sh: a.handles, tone: 'ink', lw: 4, at: at + 0.04 }, { sh: a.rim, tone: 'ink', lw: 5, at: at + 0.05 }]; }
  R('roman-amphorae', {
    // Shapes varied; some bore stamps or painted inscriptions, evidence of production and movement.
    core0: function (H) {
      var A = amph(130, 222, 300, 104), B = amph(270, 258, 264, 150), C = amph(410, 236, 286, 88);
      return {
        title: 'Shapes and markings',
        steps: amphSteps(A, 0).concat(amphSteps(B, 0.1), amphSteps(C, 0.2), [
          { sh: H.rect(116, 344, 28, 14), tone: 'ink', fill: 'ink', lw: 2, at: 0.42 },
          { sh: 'M394 344 L426 344 M396 360 L424 360 M398 376 L418 376', tone: 'accent', lw: 3.5, at: 0.5 },
          { sh: H.circle(130, 351, 24), tone: 'gold', lw: 3, dash: [6, 6], at: 0.46 },
          { sh: H.ell(410, 360, 30, 30), tone: 'gold', lw: 3, dash: [6, 6], at: 0.54 },
          { sh: arrow(70, 586, 470, 586, 14), tone: 'muted', lw: 3, dash: [10, 8], at: 0.7 }
        ]),
        labels: [
          { text: 'Shapes varied', x: 270, y: 200, anchor: 'middle', at: 0.3 },
          { text: 'Stamp', x: 130, y: 556, anchor: 'middle', at: 0.46 },
          { text: 'wine, olive oil', x: 270, y: 556, anchor: 'middle', note: true, at: 0.36 },
          { text: 'Painted inscription', x: 410, y: 556, anchor: 'middle', at: 0.56 },
          { text: 'evidence of production and movement', x: 270, y: 616, anchor: 'middle', note: true, at: 0.76 }
        ]
      };
    },
    // Workshops at Loupian made wine amphorae; painted labels could record wine, capacity or owner.
    core1: function (H) {
      var big = amph(300, 200, 380, 150), smalls = [amph(80, 372, 80, 30), amph(122, 372, 80, 30), amph(164, 372, 80, 30)];
      var steps = [
        { sh: 'M36 340 L122 292 L208 340 M50 340 L50 460 M194 340 L194 460 M36 460 L208 460', tone: 'ink', lw: 3.5 }
      ];
      smalls.forEach(function (a, i) { steps.push({ sh: [a.body, a.handles], tone: 'ink', fill: 'wood', lw: 2.5, at: 0.06 + i * 0.04 }); });
      steps = steps.concat(amphSteps(big, 0.22), [
        { sh: big.body, tone: '#6B2A3A', fill: '#6B2A3A', fillAlpha: 0.45, noStroke: true, lw: 1, at: 0.3, fade: [0.82, 0.94] },
        { sh: 'M268 338 L330 338 M272 372 L326 372 M276 406 L318 406', tone: 'accent', lw: 4, at: 0.46 },
        { sh: 'M334 338 L398 330 M330 372 L398 370 M322 406 L398 410', tone: 'muted', lw: 2, at: 0.52 }
      ]);
      return {
        title: 'Workshops and painted labels',
        steps: steps,
        labels: [
          { text: 'Workshops', x: 122, y: 490, anchor: 'middle', at: 0.12 },
          { text: 'Loupian, southern France', x: 122, y: 516, anchor: 'middle', note: true, at: 0.16 },
          { text: 'Wine', x: 404, y: 336, at: 0.54 },
          { text: 'Capacity', x: 404, y: 376, at: 0.58 },
          { text: 'Owner', x: 404, y: 416, at: 0.62 },
          { text: 'painted label', x: 404, y: 300, note: true, at: 0.5 },
          { text: 'contents gone, clues remain', x: 122, y: 612, anchor: 'middle', note: true, at: 0.88 }
        ]
      };
    },
    // A maker's stamp and painted notes give researchers things to compare across finds.
    deep0: function (H) {
      var A = amph(150, 226, 290, 116);
      return {
        title: 'Clues to compare',
        steps: amphSteps(A, 0).concat([
          { sh: H.rect(130, 336, 40, 16), tone: 'ink', fill: 'ink', lw: 2, at: 0.16 },
          { sh: lines(120, 384, 60, 3, 16, true), tone: 'accent', lw: 3.5, alpha: 0.35, at: 0.24 },
          { sh: 'M330 290 L372 274 L420 280 L452 306 L446 344 L430 356 L414 380 L386 376 L362 390 L340 364 L326 334 Z', tone: 'ink', fill: 'wood', lw: 3.5, at: 0.34 },
          { sh: H.rect(370, 312, 40, 16), tone: 'ink', fill: 'ink', lw: 2, at: 0.42 },
          { sh: 'M176 338 Q270 288 364 314', tone: 'gold', lw: 3, dash: [8, 7], at: 0.56 }
        ]),
        labels: [
          { text: "Maker's stamp", x: 270, y: 262, anchor: 'middle', at: 0.58 },
          { text: 'Painted notes', x: 40, y: 556, at: 0.3 },
          { text: 'shippers, origin, date or contents', x: 40, y: 580, note: true, at: 0.34 },
          { text: 'paint survives only in favourable conditions', x: 40, y: 604, note: true, at: 0.4 },
          { text: 'compare across finds', x: 390, y: 424, anchor: 'middle', note: true, at: 0.66 }
        ]
      };
    }
  });

  // ---- exchequer-tallies
  var TALLY = [118, 136, 186, 200, 214, 270, 322, 340, 396, 414];
  function tallyWhole(x, y, len, th) {
    var d = 'M' + x + ' ' + y + ' L' + (x + len) + ' ' + y + ' L' + (x + len) + ' ' + (y + th) + ' L' + x + ' ' + (y + th) + ' Z';
    TALLY.forEach(function (t) { var tx = x + (t - 80) * len / 380; d += ' M' + f1(tx - 5) + ' ' + y + ' L' + f1(tx) + ' ' + (y + 9) + ' L' + f1(tx + 5) + ' ' + y + ' M' + f1(tx) + ' ' + (y + 9) + ' L' + f1(tx) + ' ' + (y + th); });
    return d;
  }
  function tallyHalf(x, y, len, h, upper) {
    var d = 'M' + x + ' ' + y + ' L' + (x + len) + ' ' + y + ' L' + (x + len) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z';
    TALLY.forEach(function (t) { var tx = x + (t - 80) * len / 380; d += upper ? ' M' + f1(tx - 5) + ' ' + y + ' L' + f1(tx) + ' ' + (y + 9) + ' L' + f1(tx + 5) + ' ' + y + ' M' + f1(tx) + ' ' + (y + 9) + ' L' + f1(tx) + ' ' + (y + h) : ' M' + f1(tx) + ' ' + y + ' L' + f1(tx) + ' ' + (y + h); });
    return d;
  }
  function stick(cx, cy, len, th, ang) {
    var c = Math.cos(ang), s = Math.sin(ang), p = function (u, v) { return f1(cx + u * c - v * s) + ' ' + f1(cy + u * s + v * c); };
    return 'M' + p(-len / 2, -th / 2) + ' L' + p(len / 2, -th / 2) + ' L' + p(len / 2, th / 2) + ' L' + p(-len / 2, th / 2) + ' Z';
  }
  R('exchequer-tallies', {
    // A notched stick, split in two so both sides keep a matching record, later matched: it "tallied".
    core0: function (H) {
      return {
        title: 'A notched stick split in two',
        steps: [
          { sh: tallyWhole(80, 212, 380, 36), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: tallyHalf(80, 336, 380, 18, true), tone: 'ink', fill: 'wood', lw: 3, at: 0.3, tf: slide(0, 18, 0.3, 0.42) },
          { sh: tallyHalf(80, 376, 380, 18, false), tone: 'ink', fill: 'wood', lw: 3, at: 0.32, tf: slide(0, -22, 0.3, 0.42) },
          { sh: tallyHalf(80, 470, 380, 18, true), tone: 'ink', fill: 'wood', lw: 3, at: 0.62, tf: slide(0, -24, 0.66, 0.78) },
          { sh: tallyHalf(80, 488, 380, 18, false), tone: 'ink', fill: 'wood', lw: 3, at: 0.64, tf: slide(0, 24, 0.66, 0.78) },
          { sh: H.rect(70, 460, 400, 56), tone: 'gold', lw: 3.5, at: 0.8 }
        ],
        labels: [
          { text: 'Notched wood', x: 270, y: 196, anchor: 'middle', at: 0.06 },
          { text: 'Split in two', x: 270, y: 322, anchor: 'middle', at: 0.34 },
          { text: 'a matching record for each side', x: 270, y: 430, anchor: 'middle', note: true, at: 0.46 },
          { text: 'Tallied', x: 270, y: 552, anchor: 'middle', tone: 'gold', at: 0.84 },
          { text: 'simplified tally', x: 270, y: 600, anchor: 'middle', note: true, at: 0.9 }
        ]
      };
    },
    // Abolished in 1826, leaving a large amount of obsolete wooden accounts at Westminster.
    core1: function (H) {
      var steps = [
        { sh: tallyWhole(180, 236, 180, 26), tone: 'ink', fill: 'wood', lw: 3 },
        { sh: 'M168 282 L372 220', tone: 'accent', lw: 5, at: 0.16 }
      ], r = seq(71, 60, -1, 1), q = 0;
      for (var k = 0; k < 6; k++) {
        var n = 6 - k, y = 566 - k * 22;
        for (var i = 0; i < n; i++) {
          var x = 270 + (i - (n - 1) / 2) * 62 + r[q++] * 10;
          steps.push({ sh: stick(x, y, 112, 16, r[q++] * 0.12), tone: 'ink', fill: 'wood', lw: 2.5, at: 0.3 + k * 0.06 + i * 0.008 });
        }
      }
      return {
        title: 'Old tallies piled up',
        steps: steps,
        labels: [
          { text: 'Abolished 1826', x: 270, y: 210, anchor: 'middle', at: 0.12 },
          { text: 'left at Westminster', x: 270, y: 396, anchor: 'middle', note: true, at: 0.7 },
          { text: 'Obsolete wooden accounts', x: 270, y: 612, anchor: 'middle', at: 0.6 }
        ]
      };
    },
    // 16 October 1834: two cartloads burned, unsupervised, in the furnaces below the Lords chamber.
    deep0: function (H) {
      function cart(x) { return 'M' + x + ' 494 L' + (x + 72) + ' 494 L' + (x + 64) + ' 524 L' + (x + 8) + ' 524 Z'; }
      var loads = function (x) { return [stick(x + 22, 486, 40, 8, 0.05), stick(x + 50, 486, 40, 8, -0.04), stick(x + 36, 476, 44, 8, 0.03), stick(x + 30, 467, 36, 8, -0.06), stick(x + 46, 468, 30, 8, 0.08)]; };
      return {
        title: 'The furnaces below the Lords',
        steps: [
          { sh: 'M70 340 L70 214 L470 214 L470 340', tone: 'ink', lw: 3.5 },
          { sh: 'M110 310 L220 310 M320 310 L430 310', tone: 'muted', lw: 4, at: 0.06 },
          { sh: 'M46 340 L494 340', tone: 'ink', lw: 5, at: 0.1 },
          { sh: 'M50 340 L50 570 L490 570 L490 340', tone: 'muted', lw: 3, at: 0.16 },
          { sh: [H.rect(282, 444, 80, 90), H.rect(392, 444, 80, 90)], tone: 'ink', fill: 'wood', lw: 3.5, at: 0.24 },
          { sh: [H.rect(300, 482, 44, 36), H.rect(410, 482, 44, 36)], tone: 'ink', fill: 'ink', lw: 2, at: 0.3 },
          { sh: 'M322 444 L322 340 M432 444 L432 340', tone: 'muted', lw: 6, at: 0.34 },
          { sh: [cart(70), cart(160)], tone: 'ink', fill: 'ivory', lw: 3, at: 0.44 },
          { sh: [H.circle(88, 534, 10), H.circle(124, 534, 10), H.circle(178, 534, 10), H.circle(214, 534, 10)], tone: 'ink', lw: 3, at: 0.46 },
          { sh: loads(70).concat(loads(160)), tone: 'ink', fill: 'wood', lw: 2, at: 0.5 },
          { sh: arrow(240, 508, 292, 508, 12), tone: 'gold', lw: 3, dash: [8, 6], at: 0.6 }
        ],
        labels: [
          { text: 'House of Lords chamber', x: 270, y: 198, anchor: 'middle', at: 0.04 },
          { text: 'simplified section', x: 270, y: 274, anchor: 'middle', note: true, at: 0.86 },
          { text: '16 October 1834', x: 150, y: 400, anchor: 'middle', note: true, at: 0.56 },
          { text: 'unsupervised', x: 150, y: 428, anchor: 'middle', note: true, at: 0.62 },
          { text: 'Two cartloads of tallies', x: 150, y: 602, anchor: 'middle', at: 0.5 },
          { text: 'Heating furnaces', x: 500, y: 628, anchor: 'end', at: 0.3 }
        ],
        anim: function (ctx, L) {
          if (L.f < 0.64) return; var k = L.EP(L.t, L.T(0.64), L.T(0.74));
          [322, 432].forEach(function (cx, j) {
            for (var i = 0; i < 3; i++) {
              var fx = cx - 12 + i * 12, h = (16 + 6 * Math.sin(L.t * 9 + i * 2 + j)) * k;
              ctx.fillStyle = i === 1 ? L.C.gold : '#C0622E'; ctx.globalAlpha = 0.9;
              ctx.beginPath(); ctx.moveTo(fx - 6, 516); ctx.quadraticCurveTo(fx - 5, 516 - h * 0.6, fx + Math.sin(L.t * 7 + i) * 2, 516 - h); ctx.quadraticCurveTo(fx + 5, 516 - h * 0.6, fx + 6, 516); ctx.closePath(); ctx.fill();
            }
          });
          ctx.globalAlpha = 1;
        }
      };
    }
  });

  // ---- petrichor
  function drop(cx, top, r) { return 'M' + cx + ' ' + top + ' Q' + (cx + r) + ' ' + f1(top + r * 1.7) + ' ' + (cx + r) + ' ' + f1(top + r * 2.3) + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx - r) + ' ' + f1(top + r * 2.3) + ' Q' + (cx - r) + ' ' + f1(top + r * 1.7) + ' ' + cx + ' ' + top + ' Z'; }
  var RAIN = '#5B7FA8';
  R('petrichor', {
    // Named in 1964; plant oils and geosmin; compounds collect on rock and soil in dry spells.
    core0: function (H) {
      var gs = seq(23, 14, -1, 1), dots = [];
      for (var j = 0; j < 7; j++) dots.push(H.circle(370 + gs[j] * 22, 300 + gs[j + 7] * 18, 5));
      return {
        title: 'Where the smell comes from',
        steps: [
          { sh: drop(170, 262, 22), tone: 'ink', fill: 'gold', lw: 3, at: 0.1 },
          { sh: 'M262 300 L282 300 M272 290 L272 310', tone: 'ink', lw: 4, at: 0.2 },
          { sh: dots, tone: 'accent', fill: 'accent', lw: 1.5, at: 0.24 },
          { sh: H.rect(40, 524, 460, 64), tone: 'ink', fill: 'wood', lw: 3, at: 0.34 },
          { sh: 'M262 524 Q296 456 362 466 Q420 474 446 524 Z', tone: 'ink', fill: '#B9B2A2', lw: 3.5, at: 0.4 },
          { sh: 'M110 524 L110 430 M110 470 Q86 446 72 456 Q88 474 110 470 M110 448 Q134 424 150 434 Q132 452 110 448', tone: 'ink', lw: 3.5, at: 0.46 },
          { sh: 'M176 520 Q196 506 222 516 Q200 528 176 520 Z', tone: 'ink', fill: '#9A6B3A', lw: 2.5, at: 0.5 },
          { sh: [H.circle(470, 410, 16), 'M470 382 L470 372 M470 438 L470 448 M442 410 L432 410 M498 410 L508 410'], tone: 'gold', lw: 3, at: 0.52 }
        ],
        labels: [
          { text: 'Petrichor', x: 270, y: 196, anchor: 'middle', at: 0.04 },
          { text: 'named in 1964', x: 270, y: 222, anchor: 'middle', note: true, at: 0.08 },
          { text: 'Plant oils', x: 170, y: 352, anchor: 'middle', at: 0.14 },
          { text: 'Geosmin', x: 370, y: 352, anchor: 'middle', at: 0.26 },
          { text: 'dry spell', x: 470, y: 476, anchor: 'middle', note: true, at: 0.56 },
          { text: 'Rock', x: 356, y: 504, anchor: 'middle', tone: 'ink', at: 0.44 },
          { text: 'Soil', x: 56, y: 572, tone: 'ink', at: 0.38 },
          { text: 'compounds collect on the surface', x: 270, y: 614, anchor: 'middle', note: true, at: 0.8 }
        ],
        anim: function (ctx, L) {
          if (L.f < 0.58) return; var k = L.EP(L.t, L.T(0.58), L.T(0.88)), p = seq(41, 60, 0, 1);
          for (var i = 0; i < 30; i++) {
            if (p[i] > k) continue; var x = 50 + p[i + 30] * 440, y = 521;
            if (x > 268 && x < 440) { var u = (x - 262) / 184; y = 524 - Math.sin(u * Math.PI) * 58 - 3; }
            ctx.fillStyle = i % 2 ? L.C.gold : L.C.accent; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      };
    },
    // Soil bacteria make geosmin; rain lifts it to our noses, sensitive to a few parts per trillion.
    core1: function (H) {
      var b = seq(57, 20, 0, 1), bugs = [];
      for (var i = 0; i < 9; i++) bugs.push(H.ell(70 + b[i] * 330, 500 + b[i + 10] * 64, 11, 4.5));
      return {
        title: 'Geosmin reaches our noses',
        steps: [
          { sh: H.rect(40, 476, 460, 116), tone: 'ink', fill: 'wood', lw: 3 },
          { sh: bugs, tone: 'accent', fill: 'accent', lw: 1.5, at: 0.08 },
          { sh: 'M486 214 Q450 222 450 262 L432 292 Q428 300 440 302 L446 304 Q442 324 454 332 Q452 346 468 350 L476 376', tone: 'ink', lw: 4, at: 0.3 }
        ],
        labels: [
          { text: 'Soil bacteria', x: 56, y: 580, tone: 'ink', at: 0.1 },
          { text: 'Geosmin', x: 210, y: 420, anchor: 'middle', at: 0.24 },
          { text: 'Rain', x: 40, y: 190, at: 0.48 },
          { text: 'a few parts per trillion', x: 504, y: 194, anchor: 'end', note: true, at: 0.74 }
        ],
        anim: function (ctx, L) {
          var p = seq(13, 80, 0, 1);
          if (L.f > 0.2) {
            var k = L.EP(L.t, L.T(0.2), L.T(0.34)); ctx.fillStyle = L.C.accent;
            for (var i = 0; i < 10; i++) { ctx.globalAlpha = k * 0.85; ctx.beginPath(); ctx.arc(80 + p[i] * 300, 466 - p[i + 10] * 22, 3.5, 0, Math.PI * 2); ctx.fill(); }
          }
          if (L.f > 0.46) {
            ctx.strokeStyle = RAIN; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
            for (var j = 0; j < 14; j++) { var u = (L.t * 0.9 + p[j + 20]) % 1, x = 60 + p[j + 40] * 340, y = 210 + u * 260; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 16); ctx.stroke(); }
          }
          if (L.f > 0.6) {
            ctx.fillStyle = L.C.accent;
            for (var m = 0; m < 12; m++) {
              var v = (L.t * 0.25 + p[m + 60]) % 1, x0 = 90 + p[m + 50] * 280, y0 = 470;
              var x1 = x0 + (430 - x0) * v, y1 = y0 + (300 - y0) * v - Math.sin(v * Math.PI) * 50;
              ctx.globalAlpha = Math.sin(v * Math.PI) * 0.8; ctx.beginPath(); ctx.arc(x1, y1, 3.2, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
        }
      };
    },
    // Filmed at high speed: a drop landing on porous soil traps tiny air bubbles.
    deep0: function (H) {
      var ps = seq(31, 40, 0, 1), pores = [];
      for (var i = 0; i < 18; i++) pores.push(H.circle(96 + ps[i] * 370, 500 + ps[i + 20] * 66, 3 + ps[i + 10] * 3));
      var bub = [[262, 462, 5], [290, 456, 4], [318, 462, 5], [344, 458, 4], [276, 474, 3.5], [330, 476, 3.5]].map(function (c) { return H.circle(c[0], c[1], c[2]); });
      return {
        title: 'A raindrop on soil',
        steps: [
          { sh: [H.rect(56, 196, 84, 56), H.circle(98, 224, 17), H.rect(70, 186, 22, 10)], tone: 'ink', lw: 3 },
          { sh: H.rect(80, 470, 400, 116), tone: 'ink', fill: 'wood', lw: 3, at: 0.06 },
          { sh: pores, tone: 'ink', fill: 'ivory', lw: 2, at: 0.1 },
          { sh: drop(300, 340, 24), tone: 'ink', fill: RAIN, fillAlpha: 0.8, lw: 3, at: 0.14, tf: slide(0, -140, 0.16, 0.36), fade: [0.37, 0.42] },
          { sh: 'M220 471 Q228 444 300 442 Q372 444 380 471 Z', tone: 'ink', fill: RAIN, fillAlpha: 0.8, lw: 3, at: 0.42 },
          { sh: bub, tone: 'ink', fill: 'ivory', lw: 2, at: 0.56 },
          { sh: 'M420 432 L352 456', tone: 'gold', lw: 2.5, at: 0.62 }
        ],
        labels: [
          { text: 'high-speed camera', x: 160, y: 222, note: true, at: 0.04 },
          { text: 'MIT, 2015', x: 160, y: 246, note: true, at: 0.08 },
          { text: 'Raindrop', x: 340, y: 392, at: 0.24 },
          { text: 'Porous surface', x: 96, y: 572, tone: 'ink', at: 0.12 },
          { text: 'Tiny air bubbles', x: 504, y: 426, anchor: 'end', at: 0.62 },
          { text: 'simplified, not to scale', x: 270, y: 616, anchor: 'middle', note: true, at: 0.86 }
        ]
      };
    }
  });

  // Deep dive only (src/long.js): a figure for the last "Look closer" paragraph, which the Shorts don't reach
  // (owner, 1 Jan 2027: a real figure in place of the stand-in box). It shows only what the card says: light and
  // moderate rain released far more aerosols than heavy rain; sandy or clay soils released lots; the most came from
  // drops neither too fast nor too slow, on a surface neither too wet nor too dry; the study measured aerosols, not smell.
  if (E.registerExtra) E.registerExtra('petrichor', {
    deep2: function (H) {
      var cols = [110, 270, 430];
      // a curly bracket under the light and moderate columns
      var br = 'M40 356 Q40 368 60 368 L180 368 Q190 368 190 380 Q190 368 200 368 L330 368 Q350 368 350 356';
      var scale = function (y) { return 'M60 ' + y + ' L480 ' + y + ' M60 ' + (y - 9) + ' L60 ' + (y + 9) + ' M480 ' + (y - 9) + ' L480 ' + (y + 9); };
      return {
        title: 'When drops release the most aerosols',
        steps: [
          { sh: 'M190 202 L190 312 M350 202 L350 312', tone: 'muted', lw: 1.5, dash: [6, 8] },
          { sh: H.rect(40, 312, 460, 34), tone: 'ink', fill: 'wood', lw: 3, at: 0.04 },
          { sh: br, tone: 'gold', lw: 3, at: 0.16 },
          { sh: 'M400 368 L460 368', tone: 'gold', lw: 3, at: 0.19 },
          { sh: scale(482), tone: 'ink', lw: 3, at: 0.3 },
          { sh: 'M222 482 L318 482', tone: 'gold', lw: 10, at: 0.36 },
          { sh: scale(566), tone: 'ink', lw: 3, at: 0.4 },
          { sh: 'M222 566 L318 566', tone: 'gold', lw: 10, at: 0.46 },
          { sh: 'M270 492 L270 556', tone: 'gold', lw: 2.5, dash: [4, 5], at: 0.48 }
        ],
        labels: [
          { text: 'Light rain', x: cols[0], y: 190, anchor: 'middle', at: 0.02 },
          { text: 'Moderate', x: cols[1], y: 190, anchor: 'middle', at: 0.04 },
          { text: 'Heavy rain', x: cols[2], y: 190, anchor: 'middle', at: 0.06 },
          { text: 'Soil', x: 56, y: 337, tone: 'ink', at: 0.06 },
          { text: 'sandy or clay soils: lots of aerosols', x: 484, y: 337, anchor: 'end', note: true, at: 0.24 },
          { text: 'far more aerosols', x: 190, y: 404, anchor: 'middle', tone: 'gold', at: 0.18 },
          { text: 'fewer', x: cols[2], y: 404, anchor: 'middle', note: true, at: 0.2 },
          { text: 'Drop speed', x: 40, y: 466, at: 0.3 },
          { text: 'too slow', x: 60, y: 508, note: true, at: 0.32 },
          { text: 'too fast', x: 480, y: 508, anchor: 'end', note: true, at: 0.33 },
          { text: 'Most aerosols', x: 282, y: 530, tone: 'gold', at: 0.5 },
          { text: 'Surface', x: 40, y: 550, at: 0.4 },
          { text: 'too dry', x: 60, y: 592, note: true, at: 0.42 },
          { text: 'too wet', x: 480, y: 592, anchor: 'end', note: true, at: 0.43 },
          { text: 'the study measured aerosols, not smell', x: 270, y: 632, anchor: 'middle', note: true, at: 0.6 }
        ],
        anim: function (ctx, L) {
          var p = seq(71, 160, 0, 1), dens = [3, 7, 30];
          // rain in each column: a few drops, more, then heavy rain, all falling at the same speed
          if (L.f > 0.02) {
            var on = L.EP(L.t, L.T(0.02), L.T(0.1));
            ctx.strokeStyle = RAIN; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
            dens.forEach(function (n, c) {
              for (var j = 0; j < n; j++) {
                var u = (L.t * 1.2 + p[j + c * 10]) % 1, x = cols[c] - 64 + p[(j * 11 + c * 29 + 50) % 160] * 128, y = 206 + u * 92;
                ctx.globalAlpha = 0.65 * on * Math.min(1, (1 - u) * 6); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 11); ctx.stroke();
              }
            });
          }
          // aerosols fizzing up off the soil: many under light and moderate rain, a few under heavy rain
          if (L.f > 0.1) {
            var k = L.EP(L.t, L.T(0.1), L.T(0.18)), many = [16, 16, 3];
            ctx.fillStyle = L.C.accent;
            many.forEach(function (n, c) {
              for (var m = 0; m < n; m++) {
                var v = (L.t * 0.3 + p[m + c * 16 + 90]) % 1, x = cols[c] - 56 + p[(m * 7 + c * 13) % 160] * 112, y = 308 - v * 56;
                ctx.globalAlpha = k * Math.sin(v * Math.PI) * 0.9; ctx.beginPath(); ctx.arc(x + Math.sin(L.t * 2 + m) * 2, y, 2.8, 0, Math.PI * 2); ctx.fill();
              }
            });
          }
          ctx.globalAlpha = 1;
        }
      };
    }
  });

  // ===================================================================== batch 5
  // ---- true-fresco
  var STONE = '#C9C1B0', WET = '#C7D3D9', OCHRE = '#D49A5A', SIN = '#9A3E24';
  R('true-fresco', {
    // "Fresco" means fresh: paint goes onto wet intonaco, the smooth final plaster, and bonds to the wall.
    core0: function (H) {
      var bricks = 'M60 470 L480 470 M60 500 L480 500 M60 530 L480 530 M130 440 L130 470 M250 440 L250 470 M370 440 L370 470 M190 470 L190 500 M310 470 L310 500 M430 470 L430 500 M130 500 L130 530 M250 500 L250 530 M370 500 L370 530 M190 530 L190 560 M310 530 L310 560 M430 530 L430 560';
      return {
        title: 'Paint on wet plaster',
        steps: [
          { sh: H.rect(60, 440, 420, 120), tone: 'ink', fill: STONE, lw: 3.5 },
          { sh: bricks, tone: 'muted', lw: 2, at: 0.04 },
          { sh: H.rect(60, 410, 420, 30), tone: 'ink', fill: WET, lw: 3, at: 0.2 },
          { sh: 'M90 424 Q100 420 110 424 M180 428 Q190 424 200 428 M300 424 Q310 420 320 424 M420 428 Q430 424 440 428', tone: '#7F98A6', lw: 2, at: 0.26 },
          { sh: 'M64 414 L250 414', tone: OCHRE, lw: 7, at: 0.5 },
          { sh: 'M330 284 L262 398 M262 398 L254 412 L270 404 Z M322 278 L338 290', tone: 'ink', lw: 4, at: 0.42 },
          { sh: 'M488 406 L498 406 L498 558 L488 558', tone: 'gold', lw: 3, at: 0.7 }
        ],
        labels: [
          { text: 'Fresco', x: 270, y: 196, anchor: 'middle', at: 0.04 },
          { text: 'from the Italian for fresh', x: 270, y: 222, anchor: 'middle', note: true, at: 0.1 },
          { text: 'Wall', x: 76, y: 552, tone: 'ink', at: 0.06 },
          { text: 'Wet intonaco', x: 300, y: 434, tone: 'ink', at: 0.24 },
          { text: 'the very smooth final layer', x: 504, y: 392, anchor: 'end', note: true, at: 0.32 },
          { text: 'Paint', x: 76, y: 392, at: 0.54 },
          { text: 'bonds to the wall', x: 504, y: 594, anchor: 'end', note: true, at: 0.74 }
        ]
      };
    },
    // Only one day's plaster at a time: each giornata is painted while it stays wet.
    core1: function (H) {
      var P = [
        { d: 'M60 200 L270 200 L262 300 L230 360 L60 360 Z', c: [150, 286] },
        { d: 'M270 200 L480 200 L480 340 L300 350 L262 300 Z', c: [384, 272] },
        { d: 'M60 360 L230 360 L262 300 L300 350 L310 520 L60 520 Z', c: [160, 450] },
        { d: 'M300 350 L480 340 L480 520 L310 520 Z', c: [396, 440] }
      ], steps = [{ sh: H.rect(60, 200, 420, 320), tone: 'ink', fill: STONE, lw: 3.5 }], labels = [];
      P.forEach(function (p, i) {
        var a = 0.08 + i * 0.16;
        steps.push({ sh: p.d, tone: 'ink', fill: WET, lw: 2.5, at: a });
        steps.push({ sh: p.d, tone: 'ink', fill: OCHRE, fillAlpha: 0.7, lw: 2.5, at: a + 0.08 });
        labels.push({ text: 'day ' + (i + 1), x: p.c[0], y: p.c[1], anchor: 'middle', note: true, tone: 'ink', at: a + 0.02 });
      });
      return {
        title: 'One day’s plaster',
        steps: steps,
        labels: labels.concat([
          { text: 'Giornata', x: 270, y: 560, anchor: 'middle', at: 0.3 },
          { text: "one day's work, painted while still wet", x: 270, y: 586, anchor: 'middle', note: true, at: 0.36 },
          { text: 'simplified wall', x: 504, y: 182, anchor: 'end', note: true, at: 0.86 }
        ])
      };
    },
    // Beneath the final layer: the arriccio, with the outline of the design drawn on it.
    deep0: function (H) {
      return {
        title: 'The layer beneath',
        steps: [
          { sh: H.rect(60, 200, 420, 290), tone: 'ink', fill: '#D8CDB8', lw: 3.5 },
          { sh: person(250, 330, 2.6), tone: SIN, lw: 3.5, at: 0.14 },
          { sh: 'M300 200 L480 200 L480 490 L300 490 Q290 420 306 340 Q292 270 300 200 Z', tone: 'ink', fill: WET, lw: 3, at: 0.46 },
          { sh: bowl(150, 548, 36), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.6 },
          { sh: 'M122 548 Q150 540 178 548', tone: SIN, lw: 6, at: 0.64 },
          { sh: drop(214, 520, 9), tone: 'ink', fill: '#7F98A6', lw: 2, at: 0.66 }
        ],
        labels: [
          { text: 'Arriccio', x: 76, y: 228, tone: 'ink', at: 0.06 },
          { text: 'outline of the design', x: 76, y: 476, note: true, tone: 'ink', at: 0.26 },
          { text: 'Intonaco', x: 466, y: 228, anchor: 'end', tone: 'ink', at: 0.5 },
          { text: 'wet plaster', x: 466, y: 254, anchor: 'end', note: true, tone: 'ink', at: 0.54 },
          { text: 'ground pigments mixed with water', x: 240, y: 556, note: true, at: 0.7 },
          { text: 'simplified, not to scale', x: 270, y: 610, anchor: 'middle', note: true, at: 0.86 }
        ]
      };
    }
  });

  // ---- manuscript-gold
  var BOLE = '#A0482E', PARCH = '#EFE3C6';
  R('manuscript-gold', {
    // Shell gold, powdered gold with glue kept in a shell; and gold leaf, hammered tissue-thin and laid on.
    core0: function (H) {
      return {
        title: 'Shell gold and gold leaf',
        steps: [
          { sh: 'M58 300 Q104 226 206 254 Q218 296 156 328 Q96 344 58 300 Z', tone: 'ink', fill: '#C9C6BE', lw: 3.5 },
          { sh: 'M84 296 Q118 258 186 268 Q190 294 148 312 Q106 320 84 296 Z', tone: 'ink', fill: 'cgold', lw: 2, at: 0.08 },
          { sh: 'M232 196 L176 282 M176 282 L168 296 L184 288 Z', tone: 'ink', lw: 4, at: 0.16 },
          { sh: H.rect(60, 420, 180, 130), tone: 'ink', fill: PARCH, lw: 3, at: 0.24 },
          { sh: 'M86 474 Q116 448 146 474 Q176 500 206 474', tone: 'cgold', lw: 9, at: 0.32 },
          { sh: 'M384 292 L452 214', tone: 'ink', lw: 5, at: 0.4 },
          { sh: stick(380, 296, 64, 26, 0.85), tone: 'ink', fill: 'wood', lw: 3.5, at: 0.4 },
          { sh: H.rect(326, 336, 128, 4), tone: 'cgold', fill: 'cgold', lw: 1.5, at: 0.46 },
          { sh: H.rect(300, 420, 180, 130), tone: 'ink', fill: PARCH, lw: 3, at: 0.56 },
          { sh: H.rect(346, 450, 88, 66), tone: 'cgold', fill: 'cgold', fillAlpha: 0.9, lw: 1.5, at: 0.62, tf: slide(0, -90, 0.62, 0.74) }
        ],
        labels: [
          { text: 'Shell gold', x: 150, y: 196, anchor: 'middle', at: 0.04 },
          { text: 'powdered gold with glue', x: 150, y: 378, anchor: 'middle', note: true, at: 0.12 },
          { text: 'applied like paint', x: 150, y: 584, anchor: 'middle', note: true, at: 0.34 },
          { text: 'Gold leaf', x: 390, y: 196, anchor: 'middle', at: 0.4 },
          { text: 'hammered tissue-thin', x: 390, y: 378, anchor: 'middle', note: true, at: 0.48 },
          { text: 'laid onto the page', x: 390, y: 584, anchor: 'middle', note: true, at: 0.72 }
        ]
      };
    },
    // Leaf straight on parchment with egg glair, or more often on a ground of bole, built up to look thick.
    core1: function (H) {
      return {
        title: 'Raised gold on bole',
        steps: [
          { sh: H.rect(50, 440, 190, 40), tone: 'ink', fill: PARCH, lw: 3 },
          { sh: 'M54 436 L236 436', tone: 'muted', lw: 3, at: 0.08 },
          { sh: 'M52 431 L238 431', tone: 'cgold', lw: 5, at: 0.16 },
          { sh: H.rect(300, 440, 190, 40), tone: 'ink', fill: PARCH, lw: 3, at: 0.26 },
          { sh: 'M314 440 Q395 418 476 440 Z', tone: 'ink', fill: BOLE, fillAlpha: 0.7, lw: 2, at: 0.34 },
          { sh: 'M318 440 Q395 400 472 440 Z', tone: 'ink', fill: BOLE, fillAlpha: 0.8, lw: 2, at: 0.42 },
          { sh: 'M322 440 Q395 384 468 440 Z', tone: 'ink', fill: BOLE, fillAlpha: 0.9, lw: 2, at: 0.5 },
          { sh: 'M316 440 Q395 374 474 440', tone: 'cgold', lw: 5, at: 0.62 },
          { sh: arrow(170, 380, 150, 426, 10), tone: 'muted', lw: 2.5, at: 0.1 }
        ],
        labels: [
          { text: 'Bare parchment', x: 145, y: 512, anchor: 'middle', at: 0.04 },
          { text: 'egg glair', x: 184, y: 370, anchor: 'middle', note: true, at: 0.1 },
          { text: 'Armenian bole', x: 395, y: 512, anchor: 'middle', at: 0.32 },
          { text: 'red earth with gypsum', x: 395, y: 538, anchor: 'middle', note: true, at: 0.36 },
          { text: 'more often', x: 395, y: 564, anchor: 'middle', note: true, at: 0.4 },
          { text: 'several layers', x: 395, y: 336, anchor: 'middle', note: true, at: 0.54 },
          { text: 'Gold looks thick', x: 395, y: 304, anchor: 'middle', tone: 'gold', at: 0.66 },
          { text: 'simplified section, not to scale', x: 270, y: 604, anchor: 'middle', note: true, at: 0.86 }
        ]
      };
    },
    // The order of work: an outline drawing first, then a sticky ground on the areas meant for gold.
    deep0: function (H) {
      function page(x, y) { return { pg: H.rect(x, y, 200, 260), out: [H.rect(x + 30, y + 30, 140, 140), H.rect(x + 46, y + 46, 108, 108), H.circle(x + 100, y + 100, 28)], txt: lines(x + 30, y + 200, 140, 3, 18, true) }; }
      function band(x, y) { return [H.rect(x + 30, y + 30, 140, 16), H.rect(x + 30, y + 154, 140, 16), H.rect(x + 30, y + 46, 16, 108), H.rect(x + 154, y + 46, 16, 108), H.circle(x + 100, y + 100, 28)]; }
      var A = page(50, 232), B = page(290, 232);
      return {
        title: 'The order of work',
        steps: [
          { sh: A.pg, tone: 'ink', fill: PARCH, lw: 3 },
          { sh: A.out, tone: 'muted', lw: 2, at: 0.08 },
          { sh: A.txt, tone: 'ink', lw: 2.5, at: 0.14 },
          { sh: 'M244 300 L204 392 M204 392 L200 404 L210 396 M244 300 Q262 270 256 246 Q236 268 230 330', tone: 'ink', lw: 3, at: 0.18 },
          { sh: arrow(256, 360, 282, 360, 10), tone: 'muted', lw: 3, at: 0.4 },
          { sh: B.pg, tone: 'ink', fill: PARCH, lw: 3, at: 0.44 },
          { sh: band(290, 232), tone: BOLE, fill: BOLE, fillAlpha: 0.85, lw: 1, at: 0.52 },
          { sh: B.out, tone: 'muted', lw: 2, at: 0.5 },
          { sh: B.txt, tone: 'ink', lw: 2.5, at: 0.5 }
        ],
        labels: [
          { text: 'Outline drawing', x: 150, y: 216, anchor: 'middle', at: 0.06 },
          { text: 'leadpoint or quill and ink', x: 150, y: 522, anchor: 'middle', note: true, at: 0.22 },
          { text: 'Sticky ground', x: 390, y: 216, anchor: 'middle', at: 0.5 },
          { text: 'areas meant for gold', x: 390, y: 522, anchor: 'middle', note: true, at: 0.58 },
          { text: 'bole or gum ammoniac', x: 390, y: 548, anchor: 'middle', note: true, at: 0.64 },
          { text: 'simplified page', x: 270, y: 596, anchor: 'middle', note: true, at: 0.86 }
        ]
      };
    }
  });

  // ===================================================================== batch 4
  // Pages 2 and 3 of the cards whose page 1 redraws their own coded visual, and all three pages of
  // the shadow-puppetry card's template cut. Same rules: original line art, only what the text says.
  function therm(x, y, h) {
    return 'M' + (x - 6) + ' ' + (y + h - 8) + ' L' + (x - 6) + ' ' + (y + 6) + ' A6 6 0 0 1 ' + (x + 6) + ' ' + (y + 6) + ' L' + (x + 6) + ' ' + (y + h - 8) + ' A12 12 0 1 1 ' + (x - 6) + ' ' + (y + h - 8) + ' Z';
  }
  function snow(cx, cy, r) {
    var d = '';
    for (var k = 0; k < 3; k++) {
      var a = k * Math.PI / 3, dx = r * Math.cos(a), dy = r * Math.sin(a);
      d += 'M' + f1(cx - dx) + ' ' + f1(cy - dy) + ' L' + f1(cx + dx) + ' ' + f1(cy + dy) + ' ';
    }
    return d;
  }
  // points along a quadratic curve between parameters t0 and t1, as a polyline path
  function qpts(x0, y0, qx, qy, x1, y1, t0, t1, n) {
    var d = '';
    for (var i = 0; i <= n; i++) {
      var t = t0 + (t1 - t0) * i / n, u = 1 - t;
      d += (i ? ' L' : 'M') + f1(u * u * x0 + 2 * u * t * qx + t * t * x1) + ' ' + f1(u * u * y0 + 2 * u * t * qy + t * t * y1);
    }
    return d;
  }
  function qy(y0, qy_, y1, t) { var u = 1 - t; return u * u * y0 + 2 * u * t * qy_ + t * t * y1; }
  // a "one turn" icon: an open circle with an arrowhead, turning clockwise
  function turnIcon(cx, cy, r) {
    var ex = f1(cx + r * 0.5), ey = f1(cy - r * 0.866);
    return 'M' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + ex + ' ' + ey + ' ' + arrow(f1(ex - 8.7), f1(ey - 5), ex, ey, 9);
  }
  function gear(cx, cy, r, n, h) {
    var d = '';
    for (var i = 0; i < n; i++) {
      var a0 = i * 2 * Math.PI / n, w = Math.PI / n;
      [[a0, r], [a0 + w * 0.2, r + h], [a0 + w * 0.8, r + h], [a0 + w, r], [a0 + 2 * w, r]].forEach(function (p, j) {
        d += (i === 0 && j === 0 ? 'M' : ' L') + f1(cx + p[1] * Math.cos(p[0])) + ' ' + f1(cy + p[1] * Math.sin(p[0]));
      });
    }
    return d + ' Z';
  }
  // transform an absolute M/L/C/Q/Z path by the matrix [a, b, c, d, e, f]
  function tp(d, m) {
    var out = [], nums = [];
    String(d).replace(/([MLCQZ])|(-?\d*\.?\d+(?:e-?\d+)?)/gi, function (all, cmd, num) {
      if (cmd) { out.push(cmd.toUpperCase()); } else { nums.push(+num); if (nums.length === 2) { out.push(f1(m[0] * nums[0] + m[2] * nums[1] + m[4]) + ' ' + f1(m[1] * nums[0] + m[3] * nums[1] + m[5])); nums = []; } }
      return all;
    });
    return out.join(' ');
  }
  function mx(x, y, s, flip, a) { var c = Math.cos(a || 0), sn = Math.sin(a || 0); return [s * flip * c, s * sn, -s * flip * sn, s * c, x, y]; }
  function mm(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function ap(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  // a jointed flat figure (same family as the bespoke shadow-puppetry cut): body, head and a two-part arm
  var FIG = {
    robe: 'M-15 6 C-20 40 -24 80 -26 120 L-40 196 C-14 204 14 204 40 196 L26 120 C24 80 20 40 15 6 Z',
    head: 'M0 2 C-10 -2 -18 -12 -18 -28 C-18 -44 -6 -54 8 -52 C18 -50 22 -44 22 -38 L32 -30 L22 -26 C24 -20 22 -14 16 -10 L14 -4 C10 0 6 2 0 2 Z',
    crown: 'M-16 -42 L-22 -70 L-9 -55 L-2 -80 L6 -55 L18 -72 L16 -46',
    upper: 'M-5 0 L-5 46 C-5 50 5 50 5 46 L5 0 C5 -4 -5 -4 -5 0 Z',
    lower: 'M-4 0 L-4 42 C-4 46 4 46 4 42 L4 0 C4 -4 -4 -4 -4 0 Z'
  };
  function figure(x, y, s, flip, a1, a2) {
    var b = mx(x, y, s, flip), m1 = mm(b, mx(13, 12, 1, 1, a1)), m2 = mm(m1, mx(0, 46, 1, 1, a2));
    return { body: tp(FIG.robe, b) + ' ' + tp(FIG.head, b), crown: tp(FIG.crown, b), arm: tp(FIG.upper, m1) + ' ' + tp(FIG.lower, m2), neck: ap(b, 0, 30), hand: ap(m2, 0, 44) };
  }
  function figPaint(ctx, H, f, fillCol, lineCol, lw) {
    ctx.fillStyle = fillCol; ctx.strokeStyle = lineCol; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    [f.body, f.arm].forEach(function (d) { H.trace(ctx, H.shape(d)); ctx.fill(); ctx.stroke(); });
    H.trace(ctx, H.shape(f.crown)); ctx.stroke();
  }
  function rodHand(x, y) { return 'M' + (x - 12) + ' ' + y + ' C' + (x - 20) + ' ' + (y + 12) + ' ' + (x - 14) + ' ' + (y + 30) + ' ' + x + ' ' + (y + 34) + ' C' + (x + 12) + ' ' + (y + 36) + ' ' + (x + 18) + ' ' + (y + 24) + ' ' + (x + 12) + ' ' + (y + 10) + ' Z'; }
  function noteGlyph(x, y) { return 'M' + x + ' ' + y + ' L' + x + ' ' + (y - 36) + ' L' + (x + 16) + ' ' + (y - 40) + ' L' + (x + 16) + ' ' + (y - 6); }
  function dot(ctx, x, y, r, col, a) { ctx.globalAlpha = a === undefined ? 1 : a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }

  // ---- heat-pump: page 1 shows the card's own visual
  R('heat-pump', {
    titles: { core0: 'A heat pump in heating mode' },
    // It takes work; the electrical input runs it; heat delivered can exceed the electricity supplied.
    core1: function (H) {
      return {
        title: 'Electricity in, more heat out',
        steps: [
          { sh: therm(92, 214, 110), tone: 'ink', lw: 3.5, at: 0 },
          { sh: H.rect(89, 290, 6, 26), tone: 'accent', lw: 2, fill: 'accent', at: 0.02 },
          { sh: snow(146, 246, 16), tone: 'accent', lw: 3, at: 0.04 },
          { sh: house(372, 214, 1.7), tone: 'ink', fill: 'wood', lw: 3.5, at: 0.06 },
          { sh: H.rect(220, 236, 100, 64), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.12 },
          { sh: 'M278 246 L258 272 L272 272 L262 292 L286 262 L272 262 Z', tone: 'gold', fill: 'gold', lw: 2, at: 0.18 },
          { sh: 'M270 300 L270 330 M258 330 L282 330 L282 346 L258 346 Z M264 346 L264 356 M276 346 L276 356', tone: 'ink', lw: 3, at: 0.2 },
          { sh: [arrow(156, 268, 212, 268, 13), arrow(328, 268, 366, 268, 13)], tone: 'gold', lw: 5, at: 0.26 },
          { sh: curveArrow(110, 380, 270, 450, 430, 380, 13), tone: 'muted', lw: 3, dash: [10, 8], at: 0.06, dur: 1.2 },
          { sh: 'M256 404 L284 432 M284 404 L256 432', tone: 'accent', lw: 4, at: 0.1 },
          { sh: H.rect(60, 512, 110, 22), tone: 'ink', fill: 'accent', lw: 2.5, at: 0.5 },
          { sh: H.rect(60, 574, 110, 22), tone: 'ink', fill: 'accent', lw: 2.5, at: 0.62 },
          { sh: H.rect(170, 574, 250, 22), tone: 'ink', fill: 'gold', lw: 2.5, at: 0.68 },
          { sh: 'M84 240 L100 240 M184 230 L196 236 M180 258 L194 254', tone: 'accent', lw: 3, at: 0.86 }
        ],
        labels: [
          { text: 'Colder outdoors', x: 110, y: 196, anchor: 'middle', at: 0.04 },
          { text: 'Warmer room', x: 423, y: 196, anchor: 'middle', at: 0.08 },
          { text: 'not on its own', x: 270, y: 468, anchor: 'middle', note: true, at: 0.12 },
          { text: 'Electrical input', x: 270, y: 380, anchor: 'middle', at: 0.24 },
          { text: 'Electrical energy supplied', x: 60, y: 502, at: 0.5 },
          { text: 'illustrative, not to scale', x: 184, y: 530, note: true, at: 0.56 },
          { text: 'Heat delivered indoors', x: 60, y: 564, at: 0.62 },
          { text: 'plus heat moved from outside', x: 420, y: 622, anchor: 'end', note: true, at: 0.72 },
          { text: 'the amount depends on the temperatures', x: 270, y: 648, anchor: 'middle', note: true, at: 0.86 }
        ],
        // heat keeps moving through the machine once the arrows are drawn
        anim: function (ctx, L) {
          if (L.t < L.T(0.3)) return;
          for (var i = 0; i < 3; i++) {
            var k = ((L.t - L.T(0.3)) * 0.6 + i / 3) % 1;
            dot(ctx, 156 + 50 * k, 268, 4.5, L.C.gold, Math.sin(k * Math.PI));
            dot(ctx, 328 + 32 * k, 268, 4.5, L.C.gold, Math.sin(k * Math.PI));
          }
        }
      };
    },
    // The two ends of the job: one side absorbs heat, the other releases it; the circuit makes it possible.
    deep0: function (H) {
      return {
        title: 'The two ends of the job',
        steps: [
          { sh: H.rect(340, 250, 140, 90), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0 },
          { sh: 'M360 360 Q372 378 360 396 Q348 414 360 432 M410 360 Q422 378 410 396 Q398 414 410 432 M460 360 Q472 378 460 396 Q448 414 460 432', tone: 'gold', lw: 3, at: 0.02 },
          { sh: H.rect(60, 250, 140, 90), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.3 },
          { sh: ['M76 270 L184 270 L184 284 L76 284 L76 298 L184 298 L184 312 L76 312', 'M356 270 L464 270 L464 284 L356 284 L356 298 L464 298 L464 312 L356 312'], tone: 'accent', lw: 2.5, at: 0.34 },
          { sh: ['M200 270 L340 270', 'M340 320 L200 320'], tone: 'ink', lw: 4, at: 0.42 },
          { sh: H.circle(270, 270, 22), tone: 'ink', fill: 'wood', lw: 4, at: 0.48 },
          { sh: 'M258 262 L282 270 L258 278', tone: 'ink', lw: 3, at: 0.5 },
          { sh: [arrow(88, 398, 88, 352, 12), arrow(130, 398, 130, 352, 12), arrow(172, 398, 172, 352, 12)], tone: 'gold', lw: 4, at: 0.58 },
          { sh: arrow(420, 520, 120, 520, 13), tone: 'muted', lw: 3, dash: [10, 8], at: 0.74 },
          { sh: arrow(120, 584, 420, 584, 14), tone: 'gold', lw: 5, at: 0.82 }
        ],
        labels: [
          { text: 'Indoor unit', x: 410, y: 232, anchor: 'middle', at: 0.02 },
          { text: 'warm air leaving', x: 410, y: 462, anchor: 'middle', note: true, at: 0.06 },
          { text: 'One side', x: 130, y: 232, anchor: 'middle', at: 0.32 },
          { text: 'absorbs heat', x: 130, y: 432, anchor: 'middle', note: true, at: 0.6 },
          { text: 'the other releases it', x: 410, y: 490, anchor: 'middle', note: true, at: 0.66 },
          { text: 'Compressor', x: 270, y: 228, anchor: 'middle', at: 0.5 },
          { text: 'refrigerant circuit', x: 270, y: 372, anchor: 'middle', note: true, at: 0.54 },
          { text: 'natural flow, hot to cold', x: 270, y: 552, anchor: 'middle', note: true, at: 0.76 },
          { text: 'the transfer the circuit makes', x: 270, y: 616, anchor: 'middle', note: true, at: 0.84 }
        ],
        // refrigerant keeps circulating once the loop is drawn: out along the top, back along the bottom
        anim: function (ctx, L) {
          if (L.t < L.T(0.52)) return;
          for (var i = 0; i < 4; i++) {
            var k = ((L.t - L.T(0.52)) * 0.25 + i / 4) % 1, x, y;
            if (k < 0.5) { x = 200 + 280 * k; y = 270; } else { x = 340 - 280 * (k - 0.5); y = 320; }
            if (Math.abs(x - 270) < 26 && y === 270) continue;
            dot(ctx, x, y, 4, L.C.accent, 0.9);
          }
        }
      };
    }
  });

  // ---- venus-clocks
  R('venus-clocks', {
    titles: { core0: 'Three lengths of time' },
    // "Day" as one rotation against the distant stars, or as sunrise to sunrise.
    core1: function (H) {
      var stars = 'M60 214 L72 214 M66 208 L66 220 M104 196 L114 196 M109 191 L109 201 M84 250 L92 250 M88 246 L88 254';
      return {
        title: 'Two ways to count a day',
        steps: [
          { sh: 'M270 196 L270 560', tone: 'muted', lw: 1.5, dash: [6, 8], at: 0 },
          { sh: H.circle(150, 380, 42), tone: 'ink', fill: 'wood', lw: 4, at: 0.04 },
          { sh: stars, tone: 'gold', lw: 3, at: 0.1 },
          { sh: 'M150 380 L80 222', tone: 'muted', lw: 2, dash: [6, 7], at: 0.14 },
          { sh: curveArrow(100, 344, 150, 300, 200, 344, 11), tone: 'accent', lw: 3.5, at: 0.18 },
          { sh: H.circle(390, 380, 42), tone: 'ink', fill: 'wood', lw: 4, at: 0.42 },
          { sh: H.circle(470, 262, 16), tone: 'gold', fill: 'cgold', lw: 3, at: 0.46 },
          { sh: 'M470 236 L470 228 M470 288 L470 296 M444 262 L436 262 M496 262 L502 262 M452 244 L446 238 M488 280 L494 286 M488 244 L494 238 M452 280 L446 286', tone: 'gold', lw: 2.5, at: 0.48 },
          { sh: 'M390 380 L462 270', tone: 'muted', lw: 2, dash: [6, 7], at: 0.5 },
          { sh: curveArrow(340, 344, 390, 300, 440, 344, 11), tone: 'accent', lw: 3.5, at: 0.52 }
        ],
        labels: [
          { text: 'One rotation', x: 150, y: 470, anchor: 'middle', at: 0.16 },
          { text: 'against distant stars', x: 150, y: 500, anchor: 'middle', note: true, at: 0.22 },
          { text: 'about 243 Earth days', x: 150, y: 528, anchor: 'middle', note: true, at: 0.26 },
          { text: 'Sunrise to sunrise', x: 390, y: 470, anchor: 'middle', at: 0.5 },
          { text: 'about 117 Earth days', x: 390, y: 500, anchor: 'middle', note: true, at: 0.56 },
          { text: 'both useful; different questions', x: 270, y: 610, anchor: 'middle', note: true, at: 0.82 }
        ],
        // both planets keep turning slowly; a marker on each surface shows the spin
        anim: function (ctx, L) {
          if (L.t < L.T(0.2)) return;
          [[150, 380, 0.2], [390, 380, 0.54]].forEach(function (p) {
            if (L.t < L.T(p[2])) return;
            var a = -Math.PI / 2 + (L.t - L.T(p[2])) * 0.5;
            dot(ctx, p[0] + 30 * Math.cos(a), p[1] + 30 * Math.sin(a), 5, L.C.accent);
          });
        }
      };
    },
    // A turning platform moving around a lamp: facing the wall again is not facing the lamp again.
    deep0: function (H) {
      var cx = 270, cy = 390, R0 = 140;
      var move = function (L) {
        var k = L.EP(L.t, L.T(0.3), L.T(0.66)), th = Math.PI / 2 - k * Math.PI / 2;
        return { x: cx + R0 * Math.cos(th) - 270, y: cy + R0 * Math.sin(th) - 530, r: k * Math.PI * 2, ox: 270, oy: 530 };
      };
      return {
        title: 'A turning platform around a lamp',
        steps: [
          { sh: 'M120 196 L420 196 M136 196 L124 180 M176 196 L164 180 M216 196 L204 180 M256 196 L244 180 M296 196 L284 180 M336 196 L324 180 M376 196 L364 180 M416 196 L404 180', tone: 'ink', lw: 3, at: 0 },
          { sh: H.circle(cx, cy, R0), tone: 'muted', lw: 2, dash: [8, 9], at: 0.06 },
          { sh: H.circle(cx, cy, 16), tone: 'gold', fill: 'cgold', lw: 3, at: 0.1 },
          { sh: 'M270 360 L270 352 M270 420 L270 428 M240 390 L232 390 M300 390 L308 390 M249 369 L243 363 M291 411 L297 417 M291 369 L297 363 M249 411 L243 417', tone: 'gold', lw: 2.5, at: 0.12 },
          { sh: H.merge(H.circle(270, 530, 24), H.shape(arrow(270, 540, 270, 512, 10))), tone: 'ink', fill: 'wood', lw: 3.5, at: 0.18, tf: move },
          { sh: arrow(410, 360, 410, 252, 13), tone: 'gold', lw: 4, at: 0.72 },
          { sh: arrow(382, 390, 300, 390, 13), tone: 'accent', lw: 3.5, dash: [9, 7], at: 0.8 }
        ],
        labels: [
          { text: 'Wall', x: 270, y: 228, anchor: 'middle', at: 0.04 },
          { text: 'Lamp', x: 270, y: 344, anchor: 'middle', at: 0.14 },
          { text: 'Turning platform', x: 270, y: 588, anchor: 'middle', at: 0.2 },
          { text: 'facing the wall again', x: 410, y: 240, anchor: 'middle', note: true, at: 0.74 },
          { text: 'the lamp in a different direction', x: 270, y: 624, anchor: 'middle', note: true, at: 0.82 }
        ],
        anim: function (ctx, L) {
          if (L.t < L.T(0.14)) return;
          dot(ctx, cx, cy, 30 + 3 * Math.sin(L.t * 3), L.C.cgold, 0.18);
        }
      };
    }
  });

  // ---- suspension-bridge
  function bridge(H, at) {
    var sus = '';
    for (var x = 180; x <= 360; x += 30) { var t = (x - 150) / 240; sus += 'M' + x + ' ' + f1(qy(252, 560, 252, t)) + ' L' + x + ' 440 '; }
    return [
      { sh: 'M40 520 L500 520', tone: 'muted', lw: 2.5, at: at },
      { sh: [H.rect(144, 248, 12, 272), H.rect(384, 248, 12, 272)], tone: 'ink', fill: 'wood', lw: 3, at: at + 0.02 },
      { sh: [H.rect(40, 498, 32, 22), H.rect(468, 498, 32, 22)], tone: 'ink', fill: 'ink', lw: 2, at: at + 0.04 },
      { sh: H.rect(156, 440, 228, 8), tone: 'ink', fill: 'ivory', lw: 3, at: at + 0.06 },
      { sh: ['M56 498 Q110 400 150 252', 'M150 252 Q270 560 390 252', 'M390 252 Q430 400 484 498'], tone: 'accent', lw: 4, at: at + 0.08 },
      { sh: sus, tone: 'accent', lw: 2, at: at + 0.12 }
    ];
  }
  R('suspension-bridge', {
    titles: { core0: 'Cables, towers and anchorages' },
    // Main cables in tension, towers in compression: different jobs that connect.
    core1: function (H) {
      return {
        title: 'Tension and compression',
        steps: bridge(H, 0).concat([
          { sh: [arrow(250, 396, 196, 368, 12), arrow(290, 396, 344, 368, 12)], tone: 'gold', lw: 4.5, at: 0.2 },
          { sh: [arrow(150, 184, 150, 232, 12), arrow(126, 510, 126, 454, 12), arrow(390, 184, 390, 232, 12), arrow(414, 510, 414, 454, 12)], tone: 'ink', lw: 4, at: 0.42 },
          { sh: ['M224 556 L176 512', 'M316 556 L364 512'], tone: 'muted', lw: 1.5, dash: [5, 6], at: 0.46 },
          { sh: [H.circle(150, 252, 14), H.circle(390, 252, 14)], tone: 'gold', lw: 4, at: 0.72 }
        ]),
        labels: [
          { text: 'Tension', x: 270, y: 262, anchor: 'middle', at: 0.22 },
          { text: 'cables pulled tight', x: 270, y: 290, anchor: 'middle', note: true, at: 0.26 },
          { text: 'Compression', x: 270, y: 580, anchor: 'middle', at: 0.44 },
          { text: 'towers squeezed downward', x: 270, y: 608, anchor: 'middle', note: true, at: 0.48 },
          { text: 'where the jobs connect', x: 270, y: 198, anchor: 'middle', note: true, at: 0.74 },
          { text: 'simplified, not to scale', x: 270, y: 642, anchor: 'middle', note: true, at: 0.86 }
        ],
        anim: function (ctx, L) {
          if (L.t < L.T(0.76)) return;
          var a = 0.25 + 0.25 * Math.sin((L.t - L.T(0.76)) * 3);
          dot(ctx, 150, 252, 22, L.C.gold, a); dot(ctx, 390, 252, 22, L.C.gold, a);
        }
      };
    },
    // Follow a parked car's weight: deck, ropes, main cables, tower tops, towers, ground.
    deep0: function (H) {
      var y240 = f1(qy(252, 560, 252, 0.375));
      var path = [[230, 440], [240, 440], [240, y240]];
      var ptsL = [], ptsR = [];
      for (var i = 0; i <= 12; i++) { var t = 0.375 - 0.375 * i / 12; ptsL.push([150 + 240 * t, qy(252, 560, 252, t)]); }
      for (var j = 0; j <= 12; j++) { var u = 0.375 + 0.625 * j / 12; ptsR.push([150 + 240 * u, qy(252, 560, 252, u)]); }
      var tour = path.concat(ptsL, [[150, 520]]);
      return {
        title: 'The weight’s route to the ground',
        steps: bridge(H, 0).concat([
          { sh: 'M208 438 L208 424 L218 414 L244 414 L254 424 L254 438 Z', tone: 'ink', fill: 'wood', lw: 3, at: 0.06 },
          { sh: H.rect(156, 440, 228, 8), tone: 'gold', lw: 4, at: 0.14 },
          { sh: arrow(240, 440, 240, f1(+y240 + 4), 11), tone: 'gold', lw: 5, at: 0.3 },
          { sh: [qpts(150, 252, 270, 560, 390, 252, 0.375, 0, 14), qpts(150, 252, 270, 560, 390, 252, 0.375, 1, 20)], tone: 'gold', lw: 5, at: 0.44 },
          { sh: [H.circle(150, 252, 14), H.circle(390, 252, 14)], tone: 'gold', lw: 4, at: 0.56 },
          { sh: [arrow(130, 266, 130, 510, 13), arrow(410, 266, 410, 510, 13)], tone: 'gold', lw: 5, at: 0.68 },
          { sh: 'M120 532 L180 532 M360 532 L420 532 M126 532 L118 544 M146 532 L138 544 M166 532 L158 544 M366 532 L358 544 M386 532 L378 544 M406 532 L398 544', tone: 'accent', lw: 3, at: 0.8 }
        ]),
        labels: [
          { text: 'Road deck', x: 300, y: 478, anchor: 'middle', at: 0.14 },
          { text: 'Vertical ropes', x: 270, y: 300, anchor: 'middle', at: 0.32 },
          { text: 'Main cables', x: 44, y: 232, at: 0.46 },
          { text: 'Tower tops', x: 270, y: 224, anchor: 'middle', at: 0.58 },
          { text: 'Ground', x: 270, y: 572, anchor: 'middle', at: 0.82 },
          { text: 'simplified, not to scale', x: 270, y: 640, anchor: 'middle', note: true, at: 0.88 }
        ],
        // once the whole route is drawn, a gold dot keeps retracing it
        anim: function (ctx, L) {
          if (L.t < L.T(0.9)) return;
          var segs = [], tot = 0;
          for (var i = 1; i < tour.length; i++) { var dx = tour[i][0] - tour[i - 1][0], dy = tour[i][1] - tour[i - 1][1], l = Math.sqrt(dx * dx + dy * dy); segs.push(l); tot += l; }
          var left = ((L.t - L.T(0.9)) * 120) % tot;
          for (var k = 0; k < segs.length; k++) {
            if (left <= segs[k]) { var p = left / segs[k]; dot(ctx, tour[k][0] + (tour[k + 1][0] - tour[k][0]) * p, tour[k][1] + (tour[k + 1][1] - tour[k][1]) * p, 6, L.C.gold); break; }
            left -= segs[k];
          }
        }
      };
    }
  });

  // ---- bicycle-gears
  R('bicycle-gears', {
    titles: { core0: 'Two chain drives' },
    // More pedal turns for the same ground in a lower gear; more force per turn in a higher one.
    core1: function (H) {
      var rowA = [120, 210, 300, 390], rowB = [165, 345];
      return {
        title: 'The same ground, two gears',
        steps: [
          { sh: 'M60 318 L480 318 M60 306 L60 330 M480 306 L480 330', tone: 'muted', lw: 2.5, at: 0 },
          { sh: rowA.map(function (x) { return turnIcon(x, 274, 20); }), tone: 'accent', lw: 3.5, at: 0.04 },
          { sh: 'M60 474 L480 474 M60 462 L60 486 M480 462 L480 486', tone: 'muted', lw: 2.5, at: 0.3 },
          { sh: rowB.map(function (x) { return turnIcon(x, 430, 20); }), tone: 'accent', lw: 5.5, at: 0.34 },
          { sh: rowB.map(function (x) { return arrow(x, 382, x, 404, 9); }), tone: 'ink', lw: 4, at: 0.4 },
          { sh: 'M60 500 L60 510 L480 510 L480 500', tone: 'muted', lw: 2, at: 0.46 },
          { sh: 'M258 620 L270 600 L282 620 Z', tone: 'ink', fill: 'ink', lw: 2, at: 0.66 },
          { sh: H.merge(H.shape('M150 598 L390 598'), H.merge(H.circle(150, 590, 7), H.circle(390, 590, 7))), tone: 'ink', lw: 4, at: 0.68,
            tf: function (L) { var k = L.EP(L.t, L.T(0.7), L.T(0.8)); return { r: k * 0.08 * Math.sin((L.t - L.T(0.7)) * 1.6), ox: 270, oy: 598 }; } }
        ],
        labels: [
          { text: 'Lower gear', x: 60, y: 226, at: 0.02 },
          { text: 'more pedal revolutions', x: 480, y: 226, anchor: 'end', note: true, at: 0.1 },
          { text: 'Higher gear', x: 60, y: 366, at: 0.32 },
          { text: 'more pedal force', x: 480, y: 366, anchor: 'end', note: true, at: 0.42 },
          { text: 'the same ground (illustrative counts)', x: 270, y: 536, anchor: 'middle', note: true, at: 0.48 },
          { text: 'Force', x: 150, y: 566, anchor: 'middle', at: 0.7 },
          { text: 'Pedaling speed', x: 390, y: 566, anchor: 'middle', at: 0.72 },
          { text: 'gears cannot create energy', x: 270, y: 648, anchor: 'middle', note: true, at: 0.86 }
        ],
        // a rider dot crosses the same ground on both rows; each pedal turn lights up as it passes
        anim: function (ctx, L) {
          if (L.t < L.T(0.5)) return;
          var k = ((L.t - L.T(0.5)) / 4) % 1, x = 60 + 420 * k;
          dot(ctx, x, 318, 6, L.C.gold); dot(ctx, x, 474, 6, L.C.gold);
          ctx.strokeStyle = L.C.gold; ctx.lineWidth = 3;
          rowA.forEach(function (cx) { if (x > cx) { ctx.beginPath(); ctx.arc(cx, 274, 27, 0, Math.PI * 2); ctx.stroke(); } });
          rowB.forEach(function (cx) { if (x > cx) { ctx.beginPath(); ctx.arc(cx, 430, 27, 0, Math.PI * 2); ctx.stroke(); } });
        }
      };
    },
    // Count the teeth: a front ring with twice the rear's teeth turns the rear twice per pedal turn.
    deep0: function (H) {
      var spin = function (cx, cy, n) { return function (L) { var k = L.EP(L.t, L.T(0.5), L.T(0.82)); return { r: k * n * Math.PI * 2, ox: cx, oy: cy }; }; };
      var teeth = function (cx, cy, r, n) { var o = []; for (var i = 0; i < n; i++) { var a = (i + 0.5) * 2 * Math.PI / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; };
      var tf_ = teeth(170, 380, 112, 32), tr_ = teeth(410, 380, 62, 16);
      return {
        title: 'Counting teeth',
        steps: [
          { sh: gear(170, 380, 104, 32, 9), tone: 'ink', fill: 'wood', lw: 3, at: 0, tf: spin(170, 380, 1) },
          { sh: gear(410, 380, 54, 16, 9), tone: 'ink', fill: 'wood', lw: 3, at: 0.04, tf: spin(410, 380, 2) },
          { sh: 'M170 266 L410 316 M170 494 L410 444', tone: 'ink', lw: 3, dash: [4, 5], at: 0.08 },
          { sh: H.merge(H.shape('M170 380 L230 380'), H.rect(226, 368, 12, 24)), tone: 'ink', fill: 'ink', lw: 5, at: 0.12, tf: spin(170, 380, 1) },
          { sh: H.merge(H.circle(410, 380, 7), H.shape('M410 380 L410 344')), tone: 'accent', lw: 4, at: 0.14, tf: spin(410, 380, 2) },
          { sh: curveArrow(110, 300, 170, 248, 230, 300, 11), tone: 'accent', lw: 3, at: 0.5 }
        ],
        labels: [
          { text: 'Front chainring', x: 170, y: 232, anchor: 'middle', at: 0.06 },
          { text: 'Rear sprocket', x: 410, y: 300, anchor: 'middle', at: 0.08 },
          { text: 'twice the rear’s teeth', x: 170, y: 532, anchor: 'middle', note: true, at: 0.42 },
          { text: 'one pedal turn', x: 170, y: 560, anchor: 'middle', note: true, at: 0.52 },
          { text: '2 turns per pedal turn', x: 410, y: 494, anchor: 'middle', note: true, at: 0.84 },
          { text: 'usual chain drive', x: 270, y: 624, anchor: 'middle', note: true, at: 0.9 }
        ],
        // gold dots count the teeth: all of the front, then all of the rear
        anim: function (ctx, L) {
          var nf = Math.floor(32 * L.P(L.t, L.T(0.16), L.T(0.36))), nr = Math.floor(16 * L.P(L.t, L.T(0.3), L.T(0.42)));
          var rf = L.EP(L.t, L.T(0.5), L.T(0.82)) * Math.PI * 2;
          for (var i = 0; i < nf; i++) { var a = (i + 0.5) * 2 * Math.PI / 32 + rf; dot(ctx, 170 + 112 * Math.cos(a), 380 + 112 * Math.sin(a), 3.5, L.C.gold); }
          for (var j = 0; j < nr; j++) { var b = (j + 0.5) * 2 * Math.PI / 16 + rf * 2; dot(ctx, 410 + 62 * Math.cos(b), 380 + 62 * Math.sin(b), 3.5, L.C.gold); }
        }
      };
    }
  });

  // ---- gps-relativity
  R('gps-relativity', {
    titles: { core0: 'A satellite clock and a ground clock' },
    // Speed puts the clocks about 7 microseconds a day behind, gravity about 45 ahead: net about 38 ahead.
    core1: function (H) {
      var Z = 200, s = 6, tick = function (y, gap) { var d = ''; for (var x = 150; x <= 486; x += gap) d += 'M' + f1(x) + ' ' + y + ' L' + f1(x) + ' ' + (y - 16) + ' '; return d + 'M150 ' + y + ' L486 ' + y; };
      return {
        title: 'Speed, gravity and the net gain',
        steps: [
          { sh: 'M' + Z + ' 236 L' + Z + ' 470', tone: 'muted', lw: 2, dash: [6, 7], at: 0 },
          { sh: arrow(Z, 264, Z - 7 * s, 264, 10), tone: 'ink', lw: 6, at: 0.02 },
          { sh: arrow(Z, 344, Z + 45 * s, 344, 13), tone: 'accent', lw: 6, at: 0.12 },
          { sh: arrow(Z, 424, Z + 38 * s, 424, 13), tone: 'gold', lw: 7, at: 0.36 },
          { sh: tick(560, 30), tone: 'ink', lw: 3, at: 0.62 },
          { sh: tick(620, 33), tone: 'accent', lw: 3, at: 0.68 }
        ],
        labels: [
          { text: 'in step with the ground', x: Z, y: 226, anchor: 'middle', note: true, at: 0.01 },
          { text: 'Speed', x: 40, y: 270, at: 0.02 },
          { text: 'about 7 microseconds a day behind', x: Z + 12, y: 296, note: true, at: 0.06 },
          { text: 'Gravity', x: 40, y: 350, at: 0.12 },
          { text: 'about 45 microseconds a day ahead', x: Z + 12, y: 376, note: true, at: 0.16 },
          { text: 'Net', x: 40, y: 430, at: 0.36 },
          { text: 'about 38 microseconds a day ahead', x: Z + 12, y: 456, note: true, at: 0.4 },
          { text: 'Ground', x: 40, y: 560, at: 0.62 },
          { text: 'Satellite, as built', x: 40, y: 594, note: true, at: 0.68 },
          { text: 'tick spacing exaggerated', x: 486, y: 648, anchor: 'end', note: true, at: 0.76 }
        ],
        // a dot runs along each row of ticks at its own rate: the satellite clock ticks slightly slower
        anim: function (ctx, L) {
          if (L.t < L.T(0.72)) return;
          var e = L.t - L.T(0.72), n1 = Math.floor(e * 2.5) % 12, n2 = Math.floor(e * 2.5 * 30 / 33) % 11;
          dot(ctx, 150 + n1 * 30, 538, 4.5, L.C.ink); dot(ctx, 150 + n2 * 33, 598, 4.5, L.C.accent);
        }
      };
    },
    // Distance = speed of light x travel time, so a tiny timing error becomes a large distance error.
    deep0: function (H) {
      return {
        title: 'Tiny timing error, large distance error',
        steps: [
          { sh: 'M396 196 L444 196 L444 226 L396 226 Z M352 202 L388 202 L388 220 L352 220 Z M452 202 L488 202 L488 220 L452 220 Z M388 211 L396 211 M444 211 L452 211', tone: 'ink', fill: 'wood', lw: 3, at: 0 },
          { sh: 'M98 312 L122 312 L122 352 L98 352 Z M104 344 L116 344', tone: 'ink', fill: 'ivory', lw: 3, at: 0.04 },
          { sh: 'M410 232 L120 306', tone: 'accent', lw: 3, dash: [10, 8], at: 0.08 },
          { sh: H.rect(60, 418, 6, 18), tone: 'gold', fill: 'gold', lw: 2, at: 0.36 },
          { sh: arrow(70, 446, 70, 476, 9), tone: 'muted', lw: 2.5, at: 0.5 },
          { sh: H.rect(60, 484, 380, 18), tone: 'gold', fill: 'gold', lw: 2, at: 0.56, dur: 1.2 }
        ],
        labels: [
          { text: 'Satellite', x: 420, y: 264, anchor: 'middle', at: 0.02 },
          { text: 'Receiver', x: 110, y: 384, anchor: 'middle', at: 0.06 },
          { text: 'distance = speed of light × travel time', x: 270, y: 590, anchor: 'middle', note: true, at: 0.16 },
          { text: 'a tiny timing error', x: 80, y: 434, note: true, at: 0.38 },
          { text: 'a large error in distance', x: 60, y: 530, note: true, at: 0.6 }
        ],
        anim: function (ctx, L) {
          if (L.t < L.T(0.1)) return;
          var k = ((L.t - L.T(0.1)) * 0.7) % 1;
          dot(ctx, 410 - 290 * k, 232 + 74 * k, 5, L.C.accent);
        }
      };
    }
  });

  // ---- woodcut-reversal
  function letterR(ctx, L, x, y, at, flip, col) {
    var p = L.EP(L.t, L.T(at), L.T(at) + 0.6);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(flip ? -p : p, p);
    ctx.font = '700 92px "Playfair Display"'; ctx.letterSpacing = '0px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = col; ctx.fillText('R', 0, 4); ctx.restore();
  }
  R('woodcut-reversal', {
    titles: { core0: 'Block face and paper print' },
    // Carved as an ordinary R it prints backward; reversed first, it prints readable.
    core1: function (H) {
      return {
        title: 'Carving it reversed',
        words: ['the letter “R”, drawn four times (twice reversed)'],
        steps: [
          { sh: [H.rect(90, 236, 120, 120), H.rect(90, 432, 120, 120)], tone: 'ink', fill: 'wood', lw: 3.5, at: 0 },
          { sh: [H.rect(330, 236, 120, 120), H.rect(330, 432, 120, 120)], tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.04 },
          { sh: [arrow(222, 296, 318, 296, 13), arrow(222, 492, 318, 492, 13)], tone: 'muted', lw: 3, at: 0.12 },
          { sh: 'M90 566 L210 566', tone: 'gold', lw: 4, at: 0.56 }
        ],
        labels: [
          { text: 'Block face', x: 150, y: 214, anchor: 'middle', at: 0.02 },
          { text: 'Paper print', x: 390, y: 214, anchor: 'middle', at: 0.04 },
          { text: 'an ordinary R', x: 150, y: 384, anchor: 'middle', note: true, at: 0.1 },
          { text: 'prints backward', x: 390, y: 384, anchor: 'middle', note: true, at: 0.22 },
          { text: 'reversed first', x: 150, y: 594, anchor: 'middle', note: true, at: 0.42 },
          { text: 'a readable R', x: 390, y: 594, anchor: 'middle', note: true, at: 0.54 },
          { text: 'planning what appears after contact', x: 270, y: 640, anchor: 'middle', note: true, at: 0.78 }
        ],
        anim: function (ctx, L) {
          letterR(ctx, L, 150, 296, 0.08, false, L.C.ink);
          letterR(ctx, L, 390, 296, 0.18, true, L.C.ink);
          letterR(ctx, L, 150, 492, 0.4, true, L.C.ink);
          letterR(ctx, L, 390, 492, 0.5, false, L.C.ink);
        }
      };
    },
    // A stamp with a left-pointing arrow on its inked face prints an arrow pointing right.
    deep0: function (H) {
      var press = function (L) { var d = L.EP(L.t, L.T(0.16), L.T(0.28)) - L.EP(L.t, L.T(0.32), L.T(0.44)); return { y: 64 * d }; };
      return {
        title: 'A stamp’s arrow',
        steps: [
          { sh: 'M60 424 L240 424', tone: 'ink', lw: 4, at: 0 },
          { sh: 'M136 250 L164 250 L164 300 L136 300 Z M110 300 L190 300 L190 340 L110 340 Z', tone: 'ink', fill: 'wood', lw: 3.5, at: 0.02, tf: press },
          { sh: 'M110 340 L190 340 L190 348 L110 348 Z', tone: 'ink', fill: 'accent', lw: 2, at: 0.06, tf: press },
          { sh: H.rect(300, 208, 170, 128), tone: 'ink', fill: 'wood', lw: 3.5, at: 0.06 },
          { sh: arrow(440, 272, 330, 272, 26), tone: 'accent', lw: 10, at: 0.1 },
          { sh: 'M110 424 L190 424', tone: 'accent', lw: 8, at: 0.3 },
          { sh: H.rect(300, 420, 170, 128), tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.46 },
          { sh: arrow(330, 484, 440, 484, 26), tone: 'ink', lw: 10, at: 0.52 },
          { sh: curveArrow(484, 300, 506, 380, 484, 460, 11), tone: 'muted', lw: 2.5, at: 0.5 }
        ],
        labels: [
          { text: 'Stamp', x: 150, y: 228, anchor: 'middle', at: 0.04 },
          { text: 'Inked face', x: 385, y: 196, anchor: 'middle', at: 0.08 },
          { text: 'points left', x: 385, y: 362, anchor: 'middle', note: true, at: 0.12 },
          { text: 'press, then lift', x: 150, y: 468, anchor: 'middle', note: true, at: 0.3 },
          { text: 'Print', x: 385, y: 408, anchor: 'middle', at: 0.48 },
          { text: 'points right', x: 385, y: 574, anchor: 'middle', note: true, at: 0.56 },
          { text: 'the same reversal as a woodcut', x: 270, y: 630, anchor: 'middle', note: true, at: 0.8 }
        ]
      };
    }
  });

  // ---- shadow-puppetry: the template cut (the bespoke cut has its own scenes)
  var swing = function (L, ph) { return Math.sin(L.t * 1.7 + ph) * 0.35; };
  R('shadow-puppetry', {
    // Figures of leather or paper behind a lit screen, moved with rods, with music and singing.
    core0: function (H) {
      return {
        title: 'Figures, rods, screen and music',
        steps: [
          { sh: H.rect(80, 236, 380, 250), tone: 'ink', fill: 'cgold', fillAlpha: 0.32, lw: 4, at: 0 },
          { sh: 'M104 486 L98 512 M436 486 L442 512', tone: 'ink', lw: 4, at: 0.02 },
          { sh: [noteGlyph(448, 584), noteGlyph(482, 572)], tone: 'accent', lw: 3.5, at: 0.5 },
          { sh: [H.circle(442, 584, 7), H.circle(458, 580, 7), H.circle(476, 572, 7), H.circle(492, 568, 7)], tone: 'accent', fill: 'accent', lw: 2, at: 0.52 },
          { sh: 'M432 522 C438 514 444 514 450 522 C456 530 462 530 468 522 C474 514 480 514 486 522', tone: 'accent', lw: 3, at: 0.56 }
        ],
        labels: [
          { text: 'Lit screen', x: 270, y: 222, anchor: 'middle', at: 0.04 },
          { text: 'figures of leather or paper', x: 270, y: 264, anchor: 'middle', note: true, at: 0.2 },
          { text: 'Rods', x: 150, y: 610, anchor: 'middle', at: 0.36 },
          { text: 'Music and singing', x: 410, y: 610, anchor: 'middle', at: 0.54 },
          { text: 'light, silhouettes and sound', x: 270, y: 646, anchor: 'middle', note: true, at: 0.8 }
        ],
        anim: function (ctx, L, H) {
          var a = L.EP(L.t, L.T(0.06), L.T(0.16));
          if (a <= 0) return;
          ctx.globalAlpha = a;
          var f1_ = figure(190, 338, 0.7, 1, -0.4 + swing(L, 0), -0.6), f2 = figure(350, 338, 0.7, -1, -0.3 + swing(L, 2), -0.5 + swing(L, 1) * 0.5);
          figPaint(ctx, H, f1_, L.C.ink, L.C.ink, 2.5); figPaint(ctx, H, f2, L.C.ink, L.C.ink, 2.5);
          var r = L.EP(L.t, L.T(0.3), L.T(0.4));
          if (r > 0) {
            ctx.globalAlpha = a * r; ctx.strokeStyle = L.C.gold; ctx.lineWidth = 2.5;
            [[f1_.neck, 150, 540], [f1_.hand, 200, 546], [f2.neck, 390, 540], [f2.hand, 340, 546]].forEach(function (q) { ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[1], q[2]); ctx.stroke(); });
            ctx.fillStyle = L.C.wood; ctx.strokeStyle = L.C.ink; ctx.lineWidth = 3;
            [[150, 536], [200, 542], [390, 536], [340, 542]].forEach(function (p) { H.trace(ctx, H.shape(rodHand(p[0], p[1]))); ctx.fill(); ctx.stroke(); });
          }
          ctx.globalAlpha = 1;
        }
      };
    },
    // Skills passed down; a figure on display shows an object, a performance makes it act.
    core1: function (H) {
      return {
        title: 'On display, in performance',
        steps: [
          { sh: [person(150, 250, 0.9), person(270, 256, 0.75), person(390, 262, 0.62)], tone: 'accent', lw: 3.5, at: 0 },
          { sh: [arrow(184, 240, 230, 240, 10), arrow(304, 246, 352, 246, 10)], tone: 'muted', lw: 3, at: 0.06 },
          { sh: 'M96 560 L204 560 L204 576 L96 576 Z M150 560 L150 540', tone: 'ink', fill: 'wood', lw: 3, at: 0.26 },
          { sh: H.rect(300, 372, 176, 200), tone: 'ink', fill: 'cgold', fillAlpha: 0.32, lw: 3.5, at: 0.44 },
          { sh: noteGlyph(452, 440), tone: 'accent', lw: 3, at: 0.6 },
          { sh: H.circle(446, 440, 6), tone: 'accent', fill: 'accent', lw: 2, at: 0.62 }
        ],
        labels: [
          { text: 'families, troupes, master to pupil', x: 270, y: 330, anchor: 'middle', note: true, at: 0.08 },
          { text: 'On display', x: 150, y: 352, anchor: 'middle', at: 0.26 },
          { text: 'shows an object', x: 150, y: 608, anchor: 'middle', note: true, at: 0.34 },
          { text: 'In performance', x: 388, y: 358, anchor: 'middle', at: 0.46 },
          { text: 'joints, voices and music', x: 388, y: 608, anchor: 'middle', note: true, at: 0.62 },
          { text: 'coordinated skills make it act', x: 270, y: 642, anchor: 'middle', note: true, at: 0.82 }
        ],
        anim: function (ctx, L, H) {
          var a = L.EP(L.t, L.T(0.28), L.T(0.36));
          if (a > 0) { ctx.globalAlpha = a; figPaint(ctx, H, figure(150, 422, 0.6, 1, -0.2, -0.2), L.C.wood, L.C.ink, 3); }
          var b = L.EP(L.t, L.T(0.48), L.T(0.56));
          if (b > 0) {
            ctx.globalAlpha = b;
            var f = figure(376, 420, 0.6, 1, -0.5 + swing(L, 0), -0.7 + swing(L, 1));
            figPaint(ctx, H, f, L.C.ink, L.C.ink, 2.5);
            ctx.strokeStyle = L.C.gold; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(f.hand[0], f.hand[1]); ctx.lineTo(400, 586); ctx.moveTo(f.neck[0], f.neck[1]); ctx.lineTo(360, 586); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      };
    },
    // A side view: the screen divides the visible story from the hands, rods, music and voices behind it.
    deep0: function (H) {
      var bob = function (L) { return { y: Math.sin(L.t * 1.6) * 8 * L.EP(L.t, L.T(0.5), L.T(0.6)) }; };
      return {
        title: 'Two sides of the screen',
        steps: [
          { sh: 'M270 210 L270 520 M262 204 L278 204 M262 526 L278 526 M270 526 L270 576 M246 576 L294 576', tone: 'ink', lw: 4, at: 0 },
          { sh: 'M60 470 C70 450 120 450 130 470 L136 540 L54 540 Z M95 440 C80 440 74 428 74 418 C74 404 84 396 95 396 C106 396 116 404 116 418 C116 428 110 440 95 440 Z', tone: 'ink', fill: 'wood', lw: 3, at: 0.08 },
          { sh: 'M262 300 L248 300 L248 450 L262 450 Z', tone: 'ink', fill: 'ink', lw: 2, at: 0.14, tf: bob },
          { sh: 'M420 300 C420 318 470 318 470 300 Z M445 314 L445 330 M432 332 L458 332 M445 300 C436 288 440 278 445 268 C450 278 454 288 445 300 Z', tone: 'gold', fill: 'cgold', lw: 3, at: 0.36 },
          { sh: ['M420 290 L300 260', 'M418 300 L300 330', 'M420 310 L300 410'], tone: 'gold', lw: 1.5, dash: [5, 6], at: 0.4 },
          { sh: 'M276 300 L284 300 L284 450 L276 450 Z', tone: 'ink', fill: 'wood', lw: 2.5, at: 0.44, tf: bob },
          { sh: ['M284 310 L380 498', 'M284 400 L404 500'], tone: 'ink', lw: 2.5, at: 0.5, tf: bob },
          { sh: ['M370 494 C362 506 368 524 382 528 C394 530 400 518 394 504 Z', 'M396 496 C390 508 396 526 410 528 C422 528 426 516 420 504 Z'], tone: 'ink', fill: 'wood', lw: 3, at: 0.54 },
          { sh: noteGlyph(470, 440), tone: 'accent', lw: 3, at: 0.72 },
          { sh: [H.circle(464, 440, 7), H.circle(480, 436, 7)], tone: 'accent', fill: 'accent', lw: 2, at: 0.74 },
          { sh: 'M400 360 C406 352 412 352 418 360 C424 368 430 368 436 360 C442 352 448 352 454 360', tone: 'accent', lw: 3, at: 0.76 }
        ],
        labels: [
          { text: 'Screen', x: 270, y: 190, anchor: 'middle', at: 0.02 },
          { text: 'Visible story', x: 100, y: 372, anchor: 'middle', at: 0.1 },
          { text: 'figures and their movements', x: 150, y: 600, anchor: 'middle', note: true, at: 0.18 },
          { text: 'Behind the screen', x: 400, y: 190, anchor: 'middle', at: 0.38 },
          { text: 'hands controlling the rods', x: 512, y: 628, anchor: 'end', note: true, at: 0.56 },
          { text: 'music and voices', x: 505, y: 404, anchor: 'end', note: true, at: 0.78 }
        ],
        anim: function (ctx, L) {
          if (L.t < L.T(0.4)) return;
          dot(ctx, 445, 288, 18 + 2 * Math.sin(L.t * 9), L.C.cgold, 0.25);
        }
      };
    }
  });

  // ===================================================================== hook test (24 Dec 2026)
  // Real figures for the three hook-test cards that had only template figures, so their first figure no
  // longer repeats the cover question. Each shows only what its page's approved card text says.
  function grains(cx0, cy0, cols, rows, r, gap, jit) {
    var out = [], j = jit ? seq(jit, cols * rows * 2, -1, 1) : null, q = 0;
    for (var row = 0; row < rows; row++) for (var c = 0; c < cols; c++) {
      var x = cx0 + c * (2 * r + gap) + (row % 2 ? r + gap / 2 : 0), y = cy0 + row * (2 * r + gap) * 0.88;
      if (j) { x += j[q++] * gap * 0.9; y += j[q++] * gap * 0.9; }
      out.push(circleD(f1(x), f1(y), r));
    }
    return out;
  }
  function circleD(cx, cy, r) { return 'M' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx + r) + ' ' + cy + ' Z'; }

  // ---- tube-map: hook + core0, core1, deep0
  R('tube-map', {
    // 1908: the whole Underground on one map; later designers bent geography (center enlarged, lines
    // straightened); Beck, a draughtsman for the Underground since 1924.
    core0: function (H) {
      return {
        title: 'Geography, then bent geography',
        steps: [
          { sh: [H.rect(52, 214, 196, 196), H.rect(292, 214, 196, 196)], tone: 'ink', fill: 'ivory', lw: 3 },
          { sh: 'M66 262 C100 240 120 300 150 290 C180 280 196 330 236 318', tone: 'accent', lw: 4, at: 0.06 },
          { sh: 'M90 400 C96 350 140 340 132 300 C126 270 160 250 170 226', tone: 'ink', lw: 4, at: 0.1 },
          { sh: 'M62 360 C110 372 150 330 200 352 C220 360 230 380 242 384', tone: 'muted', lw: 4, at: 0.14 },
          { sh: 'M304 300 L372 300 L404 268 L476 268', tone: 'accent', lw: 4, at: 0.36 },
          { sh: 'M352 400 L352 300 L388 264 L388 226', tone: 'ink', lw: 4, at: 0.4 },
          { sh: 'M302 352 L476 352', tone: 'muted', lw: 4, at: 0.44 },
          { sh: circleD(372, 316, 46), tone: 'gold', lw: 2.5, dash: [7, 6], at: 0.5 },
          { sh: 'M254 312 L286 312 M276 302 L286 312 L276 322', tone: 'ink', lw: 3, at: 0.3 },
          // Beck's drawing board: a set square and a pencil
          { sh: 'M200 470 L200 566 L296 566 Z M216 506 L216 550 L260 550 Z', tone: 'ink', fill: 'wood', lw: 3, at: 0.7 },
          { sh: 'M312 470 L360 566 M306 474 L318 466 L366 562 L360 570 Z', tone: 'ink', lw: 3, at: 0.74 }
        ],
        labels: [
          { text: '1908 map', x: 150, y: 200, anchor: 'middle', at: 0.04 },
          { text: 'the whole system on one map', x: 150, y: 436, anchor: 'middle', note: true, at: 0.18 },
          { text: 'Bent geography', x: 390, y: 200, anchor: 'middle', at: 0.34 },
          { text: 'center enlarged, lines straightened', x: 390, y: 436, anchor: 'middle', note: true, at: 0.54 },
          { text: 'Draughtsman since 1924', x: 270, y: 604, anchor: 'middle', at: 0.78 },
          { text: 'simplified lines, not a real map', x: 270, y: 636, anchor: 'middle', note: true, at: 0.84 }
        ]
      };
    },
    // Beck's diagram: the order of stations, each line's direction and where lines cross, not real distances;
    // only horizontal, vertical and 45-degree lines, stations evenly spaced, center enlarged, outer reaches squeezed.
    core1: function (H) {
      var ticks = function (pts) { return pts.map(function (p) { return 'M' + p[0] + ' ' + (p[1] - 9) + ' L' + p[0] + ' ' + (p[1] + 9); }).join(' '); };
      var vt = function (pts) { return pts.map(function (p) { return 'M' + (p[0] - 9) + ' ' + p[1] + ' L' + (p[0] + 9) + ' ' + p[1]; }).join(' '); };
      return {
        title: 'Order, direction, crossings',
        steps: [
          { sh: 'M60 330 L480 330', tone: 'accent', lw: 6 },
          { sh: ticks([[90, 330], [150, 330], [210, 330], [330, 330], [390, 330], [450, 330]]), tone: 'accent', lw: 4, at: 0.08 },
          { sh: 'M270 200 L270 540', tone: 'ink', lw: 6, at: 0.16 },
          { sh: vt([[270, 230], [270, 280], [270, 390], [270, 450], [270, 510]]), tone: 'ink', lw: 4, at: 0.22 },
          { sh: 'M130 530 L370 290 L440 220', tone: 'muted', lw: 6, at: 0.3 },
          { sh: [circleD(270, 330, 13), circleD(330, 330, 11), circleD(270, 390, 11)], tone: 'ink', fill: 'ivory', lw: 3.5, at: 0.4 },
          { sh: circleD(270, 340, 104), tone: 'gold', lw: 2.5, dash: [7, 6], at: 0.66 },
          // the three allowed directions
          { sh: 'M386 486 L470 486 M386 486 L386 402 M386 486 L446 426', tone: 'ink', lw: 3, at: 0.56 }
        ],
        labels: [
          { text: 'Stations in order', x: 270, y: 186, anchor: 'middle', at: 0.12 },
          { text: 'where lines cross', x: 66, y: 372, anchor: 'start', note: true, at: 0.44 },
          { text: 'Horizontal, vertical, 45°', x: 428, y: 524, anchor: 'middle', at: 0.6 },
          { text: 'center enlarged', x: 60, y: 250, anchor: 'start', note: true, at: 0.7 },
          { text: 'evenly spaced, not real distances', x: 270, y: 600, anchor: 'middle', note: true, at: 0.76 }
        ]
      };
    },
    // 1932: accepted, with some lingering doubts; Beck an outsider, from a technical rather than creative background.
    deep0: function (H) {
      return {
        title: 'Accepted on the second try',
        steps: [
          { sh: 'M120 220 L300 220 L300 470 L120 470 Z M180 220 L180 470 M240 220 L240 470', tone: 'ink', fill: 'ivory', lw: 3 },
          { sh: 'M134 300 L166 300 L192 274 L226 274 M210 420 L210 300 L230 280 M134 380 L286 380', tone: 'accent', lw: 3, at: 0.1 },
          { sh: 'M330 330 L360 362 L430 268', tone: 'gold', lw: 7, at: 0.3 },
          { sh: 'M398 406 Q398 386 418 386 Q438 386 438 404 Q438 418 420 424 L420 440 M420 456 L420 460', tone: 'muted', lw: 4, at: 0.46 },
          // a compass from a technical drawing kit
          { sh: 'M210 520 L170 610 M210 520 L250 610 M210 506 L210 520 M200 506 L220 506 M178 576 L242 576', tone: 'ink', lw: 3.5, at: 0.68 }
        ],
        labels: [
          { text: 'Accepted 1932', x: 380, y: 240, anchor: 'middle', at: 0.34 },
          { text: 'with some lingering doubts', x: 418, y: 492, anchor: 'middle', note: true, at: 0.5 },
          { text: 'Technical background', x: 330, y: 560, anchor: 'start', at: 0.72 },
          { text: 'an outsider', x: 330, y: 592, anchor: 'start', note: true, at: 0.78 }
        ]
      };
    }
  });

  // ---- meter-survey: hook + core0, core1, deep0
  R('meter-survey', {
    // The meter taken from the Earth: one ten-millionth of the distance from the North Pole to the equator,
    // on a line through Paris.
    core0: function (H) {
      // a quarter of the Earth: centre (86, 596), radius 380
      var cx = 86, cy = 596, r = 380, a = 49 * Math.PI / 180, px = f1(cx + r * Math.cos(a)), py = f1(cy - r * Math.sin(a));
      return {
        title: 'Measured from the Earth itself',
        steps: [
          { sh: 'M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy, tone: 'ink', lw: 4 },
          { sh: 'M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' M' + cx + ' ' + cy + ' L' + (cx + r) + ' ' + cy, tone: 'muted', lw: 2.5, dash: [8, 7], at: 0.1 },
          { sh: 'M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy, tone: 'accent', lw: 7, at: 0.3 },
          { sh: circleD(px, py, 8), tone: 'ink', fill: 'gold', lw: 3, at: 0.46 }
        ],
        labels: [
          { text: 'North Pole', x: 104, y: 230, anchor: 'start', at: 0.06 },
          { text: 'Equator', x: 466, y: 630, anchor: 'end', at: 0.12 },
          { text: 'Paris', x: px + 16, y: py - 8, anchor: 'start', at: 0.5 },
          { text: 'one meter: 1/10,000,000 of this line', x: 120, y: 470, anchor: 'start', note: true, at: 0.66 },
          { text: 'not to scale', x: 120, y: 504, anchor: 'start', note: true, at: 0.72 }
        ]
      };
    },
    // About seven years later, a bar of platinum; the curvature was miscalculated, so the bar came out
    // slightly short; its length was kept anyway.
    core1: function (H) {
      return {
        title: 'A bar slightly short',
        steps: [
          { sh: H.rect(70, 300, 360, 52), tone: 'ink', fill: '#B9B2A2', lw: 3 },
          { sh: 'M70 386 L470 386 M70 374 L70 398 M470 374 L470 398', tone: 'muted', lw: 3, dash: [9, 7], at: 0.3 },
          { sh: 'M430 290 L430 410 M470 290 L470 410', tone: 'gold', lw: 3, at: 0.46 },
          { sh: 'M430 280 L470 280 M440 272 L430 280 L440 288 M460 272 L470 280 L460 288', tone: 'gold', lw: 3, at: 0.5 },
          { sh: 'M180 520 L210 552 L270 476', tone: 'accent', lw: 7, at: 0.76 }
        ],
        labels: [
          { text: 'Platinum bar', x: 250, y: 284, anchor: 'middle', at: 0.06 },
          { text: 'the length it was meant to have', x: 270, y: 430, anchor: 'middle', note: true, at: 0.34 },
          { text: 'Slightly short', x: 450, y: 252, anchor: 'end', tone: 'gold', at: 0.52 },
          { text: 'gap not to scale', x: 450, y: 456, anchor: 'end', note: true, at: 0.56 },
          { text: 'Kept as the meter', x: 290, y: 546, anchor: 'start', at: 0.8 }
        ]
      };
    },
    // The route in two unequal parts: Delambre, Dunkirk to Rodez (the longer northern one); Méchain, Rodez to
    // Barcelona; triangulation with the Borda repeating circle.
    deep0: function (H) {
      var tri = '', ys = [200, 260, 320, 380, 440, 500, 560, 600], x0 = 230, x1 = 310;
      for (var i = 0; i + 1 < ys.length; i++) tri += 'M' + (i % 2 ? x1 : x0) + ' ' + ys[i] + ' L' + (i % 2 ? x0 : x1) + ' ' + ys[i + 1] + ' ';
      return {
        title: 'Two unequal parts',
        steps: [
          { sh: 'M270 200 L270 600', tone: 'ink', lw: 4 },
          { sh: [circleD(270, 200, 9), circleD(270, 470, 9), circleD(270, 600, 9)], tone: 'ink', fill: 'ivory', lw: 3, at: 0.06 },
          { sh: 'M232 210 L232 462 M224 210 L240 210 M224 462 L240 462', tone: 'accent', lw: 4, at: 0.2 },
          { sh: 'M232 478 L232 592 M224 478 L240 478 M224 592 L240 592', tone: 'gold', lw: 4, at: 0.3 },
          { sh: tri, tone: 'muted', lw: 2, dash: [6, 6], at: 0.5 },
          // the Borda repeating circle: a ring on a stand with a sighting tube
          { sh: circleD(420, 380, 44), tone: 'ink', lw: 3.5, at: 0.7 },
          { sh: 'M380 364 L460 396 M420 424 L420 470 M396 470 L444 470 M420 380 L420 380', tone: 'ink', lw: 3.5, at: 0.74 }
        ],
        labels: [
          { text: 'Dunkirk', x: 290, y: 206, anchor: 'start', at: 0.08 },
          { text: 'Rodez', x: 290, y: 476, anchor: 'start', at: 0.1 },
          { text: 'Barcelona', x: 290, y: 606, anchor: 'start', at: 0.12 },
          { text: 'Delambre', x: 214, y: 340, anchor: 'end', tone: 'accent', at: 0.24 },
          { text: 'Méchain', x: 214, y: 540, anchor: 'end', tone: 'gold', at: 0.34 },
          { text: 'triangulation', x: 120, y: 420, anchor: 'middle', note: true, at: 0.54 },
          { text: 'Borda repeating circle', x: 420, y: 316, anchor: 'middle', note: true, at: 0.78 },
          { text: 'schematic, not to scale', x: 420, y: 540, anchor: 'middle', note: true, at: 0.84 }
        ]
      };
    }
  });

  // ---- wet-sand-footprint: hook + core0, core1, deep0, deep1
  R('wet-sand-footprint', {
    // Dilatancy: densely packed grains have to spread apart before they can flow; they need room to move.
    core0: function (H) {
      return {
        title: 'Packed grains need room to move',
        steps: [
          { sh: [H.rect(52, 250, 196, 196), H.rect(292, 250, 196, 196)], tone: 'ink', lw: 3 },
          { sh: grains(74, 272, 7, 8, 13, 1), tone: 'ink', fill: 'wood', lw: 2, at: 0.1 },
          { sh: grains(318, 278, 6, 7, 13, 8, 17), tone: 'ink', fill: 'wood', lw: 2, at: 0.4 },
          { sh: 'M256 348 L284 348 M274 338 L284 348 L274 358', tone: 'ink', lw: 3, at: 0.36 },
          { sh: 'M300 474 L480 474 M300 466 L300 482 M480 466 L480 482', tone: 'accent', lw: 3, at: 0.66 }
        ],
        labels: [
          { text: 'Densely packed', x: 150, y: 232, anchor: 'middle', at: 0.08 },
          { text: 'Spread apart', x: 390, y: 232, anchor: 'middle', at: 0.38 },
          { text: 'extra room to move past one another', x: 270, y: 512, anchor: 'middle', note: true, at: 0.6 },
          { text: 'Dilatancy', x: 270, y: 566, anchor: 'middle', tone: 'accent', at: 0.72 }
        ]
      };
    },
    // Your foot deforms the sand and makes it expand; the water drains away, so the sand around it looks dry.
    core1: function (H) {
      return {
        title: 'Your foot spreads the sand',
        steps: [
          { sh: H.rect(40, 380, 460, 200), tone: 'ink', fill: '#CDBE97', lw: 3 },
          // a bare foot seen from the side, pressing on the surface
          { sh: 'M206 222 L206 336 Q206 378 236 378 L350 378 Q374 378 374 362 Q370 344 330 340 L282 330 Q258 324 256 300 L256 222', tone: 'ink', fill: 'ivory', lw: 4, at: 0.16, tf: slide(0, -40, 0.16, 0.34) },
          { sh: 'M140 381 Q156 448 290 452 Q424 448 440 381 Z', tone: 'ink', fill: 'wood', lw: 2.5, at: 0.4 },
          { sh: 'M176 412 L126 412 M136 402 L126 412 L136 422 M404 412 L454 412 M444 402 L454 412 L444 422', tone: 'ink', lw: 3, at: 0.46 },
          { sh: 'M220 510 L220 566 M210 554 L220 566 L230 554 M360 510 L360 566 M350 554 L360 566 L370 554', tone: 'accent', lw: 3, at: 0.66 }
        ],
        labels: [
          { text: 'Your foot', x: 392, y: 300, anchor: 'start', at: 0.24 },
          { text: 'Sand expands', x: 290, y: 496, anchor: 'middle', at: 0.5 },
          { text: 'Water drains away', x: 270, y: 612, anchor: 'middle', tone: 'accent', at: 0.7 },
          { text: 'looks dry around the foot', x: 270, y: 640, anchor: 'middle', note: true, at: 0.78 }
        ]
      };
    },
    // Reynolds pictured the luminiferous ether as a mass of rigid grains touching one another.
    deep0: function (H) {
      return {
        title: 'Rigid grains touching',
        steps: [
          { sh: circleD(270, 390, 170), tone: 'muted', lw: 2.5, dash: [8, 7] },
          { sh: grains(150, 270, 8, 9, 14, 0).filter(function (d, i) { var c = i % 8, r = Math.floor(i / 8), x = 150 + c * 28 + (r % 2 ? 14 : 0) - 270, y = 270 + r * 28 * 0.88 - 390; return x * x + y * y < 150 * 150; }), tone: 'ink', fill: 'wood', lw: 2, at: 0.12 }
        ],
        labels: [
          { text: 'The ether, as Reynolds pictured it', x: 270, y: 196, anchor: 'middle', note: true, at: 0.06 },
          { text: 'Rigid grains touching', x: 270, y: 600, anchor: 'middle', at: 0.6 }
        ]
      };
    },
    // The demonstration: a rubber balloon of buckshot, the voids filled with water, joined to a water-filled
    // glass tube; squeezing it loosened the buckshot, drew water in and lowered the level in the tube.
    deep1: function (H) {
      return {
        title: 'Reynolds’ balloon of buckshot',
        steps: [
          { sh: H.ell(200, 440, 120, 110), tone: 'ink', fill: '#DCE3E4', lw: 4 },
          { sh: grains(118, 370, 7, 6, 9, 2, 5).filter(function (d, i) { var c = i % 7, r = Math.floor(i / 7), x = 118 + c * 20 + (r % 2 ? 10 : 0) - 200, y = 370 + r * 20 * 0.88 - 440; return (x * x) / (100 * 100) + (y * y) / (92 * 92) < 1; }), tone: 'ink', fill: 'muted', lw: 1.5, at: 0.14 },
          { sh: 'M310 404 L410 404 L410 210 M310 420 L426 420 L426 210', tone: 'ink', lw: 3.5, at: 0.3 }
        ],
        labels: [
          { text: 'Rubber balloon', x: 200, y: 300, anchor: 'middle', at: 0.08 },
          { text: 'buckshot, voids filled with water', x: 200, y: 590, anchor: 'middle', note: true, at: 0.2 },
          { text: 'Glass tube', x: 438, y: 236, anchor: 'start', at: 0.34 },
          { text: 'water level', x: 438, y: 300, anchor: 'start', note: true, at: 0.5 }
        ],
        // water in the tube, falling as the balloon is squeezed and draws it in
        anim: function (ctx, L) {
          if (L.t < L.T(0.36)) return;
          var lvl = 250 + 70 * L.EP(L.t, L.T(0.6), L.T(0.85));
          ctx.save(); ctx.fillStyle = 'rgba(76,107,80,0.35)'; ctx.fillRect(412, lvl, 12, 402 - lvl); ctx.fillRect(312, 406, 112, 12);
          ctx.strokeStyle = L.C.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(408, lvl); ctx.lineTo(428, lvl); ctx.stroke(); ctx.restore();
        }
      };
    }
  });

})();
