import test from 'node:test'; import assert from 'node:assert/strict';
import { fallbackChain, resolveString } from '../src/core/localeFallback.js';
test('chain and lookup', () => {
  assert.deepEqual(fallbackChain('vi-VN'), ['vi-VN', 'vi', 'en']);
  assert.equal(resolveString({ vi: { hi: 'Chao' }, en: { hi: 'Hello' } }, 'vi-VN', 'hi'), 'Chao');
  assert.equal(resolveString({ en: {} }, 'vi', 'missing'), 'missing');
});
