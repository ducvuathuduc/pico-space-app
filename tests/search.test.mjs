import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeText, searchExhibits } from '../src/core/search.js';
import { EXHIBITS } from '../src/core/catalogueData.js';

test('normalizeText strips case and diacritics, including đ', () => {
  assert.equal(normalizeText('  Hình Học Đẹp '), 'hinh hoc dep');
  assert.equal(normalizeText(null), '');
  assert.equal(normalizeText(undefined), '');
});

test('empty query browses the whole catalogue in order', () => {
  const results = searchExhibits(EXHIBITS, '   ');
  assert.deepEqual(results.map((r) => r.exhibit.id), EXHIBITS.map((e) => e.id));
  assert.ok(results.every((r) => r.score === 0));
});

test('title hits outrank geometry/description hits', () => {
  const results = searchExhibits(EXHIBITS, 'torus');
  assert.equal(results[0].exhibit.id, 'torus');
  assert.ok(results.some((r) => r.exhibit.id === 'torus-knot'));
  assert.ok(results[0].score > results[1].score);
});

test('every token must match (AND semantics)', () => {
  const results = searchExhibits(EXHIBITS, 'torus knot');
  assert.deepEqual(results.map((r) => r.exhibit.id), ['torus-knot']);
  assert.deepEqual(searchExhibits(EXHIBITS, 'torus nonexistent'), []);
});

test('search is diacritic-insensitive against catalogue copy', () => {
  const exhibits = [
    { id: 'a', title: 'Hình học', subtitle: '', geometry: 'cone', description: '' },
    { id: 'b', title: 'Other', subtitle: '', geometry: 'torus', description: '' },
  ];
  assert.deepEqual(
    searchExhibits(exhibits, 'hinh hoc').map((r) => r.exhibit.id),
    ['a'],
  );
});

test('limit caps results and bad input throws', () => {
  assert.equal(searchExhibits(EXHIBITS, '', { limit: 2 }).length, 2);
  assert.throws(() => searchExhibits(null, 'torus'), /exhibit array/);
});
