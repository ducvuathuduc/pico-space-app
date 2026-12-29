import test from 'node:test'; import assert from 'node:assert/strict';
import { lcsLength, lcsSimilarity } from '../src/core/lcsLength.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('lcsLength', () => {
assert.equal(lcsLength('abcde', 'ace'), 3);
assert.equal(lcsLength('abc', 'def'), 0);
assert.equal(lcsLength('', 'abc'), 0);
approx(lcsSimilarity('abc', 'abc'), 1);
approx(lcsSimilarity('abcde', 'ace'), 6 / 8);
});
