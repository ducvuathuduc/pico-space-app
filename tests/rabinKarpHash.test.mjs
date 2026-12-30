import test from 'node:test'; import assert from 'node:assert/strict';
import { rollingHash, rollHash } from '../src/core/rabinKarpHash.js';
test('rabinKarpHash', () => {
assert.equal(rollingHash(''),0);
assert.notEqual(rollingHash('abc'),rollingHash('abd'));
// Rolling 'abcd' window 'abc' -> 'bcd' matches hashing 'bcd' directly.
assert.equal(rollHash(rollingHash('abc'),'a','d',3),rollingHash('bcd'));
assert.equal(rollHash(rollingHash('hello'),'h','x',5),rollingHash('ellox'));
});
