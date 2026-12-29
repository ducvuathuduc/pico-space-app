import test from 'node:test'; import assert from 'node:assert/strict';
import { grayEncode, grayDecode, hammingDistanceInts } from '../src/core/grayCode.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('grayCode', () => {
assert.equal(grayEncode(0), 0);
assert.equal(grayEncode(3), 2);
assert.equal(grayEncode(4), 6);
for (let n = 0; n < 256; n++) {
  assert.equal(grayDecode(grayEncode(n)), n);
  if (n > 0) assert.equal(hammingDistanceInts(grayEncode(n), grayEncode(n - 1)), 1);
}
assert.equal(hammingDistanceInts(0b1010, 0b0101), 4);
});
