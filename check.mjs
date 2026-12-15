import { readFileSync, statSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const read = (file) => readFileSync(new URL('./dist/' + file, import.meta.url), 'utf8');
const {
  works,
  threads,
  credits,
  music,
  readings,
  routes,
  formOf,
  modes,
  orderThreads,
  MixingRoom,
  mixCues,
} = runInNewContext(
  read('credits.js') +
    '\n' +
    read('collection.js') +
    '\n' +
    read('beyond.js') +
    '\n' +
    read('cues.js') +
    '\n' +
    read('mix.js') +
    '\n;({works,threads,credits,music,readings,routes,formOf,modes,orderThreads,MixingRoom,mixCues})',
);
new Script(read('app.js'));
const ids = Object.keys(works);
assert.equal(ids.length, 62);
assert.equal(threads.length, 169);
const graph = new Map(ids.map((id) => [id, new Set()]));
for (const { a, b, bridge, kind, clue } of threads) {
  assert(a !== b && works[a] && works[b] && clue && bridge && kind);
  assert(!graph.get(a).has(b), 'Duplicate pairing ' + a + ' ' + b);
  graph.get(a).add(b);
  graph.get(b).add(a);
}
for (const id of ids) {
  const { title, body, artist, medium, detail, alt } = works[id];
  assert(title && body && artist && medium && detail && alt);
  const c = credits[id];
  assert(c.title && c.creditLine && c.medium && c.source && c.objectDate && c.year && c.rights, id);
  for (const url of [c.url, c.primaryImage, c.imagePage, c.license].filter(Boolean))
    assert.equal(new URL(url).protocol, 'https:');
  if (!music[id] && !readings[id]) assert(c.url && c.primaryImage);
  if (!['drizzle', 'reply', 'coat'].includes(id)) assert(c.url);
  if (music[id]) {
    const bytes = readFileSync(new URL('./dist/audio/' + id + '.mp3', import.meta.url));
    assert.equal(bytes.toString('ascii', 0, 3), 'ID3');
    assert(Math.abs(bytes.length / 20000 - music[id]) < 0.15);
  }
  if (readings[id]) assert(readings[id][1].length > 24);

  assert(
    graph.get(id).size >= 4,
    'Needs three choices even after arriving from any neighbour at ' + id,
  );
  for (const folder of ['art/', 'art/thumb/']) {
    const url = new URL('./dist/' + folder + id + '.webp', import.meta.url);
    assert(statSync(url).size > 1000);
    assert.equal(readFileSync(url).toString('ascii', 8, 12), 'WEBP');
  }
}
const seen = new Set(['wave']);
for (const id of seen) for (const next of graph.get(id)) seen.add(next);
assert.equal(seen.size, ids.length);
console.log(
  'Verified ' +
    ids.length +
    ' artworks, ' +
    threads.length +
    ' unique threads, a connected graph and all image pairs.',
);

// Version one stored notes by array position. An insertion must never move an old note.
const originalPairs = [
  ['wave', 'field'],
  ['wave', 'sea'],
  ['wave', 'dish'],
  ['wave', 'fuji'],
  ['wave', 'whalers'],
  ['rain', 'stage'],
  ['rain', 'sea'],
  ['rain', 'garden'],
  ['rain', 'falls'],
  ['fuji', 'tree'],
  ['fuji', 'andes'],
  ['fuji', 'irises'],
  ['falls', 'carpet'],
  ['falls', 'andes'],
  ['falls', 'dish'],
  ['field', 'tree'],
  ['field', 'stage'],
  ['field', 'carpet'],
  ['irises', 'unicorn'],
  ['irises', 'room'],
  ['irises', 'tree'],
  ['tree', 'carpet'],
  ['sea', 'beach'],
  ['sea', 'whalers'],
  ['stage', 'room'],
  ['stage', 'beach'],
  ['andes', 'room'],
  ['andes', 'garden'],
  ['room', 'beach'],
  ['beach', 'whalers'],
  ['whalers', 'rhino'],
  ['dish', 'rhino'],
  ['dish', 'unicorn'],
  ['carpet', 'garden'],
  ['garden', 'unicorn'],
  ['rhino', 'unicorn'],
  ['rhino', 'stage'],
  ['unicorn', 'carpet'],
];
for (const [i, [a, b]] of originalPairs.entries()) {
  assert.equal(threads[i].a, a);
  assert.equal(threads[i].b, b);
}
for (const k of ids.slice(0, 18))
  assert(
    [...graph.get(k)].some((id) => ids.indexOf(id) >= 18),
    'New route from ' + k,
  );
assert.equal(ids.filter((id) => credits[id].year >= 1900).length, 30);
assert.equal(ids.filter((id) => credits[id].year >= 2000).length, 10);
assert.equal(Object.keys(credits).length, ids.length);
console.log(
  'Verified original thread positions, new routes from all 18 original works, and the period filters.',
);

// Retain the order of all previous pairs. Journal notes are keyed by their position.
const original = threads.slice(0, 105).map(({ a, b }) => [a, b]);
assert.equal(
  createHash('sha256').update(JSON.stringify(original)).digest('hex'),
  '85f3aded6a80e0d9eb251fbad4c7ba2855026f014e83c53a66637a013b1b4138',
);
const { londonWorks, shows, newPortraits, londonDay, showStatus, showDates, showLink } =
  runInNewContext(
    read('london.js') +
      ';({londonWorks,shows,newPortraits,londonDay,showStatus,showDates,showLink})',
  );
assert.equal(londonWorks.length, 8);
assert.equal(
  londonWorks.filter((k) => credits[k].source === 'National Portrait Gallery, London').length,
  7,
);
assert.equal(new Set(shows.map((s) => s.id)).size, 12);
assert.equal(new Set(newPortraits.map((s) => s.id)).size, 8);
assert.equal(londonDay(new Date('2027-06-23T23:30:00Z')), '2027-06-24');
assert.equal(londonDay(new Date('2026-12-14T23:30:00Z')), '2026-12-14');
for (const s of shows) {
  assert.ok(s.start < s.end && works[s.pair]);
  assert.equal(showStatus(s, s.start), 'On now');
  assert.equal(showStatus(s, s.end), 'On now');
  assert.equal(showStatus(s, '2030-01-01'), 'Past');
  assert.equal(showStatus(s, '2025-01-01'), 'Coming up');
  assert(!showDates(s).includes('Invalid'));
  assert.equal(new URL(showLink(s.id)).hostname, 'www.npg.org.uk');
  if (s.focus) assert(newPortraits.some((p) => p.id === s.focus));
}
for (const p of newPortraits) {
  assert(works[p.pair] && p.artist && p.text);
  assert.equal(new URL(p.url).hostname, 'www.npg.org.uk');
}
assert.equal(shows.filter((s) => showStatus(s, '2026-12-14') === 'On now').length, 6);
assert.equal(shows.filter((s) => s.free && showStatus(s, '2026-12-14') === 'On now').length, 4);
console.log(
  'Verified all 105 previous pairings, London records, recent selections and 12 event date ranges.',
);

assert.equal(
  createHash('sha256')
    .update(JSON.stringify(threads.slice(0, 129).map(({ a, b }) => [a, b])))
    .digest('hex'),
  'c48dfce33606d9c36fd22f16edadb2203fb4addc4570d703d37c64268eeae6f0',
);
assert.equal(routes.length, 6);
for (const r of routes) {
  assert(works[r.cover] && r.steps.length === 4 && new URL(r.url).protocol === 'https:');
  assert(new Set(r.steps.map(formOf)).size >= 2);
  for (const [i, id] of r.steps.entries()) {
    if (i) assert(graph.get(id).has(r.steps[i - 1]), 'Missing guided step ' + id);
  }
}
for (const id of ids) {
  const paths = threads.filter((t) => t.a === id || t.b === id);
  const orders = modes.map((m) => orderThreads(paths, id, m, null, []));
  assert.notEqual(orders[0][0], orders[2][0]);
  for (const m of modes)
    for (const previous of graph.get(id)) {
      const order = orderThreads(paths, id, m, previous, [previous]);
      assert.equal(new Set(order).size, paths.length);
      assert(order.slice(0, 3).every((t) => ![t.a, t.b].includes(previous)));
    }
}
console.log(
  'Verified all 129 previous thread positions, six four-stop trails, three dial settings, four readings and three recordings.',
);

// Mixes are separate from the artwork graph. Links must validate at every entry point.
const { pools, editions, seed, parse, keyFor, validMix, bounds } = MixingRoom;
assert.deepEqual(
  Array.from(pools, (p) => p.length),
  [50, 5, 3],
);
assert.equal(editions.length, 8);
const opening = 'mix/virginia/place/reply/16/68/32';
assert.equal(keyFor(parse('')), opening);
assert.equal(keyFor(parse('mix')), opening);
assert.equal(keyFor(seed('dalloway')), opening);
assert.equal(keyFor(seed('sonnet')), keyFor(seed('wave')));
assert.equal(keyFor(seed('fog')), keyFor(seed('rain')));
assert.equal(keyFor(seed('coat')), keyFor(seed('klint')));
assert.equal(keyFor(seed('field')), 'mix/field/pipes/drizzle/32/47/64');
const allMixes = new Set();
for (const a of pools[0])
  for (const s of pools[1])
    for (const t of pools[2]) {
      const m = [a, s, t, 50, 50, 55];
      const hash = keyFor(m);
      assert.equal(keyFor(parse(hash)), hash);
      allMixes.add(hash);
    }
assert.equal(allMixes.size, 750);
for (const id of ids) {
  const m = seed(id);
  assert(validMix(m), id);
  if (!readings[id]) assert(m.slice(0, 3).includes(id), id);
}
for (const edition of editions) {
  const m = edition.slice(1, 7);
  assert(validMix(m));
  assert.equal(keyFor(seed(m[0])), keyFor(m));
  const { x, y } = bounds(m);
  assert.equal(x, m[3]);
  assert.equal(y, m[4]);
}
for (const id of pools[1]) {
  const { box, path, size } = MixingRoom.silhouettes[id];
  assert(path.startsWith('M') && path.endsWith('Z'));
  assert(box[0] + box[2] <= size[0] && box[1] + box[3] <= size[1]);
  const { x, y, width } = bounds(['field', id, 'reply', 0, 100, 94]);
  assert(x >= width / 2 - 0.06 && y <= 53);
}
for (const key of [
  'mix/field/stride/prelude/0/0/999',
  'mix/../../foo',
  'mix/mask/field/reply/5/2/50',
  'mix/field/pipes/reply/NaN/2/50',
])
  assert.equal(parse(key), null);
for (const [id, duration] of Object.entries(music)) {
  const notes = mixCues[id];
  assert(notes.length > 50);
  for (const [i, [ms, key, pan, level]] of notes.entries()) {
    assert(ms >= 0 && ms < duration * 1000 && (!i || ms >= notes[i - 1][0]));
    assert(key > 0 && key <= 127 && pan >= 0 && pan <= 100 && level > 0 && level <= 100);
  }
}
console.log(
  'Verified 8 curated mixes, 750 layer combinations, 62 entry points and all 221 musical cues.',
);
