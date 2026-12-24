import test from 'node:test'; import assert from 'node:assert/strict';
import {littleLaw,maxArrivalRate} from '../src/core/littleLaw.js';
test('littleLaw',()=>{assert.deepEqual(littleLaw({lambda:120,W:0.5}),{L:60,lambda:120,W:0.5});
assert.equal(littleLaw({L:60,W:0.5}).lambda,120);
assert.equal(littleLaw({L:60,lambda:120}).W,0.5);
assert.throws(()=>littleLaw({L:1}),RangeError);
assert.equal(maxArrivalRate(60,30),120);});
