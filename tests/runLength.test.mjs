import test from 'node:test'; import assert from 'node:assert/strict';
import { encode, decode, compressionRatio } from '../src/core/runLength.js';
test('runLength', () => {
  assert.deepEqual(encode([1, 1, 1, 2, 2, 3]), [[1, 3], [2, 2], [3, 1]]);
  assert.deepEqual(encode([]), []);
  assert.deepEqual(decode([[1, 3], [2, 2], [3, 1]]), [1, 1, 1, 2, 2, 3]);
  assert.deepEqual(decode(encode(['a', 'a', 'b'])), ['a', 'a', 'b']);
  assert.equal(compressionRatio(12, [[1, 6], [2, 6]]), 1 / 3);
});
