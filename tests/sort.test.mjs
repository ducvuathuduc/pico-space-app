import test from 'node:test'; import assert from 'node:assert/strict';
import { EXHIBITS } from '../src/core/catalogueData.js';
import { sortExhibits, SORT_KEYS } from '../src/core/sort.js';
test('sorts by title/numeric keys without mutating input', () => {
  const before = EXHIBITS.map(e=>e.id); const byTitle = sortExhibits(EXHIBITS, 'title');
  assert.deepEqual(byTitle.map(e=>e.title), [...byTitle.map(e=>e.title)].sort());
  const fast = sortExhibits(EXHIBITS, 'spinSpeed', 'desc');
  assert.ok(fast[0].composition.spinSpeed >= fast.at(-1).composition.spinSpeed);
  assert.deepEqual(EXHIBITS.map(e=>e.id), before);
});
test('catalogue order default; unknown keys throw', () => {
  assert.deepEqual(sortExhibits(EXHIBITS).map(e=>e.id), EXHIBITS.map(e=>e.id));
  assert.ok(SORT_KEYS.includes('metalness')); assert.throws(() => sortExhibits(EXHIBITS, 'nope'));
});
