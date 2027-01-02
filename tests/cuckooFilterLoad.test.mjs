import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { cuckooLoadFactor, cuckooBitsPerItem } from '../src/core/cuckooFilterLoad.js';
test('cuckooFilterLoad', () => {
approx(cuckooLoadFactor(900,250,4),0.9,1e-9);
approx(cuckooBitsPerItem(12,0.95),12.631578947368421,1e-9);
});
