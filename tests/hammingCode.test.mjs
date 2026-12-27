import test from 'node:test'; import assert from 'node:assert/strict';
import { hammingDistance, parityBit, hasEvenParity, withParityBit } from '../src/core/hammingCode.js';
test('hammingCode', () => {
  assert.equal(hammingDistance('1010', '1001'), 2);
  assert.equal(hammingDistance([1, 1, 1], [1, 1, 1]), 0);
  assert.equal(parityBit([1, 0, 1]), 0);
  assert.equal(parityBit([1, 1, 1]), 1);
  assert.equal(hasEvenParity('1010'), true);
  assert.deepEqual(withParityBit([1, 1, 1]), [1, 1, 1, 1]);
  assert.throws(() => hammingDistance('10', '101'), RangeError);
});
