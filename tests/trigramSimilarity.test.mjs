import test from 'node:test'; import assert from 'node:assert/strict';
import { trigramSimilarity } from '../src/core/trigramSimilarity.js';
test('trigramSimilarity ranks near-matches above unrelated text', () => {
  assert.equal(trigramSimilarity('gallery', 'gallery'), 1);
  assert.ok(trigramSimilarity('gallery', 'galery') > 0.4);
  assert.ok(trigramSimilarity('gallery', 'galery') > trigramSimilarity('gallery', 'zebra'));
  assert.ok(trigramSimilarity('torus', 'zebra') < 0.2);
});
