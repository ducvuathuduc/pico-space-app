import test from 'node:test'; import assert from 'node:assert/strict';
import {fnv1a,fnv1aHex,hashBucket} from '../src/core/fnvHash.js';
test('fnvHash',()=>{assert.equal(fnv1a(''),2166136261);assert.equal(fnv1a('a'),3826002220);
assert.equal(fnv1aHex('a'),'e40c292c');
assert.ok(hashBucket('exhibit',16)>=0&&hashBucket('exhibit',16)<16);
assert.notEqual(fnv1a('gallery'),fnv1a('garden'));});
