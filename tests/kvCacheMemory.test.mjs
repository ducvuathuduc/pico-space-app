import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { kvCacheBytes, kvCacheGiB } from '../src/core/kvCacheMemory.js';
test('kvCacheMemory', () => {
approx(kvCacheBytes(32,32,128,4096,1),2147483648,1e-9);
approx(kvCacheGiB(32,32,128,4096,1),2.0,1e-9);
});
