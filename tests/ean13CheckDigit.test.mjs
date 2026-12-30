import test from 'node:test'; import assert from 'node:assert/strict';
import { ean13CheckDigit, isValidEan13 } from '../src/core/ean13CheckDigit.js';
test('ean13CheckDigit', () => {
// Well-known example 4006381333931 is a valid EAN-13.
assert.equal(ean13CheckDigit('400638133393'),1);
assert.equal(isValidEan13('4006381333931'),true);
assert.equal(isValidEan13('4006381333932'),false);
assert.throws(()=>ean13CheckDigit('123'),RangeError);
});
