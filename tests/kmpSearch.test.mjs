import test from 'node:test'; import assert from 'node:assert/strict';
import { prefixFunction, kmpSearchAll } from '../src/core/kmpSearch.js';
test('kmpSearch', () => {
assert.deepEqual(prefixFunction('ababaca'),[0,0,1,2,3,0,1]);
assert.deepEqual(kmpSearchAll('aaaa','aa'),[0,1,2]);
assert.deepEqual(kmpSearchAll('hello world','o'),[4,7]);
assert.deepEqual(kmpSearchAll('abc',''),[]);
assert.deepEqual(kmpSearchAll('abc','d'),[]);
});
