import test from 'node:test'; import assert from 'node:assert/strict';
import {reservoirSample,mulberry32} from '../src/core/reservoirSampling.js';
test('reservoirSampling',()=>{const sample=reservoirSample([1,2,3,4,5,6,7,8,9,10],3,mulberry32(42));
assert.equal(sample.length,3);assert.ok(sample.every(v=>v>=1&&v<=10));
assert.equal(new Set(sample).size,3);
assert.deepEqual(reservoirSample([1,2],5,mulberry32(1)),[1,2]);
const r1=mulberry32(7),r2=mulberry32(7);assert.equal(r1(),r2());});
