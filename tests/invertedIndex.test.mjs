import test from 'node:test'; import assert from 'node:assert/strict';
import { buildInvertedIndex, searchIndex, tokenize } from '../src/core/invertedIndex.js';
test('invertedIndex AND-search over exhibit text', () => {
  const index = buildInvertedIndex([
    { id: 'torus', text: 'Golden Torus sculpture' },
    { id: 'orb', text: 'Golden orb of light' },
    { id: 'cube', text: 'Stone cube' },
  ]);
  assert.deepEqual(searchIndex(index, 'golden'), ['orb', 'torus']);
  assert.deepEqual(searchIndex(index, 'golden torus'), ['torus']);
  assert.deepEqual(searchIndex(index, 'missing'), []);
  assert.deepEqual(tokenize('Hello, VR-world!'), ['hello', 'vr', 'world']);
});
