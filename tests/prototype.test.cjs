// Dependency-free content and application-wiring checks; not browser emulation.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
const vm = require('node:vm');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const categories = ['Science & Nature', 'Engineering & Technology', 'Arts & Culture', 'History & Society'];
class NodeStub {
  constructor(tag) { this.tag = tag; this.children = []; this.attributes = {}; this.events = {}; this.open = false; }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren() { this.children = []; }
  setAttribute(key, value) { this.attributes[key] = value; }
  getAttribute(key) { return this.attributes[key]; }
  addEventListener(type, callback) { this.events[type] = callback; }
  focus() { this.focused = true; NodeStub.active = this; }
  contains(node) { return node === this || this.children.some(child => child instanceof NodeStub && child.contains(node)); }
}
// The original 20-card daily order. Phase 2 appends new cards after these; this prefix never changes.
const ORIGINAL_DAILY_IDS = ['venus-clocks', 'suspension-bridge', 'woodcut-reversal', 'rosetta-scripts', 'coral-partners',
  'stainless-surface', 'shadow-puppetry', 'ming-banknote', 'basalt-columns', 'heat-pump', 'washoku', 'carnegie-libraries',
  'autumn-pigments', 'qr-recovery', 'gothic-light', 'penny-black', 'tree-ring-calendar', 'bicycle-gears', 'ultramarine', 'roman-amphorae'];
// extra: synthetic cards appended (in the test only) to content and to the end of the daily order.
// card: the data-card id a card page (cards/<id>/) puts on the root element; none on the home page.
function fixture(initialRandom = 0, date = { year: 2026, month: 10, day: 22 }, extra = [], card = null, shortLinks = {}) {
  const controls = new NodeStub('div'), cabinet = new NodeStub('ul'), cabinetCount = new NodeStub('p'), article = new NodeStub('article'), today = new NodeStub('article'), count = new NodeStub('span');
  const cover = Object.fromEntries(['#today-question', '#today-tease', '#cover-category', '#cover-number', '#today-date', '#today-cover', '.masthead', '#cover-drawing-slot', '#today-numbers', '#cover-short-slot'].map(id => [id, new NodeStub({ '#today-date': 'time', '#today-cover': 'section', '.masthead': 'header', '#cover-drawing-slot': 'div', '#today-numbers': 'div', '#cover-short-slot': 'span' }[id] || 'p')]));
  let random = initialRandom;
  const math = Object.create(Math);
  math.random = () => random;
  const documentEvents = {};
  NodeStub.active = null;
  // The root element starts with data-rendering, as in index.html; app.js removes it after the first render (issue #70).
  const root = Object.assign(new NodeStub('html'), { removeAttribute(key) { delete this.attributes[key]; } });
  root.setAttribute('data-rendering', '');
  if (card) root.setAttribute('data-card', card);
  const windowEvents = {};
  const context = vm.createContext({ Math: math, window: { addEventListener: (type, callback) => { windowEvents[type] = callback; } }, document: {
    documentElement: root,
    visibilityState: 'visible',
    get activeElement() { return NodeStub.active; },
    addEventListener: (type, callback) => { documentEvents[type] = callback; },
    querySelector: selector => {
      if (selector === '#categories') return controls;
      if (selector === '#cabinet') return cabinet;
      if (selector === '#cabinet-count') return cabinetCount;
      if (selector === '#curiosity') return article;
      if (selector === '#today-curiosity') return today;
      if (selector in cover) return cover[selector];
      throw Error('Unexpected selector ' + selector);
    },
    querySelectorAll: selector => {
      if (selector === '[data-library-count]') return [count];
      throw Error('Unexpected selector ' + selector);
    },
    createElement: tag => new NodeStub(tag),
    createElementNS: (ns, tag) => Object.assign(new NodeStub(tag), { namespace: ns })
  }});
  vm.runInContext(read('SRC/content.js') + (extra.length ? '\nDAILY_CURIOSITIES.push(...' + JSON.stringify(extra) + ');' : ''), context);
  const entries = vm.runInContext('DAILY_CURIOSITIES', context);
  const daily = read('SRC/daily.js');
  const listEnd = daily.indexOf('\n]);');
  vm.runInContext(extra.length ? daily.slice(0, listEnd) + extra.map(e => ',\n  ' + JSON.stringify(e.id)).join('') + daily.slice(listEnd) : daily, context);
  let calendar = date;
  context.readLocalCalendarDate = () => calendar; // Inject calendar fields, not a mocked clock.
  // The Shorts links (SRC/shorts.js) load before app.js, as in index.html; tests may add links for the run.
  vm.runInContext(read('SRC/shorts.js') + '\nObject.assign(SHORT_LINKS, ' + JSON.stringify(shortLinks) + ');', context);
  vm.runInContext(read('SRC/app.js'), context);
  // Simulates the tab being hidden and shown again on a (possibly) different local calendar date.
  const setVisibility = state => { context.document.visibilityState = state; documentEvents.visibilitychange(); };
  return { controls, cabinet, cabinetCount, article, today, count, cover, root, context, entries, documentEvents, windowEvents, setVisibility,
    setRandom: value => { random = value; }, setCalendar: value => { calendar = value; } };
}
function descendants(node, tag) {
  return node.children.flatMap(child => [...(child.tag === tag ? [child] : []), ...descendants(child, tag)]);
}
function find(node, predicate) {
  return node.children.flatMap(child => [...(predicate(child) ? [child] : []), ...find(child, predicate)]);
}
const title = f => find(f.article, n => n.className === 'card-title')[0].textContent;
const headingLevels = article => find(article, n => /^h[1-6]$/.test(n.tag)).map(n => [Number(n.tag[1]), n.textContent]);
const words = text => text.trim().split(/\s+/u).length;
// The cabinet (issue #24; Direction F order restored in issue #45; featured view in issue #82): controls are the
// chips ("Featured" + categories); the last grid item is the "?" tile.
const surpriseButton = f => f.cabinet.children[f.cabinet.children.length - 1].children[0];
const tiles = f => f.cabinet.children.slice(0, -1);
const tileFor = (f, id) => tiles(f).find(t => find(t, n => n.className === 'tile-title')[0].id === 'tile-title-' + id);
const tileButton = (f, id) => find(tileFor(f, id), n => n.tag === 'button')[0];
const filterButton = (f, name) => f.controls.children.find(n => n.filter === name);
// The landing view's per-category "Explore <category> →" button, the last button of a featured tile.
const exploreButton = item => find(item, n => n.className === 'tile-explore')[0];
// The featured card of each category: its first card in library order.
const featuredIds = f => categories.map(c => Array.from(f.entries).find(e => e.category === c).id);
// A chip's accessible name: the full category (aria-label) or its visible text ("Featured").
const chipName = n => n.attributes['aria-label'] || n.textContent;
// Opens a card the way a reader does: through its tile, choosing its category first if the grid doesn't show it.
function selectEntry(f, index) {
  if (!tileFor(f, f.entries[index].id)) filterButton(f, f.entries[index].category).events.click();
  tileButton(f, f.entries[index].id).events.click();
}
// Opens a card through the "?" tile by steering Math.random to its slot.
function surpriseTo(f, index) {
  if (title(f) === f.entries[index].title) surpriseButton(f).events.click();
  const candidates = Array.from(f.entries).filter(e => e.title !== title(f));
  const slot = candidates.findIndex(e => e.id === f.entries[index].id);
  f.setRandom((slot + 0.5) / candidates.length);
  surpriseButton(f).events.click();
}
// Reading rows (issue #45): The idea, Look closer and Remember this? are sibling disclosures; the recall response is
// nested in Remember this?. Explore cards start fully closed; Today opens only The idea (todayOpen = true).
function assertClosed(article, todayOpen = false) {
  const layers = descendants(article, 'details');
  assert.equal(layers.length, 4);
  assert.deepEqual(layers.slice(0, 3), article.children.filter(n => n.tag === 'details'), 'three sibling rows');
  assert.deepEqual(layers.map(node => node.open), [todayOpen, false, false, false]);
  assert.ok(descendants(layers[2], 'details').includes(layers[3]), 'the response sits inside Remember this?');
}

test('at least twenty sourced cards with unique IDs and titles, balanced categories, and all three beats', () => {
  const { entries } = fixture();
  const n = entries.length;
  assert.ok(n >= 20);
  assert.equal(new Set(entries.map(e => e.id)).size, n);
  assert.equal(new Set(entries.map(e => e.title)).size, n);
  const counts = categories.map(category => entries.filter(e => e.category === category).length);
  assert.ok(Math.min(...counts) >= 5, 'every category keeps its original five cards');
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 2, 'no category more than 2 cards ahead: ' + counts);
  entries.forEach(entry => {
    assert.ok(categories.includes(entry.category));
    const counts = [words(entry.hook), words(entry.core.join(' ')), words(entry.deep.join(' '))];
    assert.ok(counts[0] >= 20 && counts[0] <= 35, entry.id + ' hook');
    assert.ok(counts[1] >= 85 && counts[1] <= 115, entry.id + ' core');
    assert.ok(counts[2] >= 130 && counts[2] <= 175, entry.id + ' deep');
    assert.ok(entry.sources.length > 0);
    for (const source of entry.sources) {
      assert.ok(source.label.length > 12);
      assert.equal(new URL(source.url).protocol, 'https:');
    }
  });
});

test('five native chips expose one selected state; the "?" tile closes the grid; initial hook without a gate', () => {
  const f = fixture();
  assert.deepEqual(f.controls.children.map(chipName), ['Featured', ...categories]);
  // Chips show a short name (part of the accessible name) and a decorative category dot.
  f.controls.children.slice(1).forEach((chip, i) => {
    const [dot, label] = chip.children;
    assert.equal(dot.attributes['aria-hidden'], 'true');
    assert.ok(categories[i].startsWith(label.textContent), 'visible label is part of the accessible name');
    assert.equal(chip.attributes['data-category'], ['science', 'engineering', 'arts', 'history'][i]);
  });
  assert.ok(f.controls.children.every(n => n.tag === 'button' && n.type === 'button'));
  assert.equal(f.controls.children[0].attributes['aria-pressed'], 'true');
  assert.equal(f.controls.children.filter(n => n.attributes['aria-pressed'] === 'true').length, 1);
  const surprise = surpriseButton(f);
  assert.equal(f.cabinet.children[f.cabinet.children.length - 1].className, 'tile tile-surprise');
  assert.equal(surprise.tag, 'button'); assert.equal(surprise.type, 'button');
  assert.equal(surprise.children[0].textContent, '?');
  assert.equal(surprise.children[0].attributes['aria-hidden'], 'true');
  assert.equal(surprise.children[1].textContent, 'Take me somewhere unexpected');
  assert.equal(surprise.children[2].textContent, `One of ${f.entries.length} ideas, chosen at random.`, 'count comes from the library');
  assert.equal(title(f), f.entries[0].title);
  assert.ok(f.article.children.some(n => n.textContent === f.entries[0].hook));
  assertClosed(f.article);
  assert.equal(f.article.focused, undefined, 'No automatic focus steal on load');
});

test('every tile shows category, number, title, the hook\'s first sentence and a native "Look inside" button', () => {
  const f = fixture();
  const all = categories.flatMap(c => { filterButton(f, c).events.click(); return tiles(f); });
  assert.equal(all.length, f.entries.length, 'one tile per card across the four categories');
  f.entries.forEach((entry, i) => {
    const item = all.find(t => t.children[2].textContent === entry.title);
    assert.equal(item.tag, 'li');
    assert.equal(item.attributes['data-category'], { 'Science & Nature': 'science', 'Engineering & Technology': 'engineering', 'Arts & Culture': 'arts', 'History & Society': 'history' }[entry.category]);
    const [head, meta, name, hook, button] = item.children;
    assert.equal(head.className, 'tile-head');
    assert.equal(head.children[1].textContent, 'No. ' + String(i + 1).padStart(3, '0'));
    assert.equal(meta.textContent, entry.category);
    assert.equal(name.textContent, entry.title);
    assert.ok(entry.hook.startsWith(hook.textContent), entry.id + ' hook prefix');
    assert.match(hook.textContent, /[.!?]["”’)]*$/, entry.id + ' ends a sentence');
    assert.ok(hook.textContent.length < entry.hook.length || !/[.!?]\s/.test(entry.hook), entry.id + ' only the first sentence');
    assert.equal(button.tag, 'button'); assert.equal(button.type, 'button');
    assert.equal(button.children[0].textContent, 'Look inside');
    assert.equal(button.children[1].textContent, ' →');
    assert.equal(button.children[1].attributes['aria-hidden'], 'true');
    assert.equal(button.attributes['aria-labelledby'], button.id + ' ' + name.id, 'accessible name is "Look inside <title>"');
  });
  const ids = all.flatMap(t => find(t, n => n.id).map(n => n.id));
  assert.equal(new Set(ids).size, ids.length, 'tile ids are unique');
  filterButton(f, 'Featured').events.click();
  const featuredDomIds = tiles(f).flatMap(t => find(t, n => n.id).map(n => n.id));
  assert.equal(new Set(featuredDomIds).size, featuredDomIds.length, 'featured tile ids are unique');
  assert.equal(f.context.firstSentence('One. Two.'), 'One.');
  assert.equal(f.context.firstSentence('He said “Go.” Then left.'), 'He said “Go.”');
  assert.equal(f.context.firstSentence('No full stop'), 'No full stop');
});

test('every card is reachable through its category; opening a tile moves focus and starts closed', () => {
  const f = fixture();
  ['Featured', ...categories].forEach(filter => {
    const chip = filterButton(f, filter);
    chip.events.click();
    assert.equal(chip.attributes['aria-pressed'], 'true');
    assert.equal(f.controls.children.filter(n => n.attributes['aria-pressed'] === 'true').length, 1);
    const expected = filter === 'Featured' ? featuredIds(f).map(id => f.entries.find(e => e.id === id)) : f.entries.filter(e => e.category === filter);
    assert.deepEqual(tiles(f).map(t => t.children[2].textContent), Array.from(expected, e => e.title), filter);
    assert.equal(surpriseButton(f).children[1].textContent, 'Take me somewhere unexpected', 'the "?" tile stays in every view');
    assert.equal(f.cabinetCount.textContent, filter === 'Featured' ? `One from each category · ${f.entries.length} curiosities in all` : `${expected.length} of ${f.entries.length} curiosities · ${filter}`);
    expected.forEach(entry => {
      descendants(f.article, 'details').forEach(n => { n.open = true; });
      f.article.focused = undefined;
      tileButton(f, entry.id).events.click();
      assert.equal(title(f), entry.title);
      assertClosed(f.article);
      assert.equal(f.article.focused, true, 'focus moves to the opened card');
      assert.equal(chip.attributes['aria-pressed'], 'true', 'opening a tile keeps the view');
    });
  });
});

test('counts come from the library size and filters split it exactly', () => {
  const f = fixture();
  const sizes = categories.map(c => { filterButton(f, c).events.click(); return tiles(f).length; });
  assert.equal(sizes.reduce((a, b) => a + b, 0), f.entries.length);
  assert.doesNotMatch(read('SRC/app.js'), /\b(five|twenty|Twenty|Five)\b/);
});

// Issue #82: Explore opens on four featured previews, one per category, plus the "?" tile.
test('Explore opens on exactly four featured previews, one per category, each with "Explore <category>"', () => {
  const f = fixture();
  assert.equal(f.cabinet.attributes['data-view'], 'featured');
  assert.equal(tiles(f).length, 4, 'exactly four previews, not the full library');
  assert.ok(tiles(f).length < f.entries.length);
  assert.deepEqual(tiles(f).map(t => t.attributes['data-category']), ['science', 'engineering', 'arts', 'history']);
  assert.deepEqual(tiles(f).map(t => find(t, n => n.className === 'tile-title')[0].id), featuredIds(f).map(id => 'tile-title-' + id));
  tiles(f).forEach((item, i) => {
    assert.equal(item.className, 'tile tile-featured');
    const button = exploreButton(item);
    const short = ['Science', 'Engineering', 'Arts', 'History'][i];
    assert.equal(button.tag, 'button'); assert.equal(button.type, 'button');
    assert.equal(button.children[0].textContent, 'Explore ' + short);
    assert.equal(button.children[1].attributes['aria-hidden'], 'true');
    const size = f.entries.filter(e => e.category === categories[i]).length;
    assert.equal(button.attributes['aria-label'], `Explore ${categories[i]}: all ${size} curiosities`);
    assert.ok(button.attributes['aria-label'].startsWith(button.children[0].textContent), 'visible text starts the accessible name');
  });
  assert.equal(surpriseButton(f).children[1].textContent, 'Take me somewhere unexpected', 'Surprise Me is a separate fifth option');
  // Category views have no "Explore" buttons and plain tiles.
  categories.forEach(c => {
    filterButton(f, c).events.click();
    assert.equal(f.cabinet.attributes['data-view'], 'category');
    assert.ok(tiles(f).every(t => t.className === 'tile' && !exploreButton(t)));
  });
});

test('"Explore <category>" shows that category, moves focus to its chip, and "Featured" returns to the four previews', () => {
  categories.forEach((category, i) => {
    const f = fixture(0.5);
    const open = title(f), today = [...f.today.children], todayTitle = find(f.today, n => n.className === 'card-title')[0].textContent;
    NodeStub.active = null;
    exploreButton(tiles(f)[i]).events.click();
    const chip = filterButton(f, category);
    assert.equal(chip.attributes['aria-pressed'], 'true');
    assert.equal(NodeStub.active, chip, 'keyboard focus moves to the selected chip, not lost with the replaced tile');
    assert.deepEqual(tiles(f).map(t => t.children[2].textContent), Array.from(f.entries.filter(e => e.category === category), e => e.title));
    assert.equal(title(f), open, 'choosing a category does not replace the open card');
    assert.deepEqual(f.today.children, today, 'Today is untouched');
    assert.equal(find(f.today, n => n.className === 'card-title')[0].textContent, todayTitle);
    // Every card in the category opens from here.
    f.entries.filter(e => e.category === category).forEach(e => { tileButton(f, e.id).events.click(); assert.equal(title(f), e.title); });
    // Return to the landing view.
    filterButton(f, 'Featured').events.click();
    assert.equal(filterButton(f, 'Featured').attributes['aria-pressed'], 'true');
    assert.equal(tiles(f).length, 4);
    assert.ok(tiles(f).every(t => exploreButton(t)));
    assert.deepEqual(f.today.children, today, 'Today is untouched after returning');
  });
});

test('initial Surprise Me covers every card bin, including their boundaries', () => {
  const n = fixture().entries.length;
  // i / n can round to just below the bin in floating point (e.g. 15 / 22 * 22 < 15), so step up to the
  // smallest value the app's Math.floor(random * n) places in bin i; that is still the bin's lower boundary.
  const lowest = i => { let r = i / n; while (Math.floor(r * n) < i) r += Number.EPSILON; return r; };
  for (let i = 0; i < n; i++) {
    assert.ok(lowest(i) - i / n <= 4 * Number.EPSILON, 'boundary adjustment stays within rounding error');
    for (const random of [lowest(i), (i + 1) / n - Number.EPSILON]) {
      const f = fixture(random);
      assert.equal(title(f), f.entries[i].title);
      assert.equal(f.controls.children[0].attributes['aria-pressed'], 'true', '"Featured" is selected on load');
    }
  }
});

test('Surprise Me reaches every other card from every current card; no immediate repeats', () => {
  const n = fixture().entries.length;
  // As in the bin test above: slot / (n - 1) can round just below its bin (e.g. 13 / 23 * 23 < 13), so step
  // up to the smallest value Math.floor(random * (n - 1)) places in the slot.
  const lowest = slot => { let r = slot / (n - 1); while (Math.floor(r * (n - 1)) < slot) r += Number.EPSILON; return r; };
  for (let current = 0; current < n; current++) {
    const eligible = Array.from({ length: n }, (_, i) => i).filter(i => i !== current);
    eligible.forEach((expected, slot) => {
      assert.ok(lowest(slot) - slot / (n - 1) <= 4 * Number.EPSILON, 'boundary adjustment stays within rounding error');
      for (const random of [lowest(slot), (slot + 1) / (n - 1) - Number.EPSILON]) {
        const f = fixture((current + 0.5) / n);
        f.setRandom(random);
        f.article.focused = undefined;
        surpriseButton(f).events.click();
        assert.equal(f.article.focused, true);
        assert.equal(title(f), f.entries[expected].title);
        assert.notEqual(title(f), f.entries[current].title);
        assertClosed(f.article);
      }
    });
  }
});

test('filters change only the grid: the open card, Today and the "?" draw ignore them; no saved preference', () => {
  const f = fixture(0.99);
  const open = title(f), today = [...f.today.children];
  categories.forEach(category => {
    filterButton(f, category).events.click();
    assert.equal(title(f), open, 'filtering does not replace the open card');
    assert.deepEqual(f.today.children, today);
  });
  // With a filter on, the "?" still draws from the whole library (excluding only the open card).
  filterButton(f, categories[0]).events.click();
  const other = f.entries.findIndex(e => e.category !== categories[0] && e.title !== open);
  surpriseTo(f, other);
  assert.equal(title(f), f.entries[other].title);
  assert.equal(filterButton(f, categories[0]).attributes['aria-pressed'], 'true');
});

test('every real selection path render complete content/sources and reset disclosures', () => {
  const f = fixture();
  [...f.entries.map((entry, i) => [entry, i, selectEntry]), ...f.entries.map((entry, i) => [entry, i, surpriseTo])].forEach(([entry, i, open]) => {
    descendants(f.article, 'details').forEach(n => { n.open = true; });
    open(f, i);
    assert.equal(title(f), entry.title);
    assertClosed(f.article);
    const paragraphs = descendants(f.article, 'p').map(n => n.textContent);
    for (const text of [entry.hook, ...entry.core, ...entry.deep]) assert.ok(paragraphs.includes(text));
    const links = descendants(f.article, 'a');
    assert.equal(links.length, entry.sources.length);
    links.forEach((link, j) => {
      assert.equal(link.href, entry.sources[j].url);
      assert.equal(link.textContent, entry.sources[j].label);
    });
  });
});

test('the three reading rows open independently; closing Remember this? also closes its response', () => {
  const { article } = fixture();
  const [core, deep, recall, response] = descendants(article, 'details');
  assert.equal(core.events.toggle, undefined, 'The idea has no cascading reset');
  assert.equal(deep.events.toggle, undefined, 'Look closer has no cascading reset');
  deep.open = true; assert.equal(core.open, false, 'Look closer opens without The idea');
  recall.open = true; response.open = true;
  recall.open = false; recall.events.toggle(); assert.equal(response.open, false);
  recall.open = true; recall.events.toggle(); assert.equal(response.open, false, 'reopening does not reveal the response');
  assert.equal(deep.open, true);
});

test('a new page instance forgets the view and starts on "Featured" with a random card', () => {
  const first = fixture();
  first.controls.children[3].events.click();
  assert.equal(first.controls.children[3].attributes['aria-pressed'], 'true');
  const n = first.entries.length;
  const reloaded = fixture((n - 0.5) / n);
  assert.equal(reloaded.controls.children[0].attributes['aria-pressed'], 'true');
  assert.equal(tiles(reloaded).length, categories.length);
  assert.equal(title(reloaded), reloaded.entries[n - 1].title);
  assertClosed(reloaded.article);
});

test('the two original visuals still render; optional absence is safe and text alternatives exist', () => {
  const f = fixture();
  for (const id of ['venus-clocks', 'woodcut-reversal']) assert.ok(f.entries.find(e => e.id === id).visual, id + ' keeps its visual');
  assert.ok(f.entries.every(e => !e.visual || ['bars', 'mirror', 'plate'].includes(e.visual.type)), 'only renderer-supported visual types');
  f.entries.forEach((entry, i) => {
    selectEntry(f, i);
    const figures = descendants(f.article, 'figure');
    assert.equal(figures.length, entry.visual ? 1 : 0);
    if (!entry.visual) return;
    const home = entry.visual.placement === 'idea' ? 0 : 1; // placement "idea" → The idea; default → Look closer
    assert.ok(descendants(descendants(f.article, 'details')[home], 'figure').includes(figures[0]), 'the figure sits where its placement asks');
    if (entry.visual.type === 'plate') return; // plates are covered by the issue #47 tests below
    const [diagram, caption] = figures[0].children;
    assert.equal(diagram.attributes.role, 'img');
    assert.equal(diagram.attributes['aria-label'], entry.visual.alt);
    assert.ok(entry.visual.alt.length > 50);
    assert.equal(caption.textContent, entry.visual.caption);
    assert.ok(diagram.children.every(n => n.attributes['aria-hidden'] === 'true'));
    if (entry.visual.type === 'bars') {
      diagram.children.forEach((row, j) => assert.equal(row.children[2].attributes.style, `width: ${100 * entry.visual.items[j].value / entry.visual.max}%`));
    } else {
      assert.equal(diagram.children[0].children[2].className, 'print-letter reversed');
      assert.equal(diagram.children[1].children[2].className, 'print-letter');
    }
  });
});

test('cabinet subtitle and chip group label; each reading row shows a label and an italic note (Direction F)', () => {
  const html = read('index.html');
  assert.match(html, /<span data-library-count>All<\/span> small mysteries, each with a sourced answer\. Start with one from each category, or choose a category to see them all\./);
  assert.match(html, /id="categories" class="categories" role="group" aria-label="Choose what the cabinet shows"/);
  assert.match(html, /id="cabinet-count" class="cabinet-count" aria-live="polite"/);
  assert.ok(html.indexOf('id="explore-title"') < html.indexOf('id="categories"'));
  assert.doesNotMatch(html, /class="premise"|What are you curious about today\?|01 \/ Hook/);
  const { article } = fixture();
  const rows = descendants(article, 'details').slice(0, 3).map(d => d.children[0]);
  assert.deepEqual(rows.map(s => [s.children[1].textContent, s.children[2].textContent]),
    [['The idea', 'about a minute'], ['Look closer', 'deep dive & sources'], ['Remember this?', 'optional']]);
  for (const summary of rows) {
    assert.deepEqual(summary.children.map(n => n.className), ['beat-rule', 'beat-label', 'beat-note', 'beat-state']);
    assert.equal(summary.children[0].attributes['aria-hidden'], 'true');
    assert.equal(summary.children[3].attributes['aria-hidden'], 'true');
  }
  for (const summary of descendants(article, 'summary')) assert.equal(descendants(summary, 'button').length, 0);
});

test('runtime scope remains static: no external assets, data collection, persistence, or extra flows', () => {
  const html = read('index.html'), app = read('SRC/app.js'), css = read('SRC/styles.css');
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = match[1];
    if (!url.startsWith('#') && !url.startsWith('data:')) assert.ok(read(url).length > 0);
  }
  // The SVG namespace identifier (issue #47) is a name, not a request; it is the only URL-shaped string allowed.
  assert.doesNotMatch(app.replace("const SVG_NS = 'http://www.w3.org/2000/svg';", ''), /\b(fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|sendBeacon|Notification|geolocation|setInterval)\b|document\.cookie|https?:\/\//);
  assert.doesNotMatch(html, /<(form|input|textarea|audio|video|iframe)\b/);
  // Inline data: URIs (the SVG paper grain) contain the SVG namespace string but make no request.
  assert.doesNotMatch(css.replace(/url\("data:[^"]*"\)/g, ''), /@import|https?:/);
  const f = fixture();
  assert.equal(descendants(f.article, 'button').length, 0, 'No extra card actions');
});

// Snapshot folders were retired when the project moved to git (2026-11). Git history now
// preserves every earlier version; the baseline checks below pin what those snapshots protected.

test('fixed daily permutation contains all IDs once, keeps the original order first, mixes categories across wrap, and ignores authoring order', () => {
  const f = fixture();
  const ids = Array.from(vm.runInContext('DAILY_CARD_IDS', f.context));
  const n = f.entries.length;
  assert.equal(ids.length, n);
  assert.equal(new Set(ids).size, n);
  assert.deepEqual([...ids].sort(), Array.from(f.entries, e => e.id).sort());
  assert.deepEqual(ids.slice(0, 20), ORIGINAL_DAILY_IDS, 'new cards are appended after the original 20');
  ids.forEach((id, i) => assert.notEqual(f.entries.find(e => e.id === id).category, f.entries.find(e => e.id === ids[(i + 1) % n]).category));
  vm.runInContext('DAILY_CURIOSITIES.reverse()', f.context);
  for (let i = 0; i < n; i++) {
    const d = new Date(Date.UTC(2026, 9, 22 + i));
    const index = f.context.cardIndexForDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    assert.equal(f.entries[index].id, ids[i]);
  }
});

test('same dates are stable; every rolling window of library length covers all cards including negative offsets', () => {
  const f = fixture(), map = f.context.cardIndexForDate, n = f.entries.length;
  const values = [];
  for (let i = -(2 * n + 5); i <= 2 * n + 5; i++) {
    const d = new Date(Date.UTC(2026, 9, 22 + i));
    const args = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
    values.push(map(...args));
    assert.equal(map(...args), map(...args));
  }
  for (let i = 0; i + n < values.length; i++) {
    assert.equal(new Set(values.slice(i, i + n)).size, n);
    assert.notEqual(values[i], values[i + 1]);
    assert.equal(values[i], values[i + n]);
  }
  assert.equal(title({ article: fixture(0, {year:2026,month:10,day:22}).today }), title({ article: fixture(.99, {year:2026,month:10,day:22}).today }));
});

test('leap days, century rules, year boundaries, and representative DST dates advance one slot', () => {
  const f = fixture(), map = f.context.cardIndexForDate;
  const ids = Array.from(vm.runInContext('DAILY_CARD_IDS', f.context));
  const sequences = [
    [[2024,2,28],[2024,2,29],[2024,3,1]],
    [[2025,2,28],[2025,3,1]], [[2000,2,28],[2000,2,29],[2000,3,1]],
    [[2100,2,28],[2100,3,1]], [[2026,12,31],[2027,1,1]],
    [[2026,3,7],[2026,3,8],[2026,3,9]],
    [[2026,10,31],[2026,11,1],[2026,11,2]],
    [[2026,3,28],[2026,3,29],[2026,3,30]],
    [[2026,10,24],[2026,10,25],[2026,10,26]]
  ];
  for (const seq of sequences) {
    const slots = seq.map(args => ids.indexOf(f.entries[map(...args)].id));
    slots.slice(1).forEach((slot, i) => assert.equal(slot, (slots[i] + 1) % ids.length));
  }
  for (const args of [[2025,2,29],[2100,2,29],[2026,4,31],[2026,0,1],[2026,1,0]]) assert.throws(() => map(...args), /Invalid|Expected/);
  const daily = read('SRC/daily.js');
  assert.doesNotMatch(daily.slice(daily.indexOf('function cardIndexForDate'), daily.indexOf('function readLocalCalendarDate')), /new Date|Math.random|readLocalCalendarDate/);
  assert.match(daily, /getFullYear\(\)/); assert.match(daily, /getMonth\(\)/); assert.match(daily, /getDate\(\)/);
});

test('Today nodes and open disclosures survive every filter, tile and Surprise action', () => {
  const f = fixture();
  const nodes = [...f.today.children];
  const [core, deep, recall] = descendants(f.today, 'details');
  assert.equal(core.open, true, 'Today opens The idea by default');
  deep.open = true; recall.open = true;
  const actions = [...f.controls.children.map(b => () => b.events.click()), () => surpriseButton(f).events.click(),
    ...f.entries.map(e => () => selectEntry(f, f.entries.indexOf(e)))];
  actions.forEach(action => {
    for (let i = 0; i < 3; i++) {
      action();
      assert.deepEqual(f.today.children, nodes);
      assert.equal(core.open, true); assert.equal(deep.open, true); assert.equal(recall.open, true);
    }
  });
  const [, , exploreRecall, exploreResponse] = descendants(f.article, 'details');
  exploreRecall.open = true; exploreResponse.open = true;
  recall.open = false; recall.events.toggle();
  assert.equal(exploreRecall.open, true); assert.equal(exploreResponse.open, true, 'Today resets never reach Explore');
  assert.equal(f.today.focused, undefined);
});

test('both surfaces render all cards with independent titles, sources and diagrams; Explore may match Today', () => {
  const n = fixture().entries.length;
  for (let offset = 0; offset < n; offset++) {
    const date = new Date(Date.UTC(2026, 9, 22 + offset));
    const fields = {year: date.getUTCFullYear(), month: date.getUTCMonth()+1, day: date.getUTCDate()};
    const f = fixture(0, fields);
    const dailyIndex = f.context.cardIndexForDate(fields.year,fields.month,fields.day);
    const matched = fixture((dailyIndex + .5) / n, fields);
    assert.equal(title(matched), title({article:matched.today}));
    assert.equal(matched.article.children[1].id, 'entry-title');
    assert.equal(matched.today.children[1].id, 'today-entry-title');
    for (const article of [matched.today, matched.article]) {
      assertClosed(article, article === matched.today);
      const entry = matched.entries[dailyIndex];
      const paragraphs = descendants(article,'p').map(p=>p.textContent);
      for (const p of [entry.hook,...entry.core,...entry.deep]) assert.ok(paragraphs.includes(p));
      assert.deepEqual(descendants(article,'a').map(a=>a.href),Array.from(entry.sources,s=>s.url));
      assert.equal(descendants(article,'figure').length,entry.visual ? 1 : 0);
    }
  }
});

test('original card fields stay byte-stable against the git-era baseline; no persistence in runtime scripts', () => {
  const baseline = JSON.parse(read('tests/baseline/card-content-sha256.json'));
  assert.equal(Object.keys(baseline).length, 20);
  const entries = fixture().entries;
  for (const [id, sha] of Object.entries(baseline)) {
    const entry = entries.find(e => e.id === id);
    assert.ok(entry, 'baseline card still present: ' + id);
    // `question` and `tease` are optional cover fields added in Design 1.0 step 5 (issue #26); the pinned fields are everything else.
    const { recall, question, tease, ...fields } = entry;
    assert.equal(createHash('sha256').update(JSON.stringify(fields)).digest('hex'), sha, 'original fields changed: ' + id);
  }
  for (const path of ['SRC/app.js','SRC/daily.js','SRC/content.js']) assert.doesNotMatch(read(path), /\b(localStorage|sessionStorage|indexedDB|fetch|XMLHttpRequest|sendBeacon|WebSocket|Notification)\b|document\.cookie/);
  assert.match(read('index.html'), /Today’s Curiosity/); assert.match(read('index.html'), /The cabinet of curiosities/);
});

test('every recall prompt is optional, in its own Remember this? row, and responses begin closed', () => {
  const f=fixture();
  f.entries.forEach((entry,i)=>{
    assert.deepEqual(Object.keys(entry.recall).sort(),['prompt','reveal']);
    assert.ok(entry.recall.prompt.length>20 && entry.recall.reveal.length>20);
    assert.ok(words(entry.recall.reveal)<=45);
    selectEntry(f,i);
    const [,deep,recall,response]=descendants(f.article,'details');
    assert.ok(descendants(recall,'details').includes(response));
    assert.ok(!descendants(deep,'details').includes(response), 'recall is no longer nested in Look closer');
    const sections=descendants(recall,'section').filter(n=>n.className==='beat recall');
    assert.equal(sections.length,1);
    assert.equal(descendants(sections[0],'p')[0].textContent,entry.recall.prompt);
    assert.equal(descendants(response,'p')[0].textContent,entry.recall.reveal);
    assert.equal(descendants(sections[0],'h4')[0].textContent,'Remember this?');
    assert.equal(response.children[0].tag,'summary');
    assert.equal(response.open,false);
    recall.open=true; response.open=true;
    recall.open=false; recall.events.toggle(); assert.equal(response.open,false);
    recall.open=true; assert.equal(response.open,false);
  });
});

test('same-card Today and Explore recall is independent and Explore changes reset only Explore', () => {
  const f=fixture();
  assert.equal(title(f),title({article:f.today}));
  const today=descendants(f.today,'details'), explore=descendants(f.article,'details');
  today.forEach(n=>n.open=true);
  assert.equal(explore[3].open,false);
  explore.forEach(n=>n.open=true);
  today[3].open=false; assert.equal(explore[3].open,true);
  today[3].open=true;
  selectEntry(f, (f.entries.findIndex(e=>e.title===title(f))+1)%f.entries.length);
  assert.equal(descendants(f.article,'details')[3].open,false);
  assert.equal(today[3].open,true);
  assert.equal(f.today.focused,undefined);
});

test('v6 introduces no evaluative controls, persistence, announcements, or timers', () => {
  const f=fixture();
  for(const article of [f.today,f.article]) {
    for(const tag of ['input','textarea','form','button','progress']) assert.equal(descendants(article,tag).length,0);
    const text=JSON.stringify(article);
    assert.doesNotMatch(text,/correct|incorrect|points|score|grade|streak|aria-live|role":"status/i);
  }
  assert.doesNotMatch(read('SRC/app.js'),/setTimeout|setInterval|localStorage|sessionStorage|indexedDB|document\.cookie|aria-live/);
});

// Re-pinned in issue #13 (Phase 2 enabler): a comment documenting the append-only rule was added, and the
// pin now excludes the ID list so content PRs can append IDs without re-pinning. The ID list itself is
// pinned by ORIGINAL_DAILY_IDS (prefix) and the permutation test above. The mapping code is unchanged from v5.
test('daily mapping code is unchanged: SRC/daily.js outside the ID list matches its pinned hash', () => {
  const daily = read('SRC/daily.js');
  const start = daily.indexOf('Object.freeze([') + 'Object.freeze(['.length, end = daily.indexOf('\n]);');
  assert.ok(start > 'Object.freeze(['.length && end > start);
  const code = daily.slice(0, start) + daily.slice(end);
  assert.equal(createHash('sha256').update(code).digest('hex'), '4dc01593dfa24f5a235b1d7d671bc9ada2526b8d5a96e4883f9d70664280b209');
});

test('heading outline nests each card below its surface heading on Today and Explore', () => {
  const html = read('index.html');
  // Design 1.0 step 2: the cover question is the page's only h1; Today's card title stays h2 below it.
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<h1 id="today-question"[^>]*>Today’s Curiosity<\/h1>/);
  assert.match(html, /<h2 id="explore-title"[^>]*>The cabinet of curiosities<\/h2>/);
  assert.doesNotMatch(html, /<h[3-6]/);
  // Sibling rows (issue #45): each row heading is one level below the title; Sources nests in Look closer.
  const outline = base => [[base, null], [base + 1, 'The idea'], [base + 1, 'Look closer'], [base + 2, 'Sources'], [base + 1, 'Remember this?']];
  const f = fixture();
  f.entries.forEach((entry, i) => {
    selectEntry(f, i);
    const expected = outline(3).map(([level, text]) => [level, text ?? entry.title]);
    assert.deepEqual(headingLevels(f.article), expected, entry.id + ' explore');
    assert.equal(find(f.article, n => n.className === 'card-title')[0].id, 'entry-title');
  });
  const seen = new Set();
  for (let i = 0; i < f.entries.length; i++) { // library-length consecutive days cover every card.
    const d = new Date(Date.UTC(2026, 10, 1 + i)); // UTC calendar arithmetic, so N >= 31 rolls into December.
    const today = fixture(0, { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }).today;
    const entryTitle = find(today, n => n.className === 'card-title')[0];
    assert.equal(entryTitle.id, 'today-entry-title');
    assert.deepEqual(headingLevels(today), outline(2).map(([level, text]) => [level, text ?? entryTitle.textContent]));
    seen.add(entryTitle.textContent);
  }
  assert.equal(seen.size, f.entries.length);
});

test('docs/RECALL.md register matches every recall prompt and response in SRC/content.js exactly', () => {
  const f = fixture();
  const register = new Map();
  for (const block of read('docs/RECALL.md').split(/\n(?=- ID: )/).slice(1)) {
    const id = block.match(/^- ID: `([^`]+)`/)[1];
    const prompt = block.match(/^- Prompt: (.+)$/m)[1];
    const reveal = block.match(/^- Response: (.+)$/m)[1];
    assert.ok(!register.has(id), 'duplicate RECALL.md entry: ' + id);
    register.set(id, { prompt, reveal });
  }
  assert.equal(register.size, f.entries.length);
  for (const entry of f.entries) {
    assert.deepEqual(register.get(entry.id), { prompt: entry.recall.prompt, reveal: entry.recall.reveal }, 'RECALL.md out of sync: ' + entry.id);
  }
});

test('approved v7 recall wording fix: autumn-pigments prompt names every color its response covers', () => {
  const entry = fixture().entries.find(e => e.id === 'autumn-pigments');
  assert.equal(entry.recall.prompt, 'How do autumn yellows, oranges, reds, and purples differ in the way they appear?');
  assert.equal(entry.recall.reveal, 'Fading chlorophyll reveals yellow and orange pigments already present. Many leaves also make new red or purple pigments during autumn.');
});

test('GitHub Pages hosting: .nojekyll present and index.html loads every local asset by a relative path (site is served from /Daily-Curiosity/)', () => {
  assert.ok(existsSync(join(__dirname, '..', '.nojekyll')), '.nojekyll missing');
  const html = read('index.html');
  const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  for (const ref of refs) assert.ok(!ref.startsWith('/'), 'root-absolute path breaks under the Pages subpath: ' + ref);
  assert.doesNotMatch(read('SRC/styles.css'), /url\(["']?\//, 'root-absolute url() in styles.css');
});

test('page metadata: one meta description, from the core promise, under 160 characters (issue #54)', () => {
  const html = read('index.html');
  const head = html.slice(0, html.indexOf('</head>'));
  const found = [...html.matchAll(/<meta name="description" content="([^"]*)">/g)];
  assert.equal(found.length, 1, 'exactly one meta description');
  assert.ok(head.includes(found[0][0]), 'the description is in the head');
  assert.equal(found[0][1], 'One curious idea a day from science, engineering, the arts and history. Read the short answer, or explore as deeply as you want.');
  assert.ok(found[0][1].length <= 160, 'fits a search snippet');
});

test('site icon and theme colour: the ✳ mark as an inline SVG on night, no external asset (issue #64)', () => {
  const html = read('index.html');
  const head = html.slice(0, html.indexOf('</head>'));
  const icons = [...html.matchAll(/<link rel="icon"[^>]*>/g)];
  assert.equal(icons.length, 1, 'exactly one icon link');
  assert.ok(head.includes(icons[0][0]), 'the icon is in the head');
  const href = icons[0][0].match(/href="([^"]+)"/)[1];
  assert.ok(href.startsWith('data:image/svg+xml,'), 'inline SVG data URI, not an image file');
  assert.match(icons[0][0], /type="image\/svg\+xml"/);
  const svg = decodeURIComponent(href.slice('data:image/svg+xml,'.length));
  assert.doesNotMatch(svg.replace("xmlns='http://www.w3.org/2000/svg'", ''), /https?:|url\(|<image|href=/, 'no external reference in the icon');
  const colours = [...svg.matchAll(/#[0-9A-Fa-f]{6}/g)].map(m => m[0].toUpperCase()).sort();
  assert.deepEqual(colours, ['#16202E', '#E2B867'], 'only the night and cover-gold tokens');
  const css = read('SRC/styles.css');
  assert.match(css, /--night: #16202E/); assert.match(css, /--cover-gold: #E2B867/);
  const themes = [...html.matchAll(/<meta name="theme-color" content="([^"]*)">/g)];
  assert.equal(themes.length, 1, 'exactly one theme-color');
  assert.ok(head.includes(themes[0][0]));
  assert.equal(themes[0][1], '#16202E', 'matches the night masthead and cover');
});

test('docs/ROLLBACK.md documents restore, revert-by-PR, incident notes and a corrective task, and is linked from README', () => {
  const doc = read('docs/ROLLBACK.md');
  assert.match(read('README.md'), /\]\(docs\/ROLLBACK\.md\)/);
  assert.match(doc, /GitHub Pages/);
  assert.match(doc, /Unpublish site/);
  assert.match(doc, /git revert/);
  assert.match(doc, /revert pull request/i);
  assert.match(doc, /## 3\. Document the failure/);
  assert.match(doc, /corrective task/i);
  assert.match(doc, /labeled `auto`/);
  assert.match(doc, /Don't force-push/);
  assert.doesNotMatch(doc, /git push[^\n]*(--force|\s-f\b)/);
  assert.doesNotMatch(doc, /git push[^\n]*\bmain\b/);
  assert.doesNotMatch(doc, /git reset --hard/);
});

test('forced-colors mode keeps the bar chart and the selected category visible with system colors', () => {
  const css = read('SRC/styles.css');
  const block = css.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n\}/);
  assert.ok(block, 'forced-colors media block exists');
  assert.match(block[1], /\.bar-fill \{[^}]*background: CanvasText;[^}]*forced-color-adjust: none;/);
  assert.match(block[1], /button\[aria-pressed="true"\] \{[^}]*background: Highlight;[^}]*color: HighlightText;/);
  assert.match(read('docs/QA.md'), /issue #9/);
});

test('docs/RELEASE_NOTES.md records the Phase 1 baseline, git-era changes, limitations, pending QA and rollback', () => {
  const doc = read('docs/RELEASE_NOTES.md');
  assert.match(read('README.md'), /\]\(docs\/RELEASE_NOTES\.md\)/);
  for (const heading of ['## Baseline contents', '## Changes since the git import', '## Known limitations', '## Pending QA', '## Rollback'])
    assert.ok(doc.includes('\n' + heading + '\n'), heading);
  for (const issue of ['#3', '#5', '#7', '#9']) assert.match(doc, new RegExp('\\| ' + issue + ' \\|'));
  assert.match(doc, /\]\(ROLLBACK\.md\)/);
  const f = fixture();
  assert.match(doc, new RegExp('\\*\\*Library:\\*\\* ' + f.entries.length + ' cards'));
  const sourceCount = Array.from(f.entries).reduce((n, e) => n + e.sources.length, 0);
  assert.match(doc, new RegExp(sourceCount + ' source links'));
});

test('README describes the current product: links every governing doc, lists the three checks, and hard-codes no counts that go stale (issue #68)', () => {
  const readme = read('README.md');
  for (const doc of ['REVIEW_PROTOCOL', 'STANDING_DIRECTION', 'DESIGN_SYSTEM', 'CONTENT', 'RECALL', 'QA', 'ROLLBACK', 'RELEASE_NOTES'])
    assert.match(readme, new RegExp('\\]\\(docs\\/' + doc + '\\.md\\)'), doc);
  for (const command of ['node tests/prototype.test.cjs', 'node --check', 'node tests/render-check.cjs']) assert.ok(readme.includes(command), command);
  assert.match(readme, /https:\/\/atercer4\.github\.io\/Daily-Curiosity\//);
  for (const label of ['The idea', 'Look closer', 'Remember this?', 'The cabinet of curiosities', 'Take me somewhere unexpected']) assert.ok(readme.includes(label), label);
  // Library, source and test counts live in RELEASE_NOTES and CONTENT.md (kept in sync by tests), not here.
  assert.doesNotMatch(readme, /\b\d+\/\d+ passed\b/, 'no hard-coded test tallies');
  // "the original 20" is fixed history and allowed; any other count of cards, sources or visuals is not.
  assert.doesNotMatch(readme, /(?<!original )\b\d+ (source links|sources|cards?|visuals|explanatory visuals)\b/, 'no hard-coded library counts');
  assert.doesNotMatch(readme, /Concept A v6|Pause and recall|snapshots?\//, 'no stale v6 description');
});

test('the app and daily rotation generalize to N cards: two synthetic cards appended (test-only) are fully reachable', () => {
  const baseFixture = fixture(), base = Array.from(baseFixture.entries);
  const baseIds = Array.from(vm.runInContext('DAILY_CARD_IDS', baseFixture.context));
  const categoryOf = id => base.find(e => e.id === id).category;
  const baseCount = category => base.filter(e => e.category === category).length;
  // Derive the synthetic categories from the current library: the first differs from the last real card, the second
  // differs from the first and from the card the rotation wraps to; prefer the smallest categories to keep balance.
  const bySize = categories.slice().sort((a, b) => baseCount(a) - baseCount(b));
  const first = bySize.find(c => c !== categoryOf(baseIds[baseIds.length - 1]));
  const second = bySize.find(c => c !== first && c !== categoryOf(baseIds[0]));
  const clone = (id, category) => ({ ...JSON.parse(JSON.stringify(base.find(e => e.category === category))), id, title: 'Synthetic ' + id, category });
  const extra = [clone('synthetic-a', first), clone('synthetic-b', second)];
  const f = fixture(0, undefined, extra), n = f.entries.length, map = f.context.cardIndexForDate;
  assert.equal(n, base.length + 2);
  const ids = Array.from(vm.runInContext('DAILY_CARD_IDS', f.context));
  assert.deepEqual(ids, [...baseIds, 'synthetic-a', 'synthetic-b']);
  const counts = categories.map(c => f.entries.filter(e => e.category === c).length);
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 2, 'synthetic cards keep categories balanced: ' + counts);
  ids.forEach((id, i) => assert.notEqual(f.entries.find(e => e.id === id).category, f.entries.find(e => e.id === ids[(i + 1) % n]).category));
  // Today: n consecutive days show every card once, then repeat; the original cards keep their relative order.
  const days = Array.from({ length: 2 * n }, (_, i) => { const d = new Date(Date.UTC(2026, 9, 22 + i)); return f.entries[map(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())].id; });
  assert.deepEqual(days.slice(0, n), ids);
  assert.deepEqual(days.slice(n), ids);
  const last = new Date(Date.UTC(2026, 9, 22 + n - 1)); // epoch + (n - 1) days -> the last slot
  const todayTitle = fixture(0, { year: last.getUTCFullYear(), month: last.getUTCMonth() + 1, day: last.getUTCDate() }, extra).today;
  assert.equal(find(todayTitle, x => x.className === 'card-title')[0].textContent, 'Synthetic synthetic-b');
  // Surprise Me: every bin reaches its card, and from the last card every other card is reachable.
  for (let i = 0; i < n; i++) assert.equal(title(fixture((i + 0.5) / n, undefined, extra)), f.entries[i].title);
  const reached = new Set();
  for (let slot = 0; slot < n - 1; slot++) {
    const g = fixture((n - 0.5) / n, undefined, extra);
    g.setRandom((slot + 0.5) / (n - 1));
    surpriseButton(g).events.click();
    reached.add(title(g));
  }
  assert.equal(reached.size, n - 1);
  assert.ok(!reached.has(f.entries[n - 1].title));
  // Filters: each category's tiles include the appended cards, and every tile opens its card.
  categories.forEach(category => {
    const g = fixture(0, undefined, extra), expected = f.entries.filter(e => e.category === category).map(e => e.title);
    filterButton(g, category).events.click();
    const seen = tiles(g).map(t => { find(t, n => n.tag === 'button')[0].events.click(); return title(g); });
    assert.deepEqual(seen, Array.from(expected), category);
  });
  assert.equal(fixture(0, undefined, extra).cabinetCount.textContent, `One from each category · ${n} curiosities in all`);
  categories.forEach(c => assert.equal(f.entries.filter(e => e.category === c).length, baseCount(c) + extra.filter(e => e.category === c).length, c));
  // Appended cards render the same outline as the originals.
  selectEntry(f, n - 1);
  assert.deepEqual(headingLevels(f.article).map(([level]) => level), [3, 4, 4, 5, 4]);
  assertClosed(f.article);
});

// Design System 1.0 step 1 (issue #22): self-hosted fonts, tokens, texture and copy.
test('Design 1.0 fonts are self-hosted woff2 files with their OFL licences, loaded from local paths', () => {
  const css = read('SRC/styles.css');
  const faces = [...css.matchAll(/@font-face \{([^}]*)\}/g)].map(m => m[1]);
  assert.ok(faces.length >= 4);
  const families = new Set(faces.map(face => face.match(/font-family: '([^']+)'/)[1]));
  assert.deepEqual([...families].sort(), ['Playfair Display', 'Source Sans 3']);
  for (const face of faces) {
    const urls = [...face.matchAll(/url\("([^"]+)"\)/g)].map(m => m[1]);
    assert.equal(urls.length, 1);
    assert.match(urls[0], /^fonts\/[a-z0-9-]+\.woff2$/, 'local woff2 path: ' + urls[0]);
    const bytes = readFileSync(join(__dirname, '..', 'SRC', urls[0]));
    assert.equal(bytes.subarray(0, 4).toString('latin1'), 'wOF2', 'real woff2 file: ' + urls[0]);
  }
  for (const licence of ['SRC/fonts/OFL-PlayfairDisplay.txt', 'SRC/fonts/OFL-SourceSans3.txt']) {
    const text = read(licence);
    assert.match(text, /SIL OPEN FONT LICENSE Version 1\.1/);
    assert.match(text.split('\n')[0], /^Copyright /);
  }
});

test('Design 1.0 makes no http(s) requests from CSS or HTML: only card source links are absolute URLs', () => {
  const css = read('SRC/styles.css'), html = read('index.html');
  // Inline data: URIs (the SVG grain) carry the SVG namespace string but make no request.
  const cssWithoutData = css.replace(/url\("data:[^"]*"\)/g, '');
  assert.doesNotMatch(cssWithoutData, /https?:|@import|\/\//);
  for (const match of css.matchAll(/url\("([^"]+)"\)/g)) assert.match(match[1], /^(data:|fonts\/)/);
  // The inline SVG site icon (issue #64) is a data: URI too; only its namespace string is exempt.
  const htmlWithoutData = html.replace(/href="data:image\/svg\+xml,[^"]*"/g, m => m.replace("xmlns='http://www.w3.org/2000/svg'", ''));
  // The link-preview address (og:url) is metadata that names the site; the browser never requests it.
  const htmlWithoutPreviewUrl = htmlWithoutData.replace('<meta property="og:url" content="https://atercer4.github.io/Daily-Curiosity/">', '');
  assert.doesNotMatch(htmlWithoutPreviewUrl, /https?:|\/\//);
  assert.doesNotMatch(read('SRC/app.js').replace("const SVG_NS = 'http://www.w3.org/2000/svg';", ''), /https?:\/\//);
  // Card sources are the only absolute URLs, and they are rendered as plain links.
  for (const entry of fixture().entries) for (const source of entry.sources) assert.equal(new URL(source.url).protocol, 'https:');
});

test('Design 1.0 tokens: section 3 colours are defined, gold is decoration only, and text colours pass AA on ivory', () => {
  const css = read('SRC/styles.css');
  const tokens = { ivory: '#F9F5E8', parchment: '#EDE2C8', ink: '#1F1E1A', night: '#16202E', navy: '#3E5F8A', green: '#4C6B50',
    'red-brown': '#9A3E24', plum: '#64466A', muted: '#6B6455', gold: '#B8893D', 'cover-gold': '#E2B867', rule: '#D9CBA8' };
  for (const [name, value] of Object.entries(tokens)) assert.match(css, new RegExp(`--${name}: ${value};`), name);
  // Gold may only colour the ✳ mark and list markers on light surfaces, never text.
  for (const rule of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    if (/(^|[^-])color: var\(--gold\)/.test(rule[2])) assert.match(rule[1].trim(), /^(\.brand span|\.footer-mark|\.sources li::marker)$/, rule[1]);
  }
  const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const text of ['ink', 'navy', 'green', 'red-brown', 'plum', 'muted'])
    for (const surface of ['ivory', 'parchment']) assert.ok(ratio(tokens[text], tokens[surface]) >= 4.5, `${text} on ${surface}`);
  assert.ok(ratio(tokens.ivory, tokens.ink) >= 4.5, 'selected chip');
  assert.ok(ratio(tokens.gold, tokens.ivory) < 4.5, 'gold really is decoration-only');
  for (const [category, key] of [['science', 'green'], ['engineering', 'navy'], ['arts', 'red-brown'], ['history', 'plum']])
    assert.match(css, new RegExp(`\\[data-category="${category}"\\] \\{ --accent: var\\(--${key}\\); \\}`));
  const f = fixture();
  for (const article of [f.today, f.article]) {
    const entry = f.entries.find(e => e.title === find(article, n => n.className === 'card-title')[0].textContent);
    assert.equal(article.attributes['data-category'], { 'Science & Nature': 'science', 'Engineering & Technology': 'engineering', 'Arts & Culture': 'arts', 'History & Society': 'history' }[entry.category]);
  }
});

test('Design 1.0 copy: section labels, invitation wording, and no hard-coded card counts or version badges', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /\b(five|twenty|Twenty|Five|v6|Concept A)\b|\b\d+ (ideas|cards)\b/);
  assert.match(html, /a modern field journal for how the world works/);
  const f = fixture();
  assert.equal(f.count.textContent, String(f.entries.length), 'footer count comes from the library size');
  const labels = descendants(f.article, 'summary').map(s => (s.children.find(n => n.className === 'beat-label') || s.children[0]).textContent);
  assert.deepEqual(labels, ['The idea', 'Look closer', 'Remember this?', 'Reveal response']);
  assert.match(read('index.html'), /<span data-library-count>All<\/span> ideas, every one sourced\./);
  assert.equal(surpriseButton(f).children[1].textContent, 'Take me somewhere unexpected');
  assert.doesNotMatch(read('SRC/app.js'), /Core Insight|Deep Dive &|Pause and recall/);
});

// Design System 1.0 step 2 (issue #23): the Today cover.
const keyPhrases = f => f.cover['#today-question'].children.filter(n => typeof n !== 'string' && n.className === 'key-phrase');
const coverQuestion = f => f.cover['#today-question'].children.map(n => typeof n === 'string' ? n : n.textContent).join('');
test('Today cover falls back to title and hook, and uses optional question (with a {key phrase}) and tease', () => {
  const f = fixture();
  const todayEntry = f.entries.find(e => e.title === find(f.today, n => n.className === 'card-title')[0].textContent);
  const index = f.entries.indexOf(todayEntry);
  const { question: _q, tease: _t, ...bare } = todayEntry;
  f.entries[index] = bare;
  f.context.renderCover(index, { year: 2026, month: 11, day: 11 });
  assert.equal(coverQuestion(f), todayEntry.title);
  assert.equal(keyPhrases(f).length, 0);
  assert.equal(f.cover['#today-tease'].textContent, todayEntry.hook);
  assert.equal(f.cover['#cover-category'].textContent, todayEntry.category);
  assert.equal(f.cover['#cover-number'].textContent, 'No. ' + String(index + 1).padStart(3, '0'));
  const date = { year: 2026, month: 11, day: 11 };
  const withFields = { ...todayEntry, question: 'Why would anyone launch a clock that’s {wrong on purpose?}', tease: 'A short, mysterious tease.' };
  f.entries[index] = withFields;
  f.context.renderCover(index, date);
  assert.equal(coverQuestion(f), 'Why would anyone launch a clock that’s wrong on purpose?');
  const key = keyPhrases(f);
  assert.equal(key.length, 1);
  assert.equal(key[0].tag, 'span');
  assert.equal(key[0].textContent, 'wrong on purpose?');
  assert.equal(f.cover['#today-tease'].textContent, 'A short, mysterious tease.');
  f.entries[index] = { ...bare, question: 'A question with no key phrase?' };
  f.context.renderCover(index, date);
  assert.equal(coverQuestion(f), 'A question with no key phrase?');
  assert.equal(f.cover['#today-tease'].textContent, todayEntry.hook, 'tease falls back on its own');
  f.entries[index] = { ...bare, tease: 'Only a tease.' };
  f.context.renderCover(index, date);
  assert.equal(coverQuestion(f), todayEntry.title, 'question falls back on its own');
  assert.equal(f.cover['#today-date'].textContent, 'Wednesday, 11 November');
  assert.equal(f.cover['#today-date'].attributes.datetime, '2026-11-11');
});

test('Today cover shows the same card as the unchanged daily mapping on every day of the rotation', () => {
  const n = fixture().entries.length;
  for (let i = 0; i < n; i++) {
    const d = new Date(Date.UTC(2026, 9, 22 + i));
    const fields = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
    const f = fixture(0, fields);
    const expected = f.entries[f.context.cardIndexForDate(fields.year, fields.month, fields.day)];
    assert.equal(expected.id, ORIGINAL_DAILY_IDS[i] ?? vm.runInContext('DAILY_CARD_IDS', f.context)[i], 'Today mapping unchanged');
    assert.equal(find(f.today, n => n.className === 'card-title')[0].textContent, expected.title);
    assert.equal(coverQuestion(f), (expected.question || expected.title).replace(/[{}]/g, ''));
    assert.equal(f.cover['#cover-category'].textContent, expected.category);
  }
  const weekdays = [[2026, 11, 12, 'Thursday, 12 November', '2026-11-12'], [2024, 2, 29, 'Thursday, 29 February', '2024-02-29'], [2027, 1, 3, 'Sunday, 3 January', '2027-01-03']];
  for (const [year, month, day, text, iso] of weekdays) {
    const f = fixture(0, { year, month, day });
    assert.equal(f.cover['#today-date'].textContent, text);
    assert.equal(f.cover['#today-date'].attributes.datetime, iso);
  }
});

test('Today cover markup: metadata, question, tease and a "Find out why" link whose target exists in the reading area', () => {
  const html = read('index.html');
  const cover = html.slice(html.indexOf('<section class="cover"'), html.indexOf('</section>', html.indexOf('<section class="cover"')));
  const order = ['class="cover-meta"', 'Today’s curiosity', 'id="cover-category"', 'id="cover-number"', 'id="today-question"', 'id="today-tease"', 'class="cover-cta"'];
  order.forEach((needle, i) => { assert.ok(cover.includes(needle), needle); if (i) assert.ok(cover.indexOf(needle) > cover.indexOf(order[i - 1]), needle); });
  const cta = cover.match(/<a class="cover-cta" href="#([^"]+)">Find out why <span aria-hidden="true">↓<\/span><\/a>/);
  assert.ok(cta, 'native link with the approved copy');
  assert.equal((html.match(new RegExp(`id="${cta[1]}"`, 'g')) || []).length, 1, 'CTA target exists once');
  assert.ok(html.indexOf(`id="${cta[1]}"`) > html.indexOf('</section>', html.indexOf('<section class="cover"')), 'target is below the cover');
  assert.match(html, /<time id="today-date"/);
  assert.ok(html.indexOf('<header class="masthead">') < html.indexOf('<section class="cover"'));
  // Nothing else sits on the cover: drawings and the numbers strip come in later steps.
  assert.doesNotMatch(cover, /<(img|svg|figure|button)\b/);
});

test('Today cover styling: night base before a card is chosen, AA text on night, phone first screen, motion only when allowed', () => {
  const css = read('SRC/styles.css');
  assert.match(css, /--cover-base: var\(--night\);/, 'default cover base is night');
  assert.match(css, /\.cover \{ background-color: var\(--cover-base\);/);
  const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const muted = css.match(/--cover-muted: (#[0-9A-F]{6});/)[1];
  for (const text of ['#F9F5E8', '#E2B867', muted]) assert.ok(ratio(text, '#16202E') >= 4.5, text + ' on night');
  assert.ok(ratio('#1F1E1A', '#E2B867') >= 4.5, 'ink on the gold button');
  assert.match(css, /\.cover-cta \{[^}]*min-height: 48px/);
  const phone = css.slice(css.indexOf('@media (max-width: 480px)'));
  assert.match(phone, /\.cover \{[^}]*min-height: calc\(100svh - var\(--masthead-phone\)\)/);
  // Animation and smooth scrolling appear only inside the no-preference block.
  const motionStart = css.indexOf('@media (prefers-reduced-motion: no-preference) {');
  assert.ok(motionStart > 0);
  const motionEnd = css.indexOf('\n}\n', motionStart);
  // The one exemption is the first-paint fail-open (issue #70, Codex review on PR #71): a zero-length visibility change
  // after 3 s, not motion, which must apply for every reader. Exactly that declaration and keyframe are exempt.
  const failOpen = ['animation: first-paint-fail-open 0s 3s forwards;', '@keyframes first-paint-fail-open { to { visibility: visible; } }'];
  const outside = failOpen.reduce((text, exempt) => text.replace(exempt, ''), css.slice(0, motionStart) + css.slice(motionEnd));
  assert.doesNotMatch(outside, /animation|@keyframes|transition|scroll-behavior/);
  assert.match(css.slice(motionStart, motionEnd), /scroll-behavior: smooth/);
  assert.match(css, /@media \(forced-colors: active\)[\s\S]*\.cover-cta/);
});

// Design System 1.0 step 4 (issue #25): four category cover themes and tile icons.
const themeKeys = { 'Science & Nature': 'science', 'Engineering & Technology': 'engineering', 'Arts & Culture': 'arts', 'History & Society': 'history' };
const cssRule = (css, selector) => { const i = css.indexOf(selector + ' {'); return i < 0 ? null : css.slice(i, css.indexOf('}', i)); };
test('each category maps to one cover theme: Today sets the cover and masthead theme from its card on every day', () => {
  const css = read('SRC/styles.css');
  for (const key of Object.values(themeKeys)) {
    const vars = cssRule(css, `.cover[data-category="${key}"], .masthead[data-category="${key}"]`);
    assert.ok(vars, key + ' base and muted text');
    assert.match(vars, /--cover-base: #[0-9A-F]{6};/);
    assert.match(vars, /--cover-muted: #[0-9A-F]{6};/);
    const drawing = cssRule(css, `.cover[data-category="${key}"]`);
    assert.ok(drawing, key + ' drawing');
    assert.match(drawing, /--cover-drawing: url\("data:image\/svg\+xml,/);
  }
  const drawings = Object.values(themeKeys).map(key => cssRule(css, `.cover[data-category="${key}"]`));
  assert.equal(new Set(drawings).size, 4, 'four distinct drawing languages');
  // One component: the structure rule is shared, and only custom properties change per theme.
  assert.equal((css.match(/^\.cover \{/gm) || []).length, 1);
  for (const rule of css.matchAll(/\.(?:cover|masthead)\[data-category="[a-z]+"\][^{]*\{([^}]*)\}/g))
    for (const decl of rule[1].split(';').map(d => d.trim()).filter(Boolean)) assert.match(decl, /^--[a-z-]+:/, 'theme rules only set custom properties: ' + decl.slice(0, 40));
  const n = fixture().entries.length;
  for (let i = 0; i < n; i++) {
    const d = new Date(Date.UTC(2026, 9, 22 + i));
    const f = fixture(0, { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
    const entry = f.entries.find(e => e.title === find(f.today, x => x.className === 'card-title')[0].textContent);
    assert.equal(f.cover['#today-cover'].attributes['data-category'], themeKeys[entry.category], entry.id);
    assert.equal(f.cover['.masthead'].attributes['data-category'], themeKeys[entry.category], entry.id);
  }
});

test('cover themes: ivory, cover gold and muted text pass AA on every base, even where drawing lines cross', () => {
  const css = read('SRC/styles.css');
  const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  // Drawings are ivory lines at stroke-opacity .05 at most; the grid and ledger lines are #ffffff08 (about .03 each).
  const drawings = [...css.matchAll(/--cover-drawing: url\("data:image\/svg\+xml,([^"]+)"\)/g)].map(m => decodeURIComponent(m[1]));
  assert.equal(drawings.length, 4);
  for (const svg of drawings) {
    assert.match(svg, /^<svg[^>]*><g fill='none' stroke='#F9F5E8' stroke-opacity='([\d.]+)'[^>]*>/, 'one faint ivory stroke style');
    assert.ok(Number(svg.match(/stroke-opacity='([\d.]+)'/)[1]) <= 0.05, 'faint drawing lines');
    assert.equal((svg.match(/opacity|fill=|stroke=/g) || []).length, 3, 'no other fills, colours or opacities');
  }
  for (const m of css.matchAll(/--cover-lines-[ab]: (linear-gradient\([^;]*\));/g)) assert.match(m[1], /#ffffff08/);
  // Worst case: two drawing lines crossing over both grid lines.
  const worst = 2 * 0.05 + 2 * 8 / 255;
  for (const key of Object.values(themeKeys)) {
    const vars = cssRule(css, `.cover[data-category="${key}"], .masthead[data-category="${key}"]`);
    const base = vars.match(/--cover-base: (#[0-9A-F]{6})/)[1], muted = vars.match(/--cover-muted: (#[0-9A-F]{6})/)[1];
    for (const surface of [base, mix(base, '#F9F5E8', worst)])
      for (const text of ['#F9F5E8', '#E2B867', muted]) assert.ok(ratio(text, surface) >= 4.5, `${text} on ${key} ${surface}: ${ratio(text, surface).toFixed(2)}`);
    assert.ok(lum(base) < lum('#3E5F8A'), key + ' cover stays dark');
  }
});

test('tile icons: one original inline-SVG line icon per category, decorative (aria-hidden), no external assets', () => {
  const css = read('SRC/styles.css');
  const icons = Object.values(themeKeys).map(key => {
    const rule = cssRule(css, `.tile[data-category="${key}"]`);
    assert.ok(rule, key + ' icon');
    const url = rule.match(/--tile-icon: url\("(data:image\/svg\+xml,[^"]+)"\)/);
    assert.ok(url, key + ' inline SVG data URI');
    return url[1];
  });
  assert.equal(new Set(icons).size, 4, 'four distinct icons');
  assert.match(cssRule(css, '.tile-icon'), /mask: var\(--tile-icon\)[^;]*;[^}]*$/);
  assert.match(cssRule(css, '.tile-icon'), /background-color: var\(--accent\)/);
  // All inline SVG (cover drawings and icons) is self-contained: no links, images, scripts or fonts.
  const svgs = [...css.matchAll(/url\("data:image\/svg\+xml,([^"]+)"\)/g)].map(m => decodeURIComponent(m[1]));
  assert.ok(svgs.length >= 9, 'grain, four drawings and four icons');
  for (const svg of svgs) {
    assert.doesNotMatch(svg, /href|<image|<script|<foreignObject|<text|@import|url\((?!#)/i, 'only internal url(#id) references');
    assert.equal((svg.match(/https?:\/\//g) || []).join(), 'http://', 'only the SVG namespace');
    assert.match(svg, /xmlns='http:\/\/www\.w3\.org\/2000\/svg'/);
  }
  const f = fixture();
  const all = categories.flatMap(c => { filterButton(f, c).events.click(); return tiles(f); });
  all.forEach(item => {
    const i = f.entries.findIndex(e => 'tile-title-' + e.id === item.children[2].id);
    const icon = item.children[0].children[0];
    assert.equal(icon.tag, 'span');
    assert.equal(icon.className, 'tile-icon');
    assert.equal(icon.attributes['aria-hidden'], 'true');
    assert.equal(icon.textContent, undefined, 'no text inside the icon');
    assert.equal(item.attributes['data-category'], themeKeys[f.entries[i].category]);
  });
  assert.equal(all.length, f.entries.length);
  assert.equal(find(surpriseButton(f), n => n.className === 'tile-icon').length, 0, 'the "?" tile keeps its own mark');
});

test('forced colors: cover drawings give way to system colours, tile icons stay visible, earlier support is kept', () => {
  const css = read('SRC/styles.css');
  const block = css.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n\}/)[1];
  assert.match(block, /\.cover \{ background-image: none; \}/);
  assert.match(block, /\.tile-icon \{ forced-color-adjust: none; background-color: CanvasText; \}/);
  assert.match(block, /\.bar-fill \{[^}]*background: CanvasText;/);
  assert.match(block, /button\[aria-pressed="true"\] \{[^}]*Highlight/);
  assert.match(block, /\.cover-cta \{ border: 2px solid ButtonText; \}/);
});

// Design System 1.0 step 5 (issue #26): every card has a cover question and tease.
test('every card has a cover question (≤ 14 words, one {key phrase}) and a tease (≤ 30 words, one or two sentences)', () => {
  const f = fixture();
  const plain = text => text.replace(/[{}]/g, '');
  for (const entry of f.entries) {
    assert.equal(typeof entry.question, 'string', 'question missing: ' + entry.id);
    assert.equal(typeof entry.tease, 'string', 'tease missing: ' + entry.id);
    assert.match(entry.question, /^[^{}]*\{[^{}]+\}[^{}]*$/, 'exactly one braced key phrase: ' + entry.id);
    assert.match(plain(entry.question), /\?$/, 'question ends with a question mark: ' + entry.id);
    assert.ok(words(plain(entry.question)) <= 14, 'question too long: ' + entry.id);
    assert.ok(words(entry.tease) <= 30, 'tease too long: ' + entry.id);
    assert.doesNotMatch(entry.tease, /[{}]/, 'no braces in tease: ' + entry.id);
    assert.notEqual(entry.tease, entry.hook, 'tease is not a copy of the hook: ' + entry.id);
    assert.notEqual(plain(entry.question), entry.title, 'question is not the title: ' + entry.id);
  }
  assert.equal(new Set(f.entries.map(e => plain(e.question))).size, f.entries.length, 'questions are unique');
  const todayEntry = f.entries.find(e => e.title === find(f.today, n => n.className === 'card-title')[0].textContent);
  assert.equal(coverQuestion(f), plain(todayEntry.question));
  assert.equal(f.cover['#today-tease'].textContent, todayEntry.tease);
  assert.equal(keyPhrases(f).length, 1);
});

// Illustration components (issue #47): plate figures, numbers strip and a card's cover drawing, all inside `visual`.
const CANONICAL_KEYS = ['id', 'category', 'title', 'question', 'tease', 'hook', 'core', 'deep', 'sources', 'visual', 'recall'];
const synthetic = (base, visual) => ({ ...JSON.parse(JSON.stringify(base)), id: 'synthetic-plate', title: 'Synthetic plate card', visual });
const samplePlate = (extra = {}) => ({
  type: 'plate', viewBox: '0 0 400 300', alt: 'A synthetic test drawing: a circle inside a dashed orbit with one labelled point, used only by the tests.',
  caption: 'Synthetic caption.',
  shapes: [
    { el: 'circle', cx: 200, cy: 150, r: 60, tone: 'ink' },
    { el: 'ellipse', cx: 200, cy: 150, rx: 150, ry: 60, rotate: -20, tone: 'muted', dash: true },
    { el: 'circle', cx: 340, cy: 110, r: 6, tone: 'gold', fill: true },
    { el: 'path', d: 'M10 10L20 20', tone: 'accent', href: 'javascript:alert(1)', onload: 'x()', style: 'display:none' },
    { el: 'image', href: 'https://example.com/x.png' },
    { el: 'script', d: 'x' },
    { el: 'constructor' }, { el: '__proto__' }, { el: 'toString' }, { el: ['circle'] }
  ],
  labels: [{ x: 340, y: 96, text: 'Point', anchor: 'middle' }, { x: 380, y: 290, text: 'about 1 unit', anchor: 'end', note: true }],
  ...extra
});
const svgs = node => find(node, n => n.tag === 'svg');

test('plate figures render from data as one labelled SVG: whitelisted shapes and attributes only, labels as text', () => {
  const base = fixture().entries[0];
  const f = fixture(0, undefined, [synthetic(base, samplePlate())]);
  selectEntry(f, f.entries.length - 1);
  const [, deep] = descendants(f.article, 'details');
  const figure = descendants(deep, 'figure');
  assert.equal(figure.length, 1, 'default placement is Look closer');
  const [drawing, caption] = figure[0].children;
  assert.equal(drawing.tag, 'svg');
  assert.equal(drawing.namespace, 'http://www.w3.org/2000/svg');
  assert.equal(drawing.attributes.role, 'img');
  assert.equal(drawing.attributes['aria-label'], samplePlate().alt);
  assert.equal(drawing.attributes.viewBox, '0 0 400 300');
  assert.equal(caption.textContent, 'Synthetic caption.');
  const shapes = drawing.children.filter(n => n.tag !== 'text');
  assert.deepEqual(shapes.map(n => n.tag), ['circle', 'ellipse', 'circle', 'path'], 'unknown elements are dropped');
  for (const shape of shapes) for (const key of Object.keys(shape.attributes))
    assert.ok(['cx', 'cy', 'r', 'rx', 'ry', 'x1', 'y1', 'x2', 'y2', 'x', 'y', 'width', 'height', 'd', 'points', 'transform', 'class'].includes(key), 'attribute allowed: ' + key);
  assert.equal(shapes[1].attributes.transform, 'rotate(-20 200 150)');
  assert.equal(shapes[1].attributes.class, 'tone-muted dashed');
  assert.equal(shapes[2].attributes.class, 'tone-gold filled');
  const labels = drawing.children.filter(n => n.tag === 'text');
  assert.deepEqual(labels.map(n => [n.textContent, n.attributes['text-anchor'], n.attributes.class]),
    [['Point', 'middle', 'plate-label'], ['about 1 unit', 'end', 'plate-label note']]);
  const idea = fixture(0, undefined, [synthetic(base, samplePlate({ placement: 'idea' }))]);
  selectEntry(idea, idea.entries.length - 1);
  assert.equal(descendants(descendants(idea.article, 'details')[0], 'figure').length, 1, 'placement "idea" puts it in The idea');
  assert.match(read('SRC/app.js'), /text\.textContent = label\.text;/);
  assert.doesNotMatch(read('SRC/app.js'), /innerHTML|insertAdjacentHTML|outerHTML/);
  // Labels compensate for plate scaling so phones get the same on-screen size (Codex review, PR #48).
  const css = read('SRC/styles.css');
  assert.match(css, /\.plate-label \{[^}]*font: 600 calc\(15px \* var\(--plate-scale, 1\)\)/);
  assert.match(css, /\.plate-label\.note \{[^}]*calc\(16px \* var\(--plate-scale, 1\)\)/);
  assert.match(read('SRC/app.js'), /setProperty\('--plate-scale', \(target\.viewBox\.baseVal\.width \/ rendered\)/);
});

test('numbers strip: at most three figures, under the Today cover and inside the card on Explore', () => {
  const base = fixture().entries[0];
  const numbers = [1, 2, 3, 4].map(i => ({ value: '+' + i, unit: 'units', label: 'Label ' + i }));
  const card = synthetic(base, samplePlate({ numbers }));
  const f = fixture(0, undefined, [card]);
  selectEntry(f, f.entries.length - 1);
  const strip = find(f.article, n => n.className === 'numbers-strip');
  assert.equal(strip.length, 1);
  assert.equal(strip[0].tag, 'ul');
  assert.equal(strip[0].attributes['aria-label'], 'In numbers');
  assert.equal(strip[0].children.length, 3, 'never more than three');
  assert.deepEqual(strip[0].children[0].children.map(n => n.className), ['number-value', 'number-label']);
  assert.deepEqual(strip[0].children[0].children[0].children.map(n => n.textContent), ['+1', 'units']);
  assert.ok(f.article.children.indexOf(strip[0]) < f.article.children.findIndex(n => n.tag === 'details'), 'strip comes before the reading rows');
  // Today: the strip goes to the slot after the cover, not into the card.
  f.context.renderCover(f.entries.length - 1, { year: 2026, month: 11, day: 15 });
  f.context.renderCard(f.today, f.entries.length - 1, 'today-entry-title', 2, false, true);
  assert.equal(find(f.cover['#today-numbers'], n => n.className === 'numbers-strip').length, 1);
  assert.equal(find(f.today, n => n.className === 'numbers-strip').length, 0);
  // Absence is safe: a card without numbers empties the slot.
  f.context.renderCover(0, { year: 2026, month: 11, day: 15 });
  assert.equal(f.cover['#today-numbers'].children.length, 0);
});

test('a plate with cover: true is redrawn on the Today cover as a decorative copy; otherwise the category drawing stays', () => {
  const base = fixture().entries[0];
  const f = fixture(0, undefined, [synthetic(base, samplePlate({ cover: true }))]);
  const n = f.entries.length;
  f.context.renderCover(n - 1, { year: 2026, month: 11, day: 15 });
  const slot = f.cover['#cover-drawing-slot'];
  assert.equal(slot.children.length, 1);
  assert.equal(slot.children[0].className, 'cover-drawing');
  assert.equal(slot.children[0].attributes['aria-hidden'], 'true');
  assert.equal(svgs(slot).length, 1);
  assert.equal(svgs(slot)[0].attributes.role, undefined, 'the cover copy has no second text alternative');
  assert.equal(f.cover['#today-cover'].attributes['data-drawing'], 'card');
  f.context.renderCover(0, { year: 2026, month: 11, day: 15 });
  assert.equal(slot.children.length, 0);
  assert.equal(f.cover['#today-cover'].attributes['data-drawing'], 'category');
  const plain = fixture(0, undefined, [synthetic(base, samplePlate())]);
  plain.context.renderCover(n - 1, { year: 2026, month: 11, day: 15 });
  assert.equal(plain.cover['#cover-drawing-slot'].children.length, 0, 'cover drawings are opt-in');
  const html = read('index.html');
  assert.ok(html.indexOf('id="cover-drawing-slot"') > html.indexOf('class="cover-cta"'), 'the drawing follows the button (phone rule 4)');
  assert.ok(html.indexOf('id="today-numbers"') > html.indexOf('</section>', html.indexOf('<section class="cover"')), 'the strip follows the cover');
  const css = read('SRC/styles.css');
  assert.match(css, /\.cover\[data-drawing="card"\] \{ --cover-drawing: none; \}/);
  assert.match(css, /@media \(forced-colors: active\)[\s\S]*\.plate :is\(circle, ellipse, line, rect, path, polyline\) \{ stroke: CanvasText !important; \}/);
  assert.doesNotMatch(css.match(/\.plate-label \{[^}]*\}/)[0], /gold/, 'labels are never gold');
});

test('the review gate covers every visual: cards use only canonical Draft Hash fields; real visuals are well formed', () => {
  for (const entry of fixture().entries) {
    for (const key of Object.keys(entry)) assert.ok(CANONICAL_KEYS.includes(key), `${entry.id}: field "${key}" is outside the canonical hash, so reviewers would not cover it`);
    const v = entry.visual;
    if (!v) continue;
    assert.ok(typeof v.alt === 'string' && v.alt.length > 50, entry.id + ' alt text');
    assert.ok(typeof v.caption === 'string' && v.caption.length > 0, entry.id + ' caption');
    if (v.numbers) {
      assert.ok(v.numbers.length >= 1 && v.numbers.length <= 3, entry.id + ' 1–3 numbers');
      for (const n of v.numbers) assert.ok(n.value && n.unit !== undefined && n.label, entry.id + ' number fields');
    }
    if (v.type !== 'plate') { assert.equal(v.cover, undefined, entry.id + ': only plates can be cover drawings'); continue; }
    assert.match(v.viewBox, /^0 0 \d+ \d+$/);
    for (const s of v.shapes) assert.ok(['circle', 'ellipse', 'line', 'rect', 'path', 'polyline'].includes(s.el), entry.id + ' shape ' + s.el);
    for (const l of v.labels || []) assert.ok(typeof l.text === 'string' && l.text.length <= 40, entry.id + ' short label');
  }
});

// Issue #66: Today follows the local calendar when a tab left open is shown again.
test('a tab shown again on a new local date moves Today, the cover and the masthead date to that date', () => {
  const f = fixture(0, { year: 2026, month: 10, day: 22 });
  const todayTitle = () => find(f.today, n => n.className === 'card-title')[0].textContent;
  const day1 = f.entries[f.context.cardIndexForDate(2026, 10, 22)];
  const day2 = f.entries[f.context.cardIndexForDate(2026, 10, 23)];
  assert.notEqual(day1.id, day2.id);
  assert.equal(todayTitle(), day1.title);
  const exploreTitle = title(f);
  const exploreNode = f.article.children[1];
  filterButton(f, 'Arts & Culture').events.click();
  const tilesBefore = f.cabinet.children.slice();
  f.setVisibility('hidden');
  f.setCalendar({ year: 2026, month: 10, day: 23 });
  f.setVisibility('visible');
  assert.equal(todayTitle(), day2.title);
  assert.equal(f.cover['#cover-category'].textContent, day2.category);
  assert.equal(f.cover['#cover-number'].textContent, 'No. ' + String(f.context.cardIndexForDate(2026, 10, 23) + 1).padStart(3, '0'));
  assert.equal(f.cover['#today-date'].attributes.datetime, '2026-10-23');
  assert.equal(f.cover['#today-date'].textContent, 'Friday, 23 October');
  // The Today card keeps its Today shape: The idea open, h2 title.
  assert.equal(find(f.today, n => n.className === 'card-title')[0].tag, 'h2');
  assert.equal(descendants(f.today, 'details')[0].open, true);
  // Explore, the filter and focus are untouched.
  assert.equal(title(f), exploreTitle);
  assert.equal(f.article.children[1], exploreNode);
  assert.deepEqual(f.cabinet.children, tilesBefore);
  assert.equal(filterButton(f, 'Arts & Culture').attributes['aria-pressed'], 'true');
  assert.notEqual(f.today.focused, true);
  assert.notEqual(f.article.focused, true);
});

test('showing the tab again on the same date, or a hidden-state event, re-renders nothing', () => {
  const f = fixture(0, { year: 2026, month: 11, day: 18 });
  const todayNodes = f.today.children.slice();
  const coverHeading = f.cover['#today-question'].children.slice();
  f.setVisibility('hidden');
  f.setVisibility('visible');
  assert.deepEqual(f.today.children, todayNodes);
  assert.deepEqual(f.cover['#today-question'].children, coverHeading);
  // A date change noticed while the page is hidden waits until it is visible again.
  f.setCalendar({ year: 2026, month: 11, day: 19 });
  f.setVisibility('hidden');
  assert.deepEqual(f.today.children, todayNodes);
  f.setVisibility('visible');
  assert.notDeepEqual(f.today.children, todayNodes);
  assert.equal(f.cover['#today-date'].attributes.datetime, '2026-11-19');
});

test('the refresh adds no timers, storage or requests', () => {
  const app = read('SRC/app.js');
  assert.doesNotMatch(app, /setInterval|setTimeout|localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest/);
  assert.equal((app.match(/addEventListener\('visibilitychange'/g) || []).length, 1);
});

// Codex finding on PR #67: a keyboard position inside Today survives the date refresh.
test('focus inside Today is carried to the new card: a row summary to the same row, anything else to the article', () => {
  const rows = f => f.today.children.filter(n => n.className === 'beat-row');
  const f = fixture(0, { year: 2026, month: 10, day: 22 });
  rows(f)[1].children[0].focus(); // "Look closer" summary
  f.setVisibility('hidden');
  f.setCalendar({ year: 2026, month: 10, day: 23 });
  f.setVisibility('visible');
  assert.equal(f.context.document.activeElement, rows(f)[1].children[0]);
  assert.ok(f.today.contains(f.context.document.activeElement));
  // A source link (not a row summary) falls back to the Today article, which has tabindex="-1".
  find(f.today, n => n.tag === 'a')[0].focus();
  f.setVisibility('hidden');
  f.setCalendar({ year: 2026, month: 10, day: 24 });
  f.setVisibility('visible');
  assert.equal(f.context.document.activeElement, f.today);
});

test('focus outside Today is left alone by the date refresh', () => {
  const f = fixture(0, { year: 2026, month: 10, day: 22 });
  const chip = filterButton(f, 'History & Society');
  chip.focus();
  f.setVisibility('hidden');
  f.setCalendar({ year: 2026, month: 10, day: 23 });
  f.setVisibility('visible');
  assert.equal(f.context.document.activeElement, chip);
  assert.notEqual(f.today.focused, true);
});

test('first paint: placeholder copy stays unpainted until the first render, then data-rendering is removed (issue #70)', () => {
  const html = read('index.html'), css = read('SRC/styles.css'), app = read('SRC/app.js');
  const hidden = '[data-rendering] :is(.cover-inner, .today-numbers, .page, .explore-surface, footer)';
  assert.match(html, /<html lang="en" data-rendering>/);
  const rule = hidden + ' { visibility: hidden; animation: first-paint-fail-open 0s 3s forwards; }';
  assert.ok(css.includes(rule), 'only the content under the masthead is hidden; the cover band keeps its background');
  // Fail-open without JavaScript (Codex review on PR #71): if a script fails to load or throws before the first render,
  // the content shows itself after 3 s. Outside the reduced-motion block, so it applies for every reader.
  assert.ok(css.includes('@keyframes first-paint-fail-open { to { visibility: visible; } }'));
  assert.ok(css.indexOf(rule) < css.indexOf('@media (prefers-reduced-motion'), 'not inside a motion-only media block');
  // Without JavaScript nothing removes the attribute, so a <noscript> style in the head shows the page as before.
  assert.ok(html.includes('<noscript><style>' + hidden + ' { visibility: visible; }</style></noscript>'));
  for (const selector of ['.cover-inner', 'today-numbers', 'class="page"', 'explore-surface', '<footer']) assert.ok(html.includes(selector), selector);
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, '').replace(rule, ''), /data-rendering/, 'one hiding rule only');
  // The attribute is removed in a finally block, so a render that throws can never leave the page hidden.
  // Only the card-page focus (shareable card links) follows it, because focus needs the page painted.
  assert.match(app, /\} finally \{\n  document\.documentElement\.removeAttribute\('data-rendering'\);\n\}\n\/\/ [^\n]*\nif \(linkedIndex !== -1\) article\.focus\(\);\n?$/);
  // One font is preloaded: Source Sans 3 600 sets the cover metadata line, which re-wraps on phones when it swaps in.
  // It must be a self-hosted @font-face file and carry crossorigin, or the browser fetches it twice.
  const preloads = [...html.matchAll(/<link rel="preload"[^>]*>/g)].map(m => m[0]);
  assert.deepEqual(preloads, ['<link rel="preload" href="SRC/fonts/source-sans-3-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>']);
  assert.ok(css.includes('url("fonts/source-sans-3-latin-600-normal.woff2")'), 'the preloaded file is the one the stylesheet uses');
  assert.match(css, /\.cover-meta \{[^}]*font-weight: 600;/);
  const f = fixture();
  assert.equal(f.root.getAttribute('data-rendering'), undefined);
  assert.ok(f.today.children.length > 0, 'Today was rendered before the page is shown');
});

// Printing (issue #75): Today's whole card prints; the reader's own open/closed state comes back afterwards.
test('printing opens every Today row and its response, then restores exactly the reader\'s own state', () => {
  const f = fixture();
  const rows = f.today.children.filter(node => node.className === 'beat-row');
  const response = find(f.today, n => n.className === 'recall-response')[0];
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.map(r => r.open), [true, false, false]);
  rows[1].open = true; // the reader opened Look closer
  const explore = find(f.article, n => n.tag === 'details').map(d => d.open);
  f.windowEvents.beforeprint();
  assert.deepEqual([...rows.map(r => r.open), response.open], [true, true, true, true]);
  assert.deepEqual(find(f.article, n => n.tag === 'details').map(d => d.open), explore, 'Explore is untouched');
  f.windowEvents.afterprint();
  assert.deepEqual([...rows.map(r => r.open), response.open], [true, true, false, false]);
  f.windowEvents.afterprint(); // a second afterprint changes nothing
  assert.deepEqual([...rows.map(r => r.open), response.open], [true, true, false, false]);
});

test('printing after the date refresh opens the new Today card, not the old one', () => {
  const f = fixture();
  f.setVisibility('hidden');
  f.setCalendar({ year: 2026, month: 10, day: 23 });
  f.setVisibility('visible');
  f.windowEvents.beforeprint();
  const rows = f.today.children.filter(node => node.className === 'beat-row');
  assert.deepEqual(rows.map(r => r.open), [true, true, true]);
  f.windowEvents.afterprint();
  assert.deepEqual(rows.map(r => r.open), [true, false, false]);
});

test('print stylesheet: ink on white cover, on-screen controls and Explore hidden, source addresses shown; one listener each', () => {
  const css = read('SRC/styles.css');
  const start = css.indexOf('@media print {');
  assert.ok(start > 0, 'a print stylesheet exists');
  const print = css.slice(start);
  assert.match(print, /\.masthead, \.cover, \.masthead\[data-category\], \.cover\[data-category\] \{ background: none; color: var\(--ink\);/);
  for (const hidden of ['.cover-cta', '.cover-drawing-slot', '.skip-link', '.beat-state', '.recall-response > summary', '.explore-surface']) assert.ok(print.includes(hidden), hidden + ' is hidden in print');
  assert.match(print, /\.sources a::after \{ content: " — " attr\(href\)/);
  assert.match(print, /break-inside: avoid/);
  assert.match(print, /\.cover-question, \.cover-tease \{ opacity: 1 !important; transform: none !important; \}/, 'cover text prints at full strength mid-rise');
  assert.match(print, /\.cover, \.cover\[data-category\] \{ min-height: 0;/, 'the phone first-screen cover height does not leave a blank page');
  const app = read('SRC/app.js');
  assert.equal((app.match(/addEventListener\('beforeprint'/g) || []).length, 1);
  assert.equal((app.match(/addEventListener\('afterprint'/g) || []).length, 1);
  assert.doesNotMatch(app, /localStorage|sessionStorage|setTimeout|setInterval|fetch\(/);
});

// Shareable card links: every card has a static page at cards/<id>/ with its own title and link-preview metadata.
const cardPages = require('../scripts/card-pages.cjs');

test('shareable card links: every card has cards/<id>/index.html, generated from index.html and the card, and no page is left over', () => {
  const ids = Array.from(fixture().entries, e => e.id).sort();
  const expected = cardPages.expectedPages();
  assert.deepEqual(Object.keys(expected).sort(), ids.map(id => `cards/${id}/index.html`));
  for (const [path, html] of Object.entries(expected))
    assert.ok(existsSync(join(__dirname, '..', path)) && read(path) === html, path + ' is missing or stale: run node scripts/card-pages.cjs');
  assert.deepEqual(readdirSync(join(__dirname, '..', 'cards')).sort(), ids, 'a folder in cards/ has no card: run node scripts/card-pages.cjs');
});

test('card pages: the card\'s own title, description, canonical link and preview tags; local assets resolve from cards/<id>/', () => {
  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const home = read('index.html');
  assert.match(home, /<meta property="og:type" content="website">/);
  assert.match(home, /<meta property="og:url" content="https:\/\/atercer4\.github\.io\/Daily-Curiosity\/">/);
  assert.match(home, /<meta name="twitter:card" content="summary">/);
  for (const entry of fixture().entries) {
    const path = `cards/${entry.id}/index.html`, html = read(path);
    const head = html.slice(0, html.indexOf('</head>'));
    const url = 'https://atercer4.github.io/Daily-Curiosity/cards/' + entry.id + '/';
    const title = (entry.question || entry.title).replace(/[{}]/g, ''), description = entry.tease || entry.hook;
    assert.ok(html.includes(`<html lang="en" data-rendering data-card="${entry.id}">`), path);
    assert.ok(head.includes(`<title>${escape(title)} · Daily Curiosity</title>`), path + ' title');
    const meta = key => [...head.matchAll(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)">`, 'g'))].map(m => m[1]);
    assert.deepEqual(meta('description'), [escape(description)], path + ' description');
    assert.deepEqual(meta('og:title'), [escape(title)], path);
    assert.deepEqual(meta('og:description'), [escape(description)], path);
    assert.deepEqual(meta('og:url'), [url], path);
    assert.deepEqual(meta('og:type'), ['article'], path);
    assert.deepEqual(meta('twitter:card'), ['summary'], path);
    assert.deepEqual([...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(m => m[1]), [url], path + ' canonical');
    // Every local reference resolves from the page's folder; nothing is root-absolute (the site lives under /Daily-Curiosity/).
    for (const [, ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      if (ref.startsWith('#') || ref.startsWith('data:') || ref === url) continue;
      assert.ok(!ref.startsWith('/') && !/^https?:/.test(ref), path + ': ' + ref);
      assert.ok(existsSync(join(__dirname, '..', 'cards', entry.id, ref)), path + ': missing ' + ref);
    }
    assert.ok(html.includes('<a class="skip-link" href="#curiosity">Skip to this curiosity</a>') && html.includes('<article id="curiosity"'), path + ' skip link');
  }
});

test('a card page opens its card in the cabinet with The idea open and moves focus to it; Today and the home page are unchanged', () => {
  const home = fixture(0.99);
  assert.equal(home.context.document.activeElement, null, 'the home page moves no focus on load');
  for (const entry of home.entries) {
    const f = fixture(0.99, undefined, [], entry.id);
    assert.equal(title(f), entry.title, entry.id);
    assert.deepEqual(descendants(f.article, 'details').map(d => d.open), [true, false, false, false], entry.id + ': only The idea is open');
    assert.equal(f.context.document.activeElement, f.article, entry.id + ': focus is on the card');
    assert.equal(f.root.getAttribute('data-rendering'), undefined);
    assert.equal(JSON.stringify(f.today), JSON.stringify(home.today), entry.id + ': Today is the same card as on the home page');
    // Surprise Me still draws from the rest of the library, never the card on screen.
    surpriseButton(f).events.click();
    assert.notEqual(title(f), entry.title);
  }
  const unknown = fixture(0.99, undefined, [], 'no-such-card');
  assert.equal(title(unknown), title(home), 'an unknown id falls back to the home page behaviour');
  assert.equal(unknown.context.document.activeElement, null);
});

// The paper cover (DESIGN_SYSTEM.md section 7; option A, owner pick 28 December 2026).
test('paper cover: the Shorts engine files are unchanged copies of the renderer, loaded before app.js', () => {
  for (const file of ['engine.js', 'drawings.js'])
    assert.equal(read('SRC/shorts/' + file), read('docs/video/shorts-renderer/src/' + file), file + ' must match docs/video/shorts-renderer/src/' + file);
  const html = read('index.html');
  assert.match(html, /<body data-look="paper">/);
  const scripts = [...html.matchAll(/<script src="([^"]+)" defer><\/script>/g)].map(m => m[1]);
  assert.deepEqual(scripts, ['SRC/content.js', 'SRC/daily.js', 'SRC/shorts.js', 'SRC/shorts/engine.js', 'SRC/shorts/drawings.js', 'SRC/figures.js', 'SRC/app.js']);
  const cover = html.slice(html.indexOf('<section class="cover"'), html.indexOf('</section>', html.indexOf('<section class="cover"')));
  assert.match(cover, /<div class="cover-actions">\s*<a class="cover-cta"[^>]*>Find out why <span aria-hidden="true">↓<\/span><\/a>\s*<span id="cover-short-slot" class="cover-short-slot"><\/span>\s*<\/div>/);
});

test('paper cover: the new scripts make no requests and keep no state', () => {
  for (const path of ['SRC/figures.js', 'SRC/shorts.js'])
    assert.doesNotMatch(read(path), /\b(fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|sendBeacon|Notification|geolocation|setInterval|importScripts)\b|document\.cookie/, path);
  assert.doesNotMatch(read('SRC/figures.js'), /https?:\/\//);
  // Motion: the figure draws itself only when the reader allows motion.
  assert.match(read('SRC/figures.js'), /prefers-reduced-motion: reduce/);
});

test('paper cover: Shorts links are YouTube Shorts addresses, and cleared figures are real hand-drawn scenes', () => {
  const shorts = require('../SRC/shorts.js');
  for (const [id, link] of Object.entries(shorts.SHORT_LINKS)) {
    assert.ok(fixture().entries.some(e => e.id === id), 'link for an unknown card: ' + id);
    assert.equal(shorts.shortLinkFor(id), link, 'not a YouTube Shorts address: ' + id);
  }
  for (const bad of ['http://www.youtube.com/shorts/abcdefg', 'https://youtube.com/shorts/abcdefg', 'https://www.youtube.com/watch?v=abcdefg', 'https://evil.example/shorts/abcdefg', 'javascript:alert(1)'])
  {
    shorts.SHORT_LINKS['test-card'] = bad;
    try { assert.equal(shorts.shortLinkFor('test-card'), null, bad); } finally { delete shorts.SHORT_LINKS['test-card']; }
  }
  assert.equal(shorts.shortLinkFor('constructor'), null, 'only the card\'s own entry counts');
  const drawings = read('SRC/shorts/drawings.js');
  for (const id of shorts.SHORT_FIGURES_CLEARED) {
    assert.ok(fixture().entries.some(e => e.id === id), 'cleared figure for an unknown card: ' + id);
    assert.ok(drawings.includes("R('" + id + "'"), id + ' has no hand-drawn scene');
  }
});

test('paper cover: "Watch the Short" shows beside "Find out why" only for a card with a listed Short', () => {
  const plain = fixture();
  assert.equal(plain.cover['#cover-short-slot'].children.length, 0, 'no link without a Short');
  const todayId = plain.entries.find(e => e.title === find(plain.today, n => n.className === 'card-title')[0].textContent).id;
  const link = 'https://www.youtube.com/shorts/abcDEF123_-';
  const f = fixture(0, undefined, [], null, { [todayId]: link });
  const [watch] = f.cover['#cover-short-slot'].children;
  assert.equal(watch.tag, 'a');
  assert.equal(watch.className, 'cover-short');
  assert.equal(watch.textContent, 'Watch the Short');
  assert.equal(watch.attributes.href, link);
  const bad = fixture(0, undefined, [], null, { [todayId]: 'https://evil.example/shorts/abcDEF123' });
  assert.equal(bad.cover['#cover-short-slot'].children.length, 0, 'an address that is not a YouTube Short is ignored');
});
