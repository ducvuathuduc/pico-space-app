import test from 'node:test'; import assert from 'node:assert/strict';
import { EXHIBITS } from '../src/core/catalogueData.js';
import { similarity, relatedExhibits } from '../src/core/recommend.js';
test('similarity is 1 for self and within [0,1] otherwise', () => {
  assert.equal(similarity(EXHIBITS[0], EXHIBITS[0]), 1);
  for (const e of EXHIBITS) { const s = similarity(EXHIBITS[0], e); assert.ok(s >= 0 && s <= 1); }
});
test('related excludes self, is ranked and honours limit', () => {
  const r = relatedExhibits(EXHIBITS, 'torus-knot', 2);
  assert.equal(r.length, 2); assert.ok(r.every((x) => x.exhibit.id !== 'torus-knot'));
  assert.ok(r[0].score >= r[1].score); assert.throws(() => relatedExhibits(EXHIBITS, 'ghost'));
});
