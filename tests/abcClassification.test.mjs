import test from 'node:test'; import assert from 'node:assert/strict';
import {abcClassification,classCounts} from '../src/core/abcClassification.js';
test('abcClassification',()=>{const r=abcClassification([{id:'a',revenue:80},{id:'b',revenue:15},{id:'c',revenue:5}]);
assert.equal(r[0].class,'A');assert.equal(r[1].class,'B');assert.equal(r[2].class,'C');
assert.deepEqual(classCounts(r),{A:1,B:1,C:1});
assert.ok(Math.abs(r[2].cumulativeShare-1)<1e-12);});
