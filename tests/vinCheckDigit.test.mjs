import test from 'node:test'; import assert from 'node:assert/strict';
import { vinCheckDigit, isValidVin } from '../src/core/vinCheckDigit.js';
test('vinCheckDigit', () => {
// Wikipedia example VIN 1M8GDM9AXKP042788 has check digit X.
assert.equal(vinCheckDigit('1M8GDM9AXKP042788'),'X');
assert.equal(isValidVin('1M8GDM9AXKP042788'),true);
assert.equal(isValidVin('1M8GDM9A1KP042788'),false);
assert.throws(()=>vinCheckDigit('SHORT'),RangeError);
});
