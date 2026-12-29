import test from 'node:test'; import assert from 'node:assert/strict';
import { fletcher16, fletcher16CheckBytes } from '../src/core/fletcherChecksum.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('fletcherChecksum', () => {
assert.equal(fletcher16(''), 0);
assert.equal(fletcher16('abcde'), fletcher16([97, 98, 99, 100, 101]));
assert.notEqual(fletcher16('abcde'), fletcher16('abcdf'));
const data = [1, 2, 3, 4, 5, 250];
assert.equal(fletcher16([...data, ...fletcher16CheckBytes(data)]), 0);
});
