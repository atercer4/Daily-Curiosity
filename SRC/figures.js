'use strict';
// The paper cover's figure (owner pick, 28 December 2026; docs/DESIGN_SYSTEM.md section 7): Figure 1 of the card's
// Short, drawn on a canvas by the Shorts renderer's own engine. SRC/shorts/engine.js and SRC/shorts/drawings.js are
// unchanged copies of docs/video/shorts-renderer/src/ (a test keeps them identical), so the cover and the Short show
// the same drawing. The lines draw themselves on once when motion is allowed; otherwise the drawing appears finished.
// The page makes no network requests here: everything is drawn from the card and the engine's own scene code.
const DCFigures = (() => {
  const engine = typeof DCENGINE === 'undefined' ? null : DCENGINE;
  const cleared = typeof SHORT_FIGURES_CLEARED === 'undefined' ? [] : SHORT_FIGURES_CLEARED;
  const W = 540, H = 960, DRAW_MS = 4500;
  // DESIGN_SYSTEM.md: labels stay at least 13px on screen. The engine draws its labels at fixed sizes in its 540px
  // design space, so a figure shows only where it is wide enough for its smallest label to reach 13px.
  const MIN_LABEL_PX = 13, MAX_WIDTH = 460;
  // Plate shapes the engine draws. A visual with any other shape (an ellipse, say) keeps its SVG cover drawing.
  const ENGINE_SHAPES = ['rect', 'circle', 'line', 'polyline', 'polygon', 'path'];
  // The engine reads path data in absolute commands only (M L H V C Q A Z); anything else would be drawn wrongly.
  const ENGINE_PATH = /^[MLHVCQAZ0-9eE.,\s+-]*$/;
  const fontsReady = typeof document !== 'undefined' && document.fonts && document.fonts.load
    ? Promise.all(['700 18px "Source Sans 3"', '600 18px "Source Sans 3"', 'italic 400 24px "Playfair Display"', '700 24px "Playfair Display"']
      .map(font => document.fonts.load(font))).catch(() => null)
    : Promise.resolve();
  const builds = new Map();

  // The engine's Short for this card, laid out once the fonts are in. Null if the engine can't build it.
  function build(entry) {
    if (builds.has(entry.id)) return builds.get(entry.id);
    let short = null;
    try { short = engine.build(entry, { cut: 'long', select: engine.defaults(entry, 'long'), open: 'hot' }); } catch (error) { short = null; }
    builds.set(entry.id, short);
    return short;
  }

  // Figure 1 shows when it redraws the card's own approved visual, or when its hand-drawn scene has been cleared.
  function eligible(short, entry) {
    const page = short && short.pages && short.pages[0];
    if (!page) return false;
    if (page.tpl === 'visual') {
      const shapes = entry.visual && Array.isArray(entry.visual.shapes) ? entry.visual.shapes : [];
      return shapes.every(shape => ENGINE_SHAPES.indexOf(shape.el) !== -1 && (shape.el !== 'path' || ENGINE_PATH.test(String(shape.d || ''))));
    }
    return page.tpl === 'drawn' && cleared.indexOf(entry.id) !== -1;
  }

  const start = short => Math.max(0, short.pages[0].at);
  const end = short => short.pages[0].b - 0.05;

  // The finished drawing's bounds in the engine's 540 x 960 design space, so the canvas crops to the drawing.
  function bounds(short) {
    const probe = document.createElement('canvas');
    probe.width = W; probe.height = H;
    const ctx = probe.getContext('2d');
    short.figurePage(ctx, 1, 0, end(short), 0, 0);
    const data = ctx.getImageData(0, 0, W, H).data;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 10) {
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (x1 < 0) return null;
    const pad = 10;
    const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad);
    return { x: left, y: top, w: Math.min(W, x1 + pad) - left, h: Math.min(H, y1 + pad) - top };
  }

  // The smallest label size in the figure, in design pixels (the engine shrinks a plate's labels to fit).
  function smallestLabel(short) {
    const layout = short._L && short._L();
    const labels = layout && layout.pageLayouts && layout.pageLayouts[0] && layout.pageLayouts[0].labels;
    let px = 18; // the engine's label and note faces
    if (Array.isArray(labels)) for (const item of labels) {
      const size = /(\d+(?:\.\d+)?)px/.exec(item && item.f && item.f.font || '');
      if (size) px = Math.min(px, Number(size[1]));
    }
    return px;
  }

  function draw(canvas, short, box, progress, width) {
    const ratio = Math.min(2.5, window.devicePixelRatio || 1);
    const pixels = Math.round(width * ratio);
    if (canvas.width !== pixels) { canvas.width = pixels; canvas.height = Math.round(pixels * box.h / box.w); }
    const ctx = canvas.getContext('2d'), scale = canvas.width / box.w;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    short.figurePage(ctx, scale, 0, start(short) + (end(short) - start(short)) * progress, -box.x * scale, -box.y * scale);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  // The words a screen reader hears: the card's own alt text for its visual, or the cleared scene's label words.
  function label(short, entry) {
    if (short.pages[0].tpl === 'visual' && entry.visual && entry.visual.alt) return entry.visual.alt;
    const layout = short._L && short._L();
    const words = layout && layout.pageLayouts && layout.pageLayouts[0] && layout.pageLayouts[0].labels;
    const list = Array.isArray(words) ? words.map(word => word.s).filter(Boolean) : [];
    return 'Drawing from the Short' + (list.length ? ': ' + list.join(', ') : '');
  }

  // A <figure> for the Today cover, or null when this card has no figure to show. It draws itself once attached.
  // fallback (the card's SVG cover drawing, or null) takes the canvas's place where the screen is too narrow;
  // onFallback is called each time it is put back, so its labels can be scaled again.
  function cover(entry, fallback, onFallback) {
    if (!engine || typeof document === 'undefined' || !document.body || document.body.getAttribute('data-look') !== 'paper') return null;
    const short = build(entry);
    if (!eligible(short, entry)) return null;
    const figure = document.createElement('figure');
    figure.className = 'cover-figure';
    const canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img');
    figure.append(canvas);
    fontsReady.then(() => {
      try {
        if (!short.laidOut) { const sizing = document.createElement('canvas'); sizing.width = W; sizing.height = H; short.layout(sizing.getContext('2d')); short.laidOut = true; }
        const box = bounds(short);
        if (!box) { figure.remove(); return; }
        const smallest = smallestLabel(short);
        canvas.setAttribute('aria-label', label(short, entry));
        canvas.style.aspectRatio = box.w + ' / ' + box.h;
        let progress = 1, width = 0;
        // Show the canvas where its labels reach 13px, else the SVG fallback, else nothing; checked again on resize.
        const fit = () => {
          const room = figure.parentElement ? figure.parentElement.clientWidth : 0;
          width = Math.min(MAX_WIDTH, room || MAX_WIDTH);
          const labelPx = smallest * width / box.w;
          canvas.setAttribute('data-min-label-px', labelPx.toFixed(1));
          const show = labelPx >= MIN_LABEL_PX ? canvas : fallback;
          if (show && figure.firstChild !== show) {
            figure.replaceChildren(show);
            if (show === fallback && typeof onFallback === 'function') onFallback(fallback);
          }
          if (!show) figure.replaceChildren();
          figure.hidden = !show;
          if (show === canvas) draw(canvas, short, box, progress, width);
        };
        const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!still) {
          progress = 0;
          const began = performance.now();
          const step = now => {
            if (!figure.isConnected) return;
            progress = Math.min(1, (now - began) / DRAW_MS);
            if (canvas.isConnected) draw(canvas, short, box, progress, width);
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
        fit();
        if (typeof ResizeObserver !== 'undefined' && figure.parentElement) new ResizeObserver(() => { if (figure.isConnected) fit(); }).observe(figure.parentElement);
      } catch (error) {
        if (fallback) { figure.replaceChildren(fallback); if (typeof onFallback === 'function') onFallback(fallback); } else figure.remove();
      }
    });
    return figure;
  }

  return { cover };
})();
