import test from 'node:test'; import assert from 'node:assert/strict';
import { toBase, toBinary, toHex, parseBase, digitCount } from '../src/core/baseConvert.js';
test('baseConvert', () => {
  assert.equal(toBinary(10), '1010');
  assert.equal(toHex(255), 'ff');
  assert.equal(toBase(35, 36), 'z');
  assert.equal(parseBase('ff', 16), 255);
  assert.equal(parseBase('1010', 2), 10);
  assert.equal(digitCount(1000, 10), 4);
  assert.equal(digitCount(255, 16), 2);
  assert.throws(() => toBase(10, 1), RangeError);
  assert.throws(() => parseBase('xyz', 10), RangeError);
});
