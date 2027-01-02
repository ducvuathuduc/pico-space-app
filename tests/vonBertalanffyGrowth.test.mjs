import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { vonBertalanffyLength, vonBertalanffyAge } from '../src/core/vonBertalanffyGrowth.js';
test('vonBertalanffyGrowth', () => {
approx(vonBertalanffyLength(100,0.2,0,5),63.212055882855765,1e-9);
approx(vonBertalanffyAge(100,0.2,0,vonBertalanffyLength(100,0.2,0,5)),5,1e-9);
});
