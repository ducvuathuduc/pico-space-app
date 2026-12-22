import test from 'node:test'; import assert from 'node:assert/strict';
import { createBloomFilter } from '../src/core/bloomFilter.js';
test('bloomFilter has no false negatives for added ids', () => {
  const bloom = createBloomFilter({ bits: 1024, hashes: 4 });
  assert.equal(bloom.has('torus'), false);
  for (const id of ['torus', 'orb', 'cube', 'spire']) bloom.add(id);
  for (const id of ['torus', 'orb', 'cube', 'spire']) assert.equal(bloom.has(id), true);
  assert.equal(bloom.count, 4);
});
