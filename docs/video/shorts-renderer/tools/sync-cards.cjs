#!/usr/bin/env node
// Keep cards/approved-cards.json in step with the live site text in SRC/content.js.
//
//   node tools/sync-cards.cjs                    check: report any card whose site text no longer matches
//   node tools/sync-cards.cjs --add ID=HASH ...  add a live card, taking its text from SRC/content.js; it is
//                                                added only if that text hashes to HASH (its register Draft Hash)
//
// The Draft Hashes themselves live in the Editorial Review Register, outside the repo, so a card is only ever
// added or kept with a hash its own text produces. Needs nothing installed.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createHash } = require('crypto');

const HERE = path.resolve(__dirname, '..');
const REPO = path.resolve(HERE, '..', '..', '..');
const E = require(path.join(HERE, 'src', 'engine.js'));
const FILE = path.join(HERE, 'cards', 'approved-cards.json');
const lib = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(REPO, 'SRC', 'content.js'), 'utf8') + '\nthis.__cards = DAILY_CURIOSITIES;', ctx);
const site = new Map(JSON.parse(JSON.stringify(ctx.__cards)).map((c) => [c.id, c]));
const sha = (card) => createHash('sha256').update(E.canonical(card), 'utf8').digest('hex');
const tidy = (card) => JSON.parse(E.canonical(card));

let bad = 0;
for (const { hash, card } of lib) {
  const s = site.get(card.id);
  if (!s) { console.log('NOT ON SITE  ' + card.id); bad++; continue; }
  if (sha(card) !== hash) { console.log('HASH WRONG   ' + card.id + ' (stored card no longer hashes to its Draft Hash)'); bad++; }
  if (E.canonical(s) !== E.canonical(card)) { console.log('SITE DIFFERS ' + card.id + ' (site text now hashes to ' + sha(s) + ')'); bad++; }
}

const adds = process.argv.slice(2).filter((a) => a !== '--add');
let added = 0;
for (const a of adds) {
  const m = /^([a-z0-9-]+)=([0-9a-f]{64})$/.exec(a);
  if (!m) { console.error('Expected ID=HASH, got ' + a); process.exit(1); }
  const [, id, hash] = m;
  if (lib.some((e) => e.card.id === id)) { console.log('ALREADY IN   ' + id); continue; }
  const s = site.get(id);
  if (!s) { console.log('NOT ON SITE  ' + id + ' (not added)'); bad++; continue; }
  if (sha(s) !== hash) { console.log('NO MATCH     ' + id + ' site text hashes to ' + sha(s) + ', not the given hash (not added)'); bad++; continue; }
  lib.push({ hash, card: tidy(s) }); added++;
  console.log('ADDED        ' + id);
}
if (added) fs.writeFileSync(FILE, JSON.stringify(lib, null, 1));
console.log(lib.length + ' cards, ' + (bad ? bad + ' problem(s)' : 'all match the site') + (added ? ', ' + added + ' added (rebuild index.html)' : ''));
process.exit(bad ? 1 : 0);
