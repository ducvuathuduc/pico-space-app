import test from 'node:test'; import assert from 'node:assert/strict';
import { rangeForBits, encode, decode } from '../src/core/twosComplement.js';
test('twosComplement', () => {
  assert.deepEqual(rangeForBits(8), { min: -128, max: 127 });
  assert.equal(encode(-1, 8), 255);
  assert.equal(encode(127, 8), 127);
  assert.equal(encode(-128, 8), 128);
  assert.equal(decode(255, 8), -1);
  assert.equal(decode(128, 8), -128);
  assert.equal(decode(encode(-42, 16), 16), -42);
  assert.throws(() => encode(128, 8), RangeError);
  assert.throws(() => decode(256, 8), RangeError);
});
