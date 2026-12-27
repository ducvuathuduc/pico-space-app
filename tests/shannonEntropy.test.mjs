import test from 'node:test'; import assert from 'node:assert/strict';
import { shannonEntropy, totalBits, distinctSymbols } from '../src/core/shannonEntropy.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('shannonEntropy', () => {
  approx(shannonEntropy('aaaa'), 0, 1e-9);
  approx(shannonEntropy('ab'), 1, 1e-9);
  approx(shannonEntropy('abcd'), 2, 1e-9);
  approx(totalBits('abcd'), 8, 1e-9);
  assert.equal(distinctSymbols('aabbc'), 3);
  approx(shannonEntropy(''), 0, 1e-9);
});
