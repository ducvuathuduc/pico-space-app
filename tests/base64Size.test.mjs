import test from 'node:test'; import assert from 'node:assert/strict';
import { encodedBytes, paddingChars, decodedBytes, overheadRatio, dataUriBytes } from '../src/core/base64Size.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('base64Size', () => {
  assert.equal(encodedBytes(3), 4);
  assert.equal(encodedBytes(4), 8);
  assert.equal(paddingChars(4), 2);
  assert.equal(paddingChars(6), 0);
  assert.equal(decodedBytes(8, 2), 4);
  approx(overheadRatio(300), 4 / 3, 0.001);
  assert.ok(dataUriBytes(300) > encodedBytes(300));
});
