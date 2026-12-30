import test from 'node:test'; import assert from 'node:assert/strict';
import { peukertHours, effectiveAh } from '../src/core/peukertBattery.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('peukertBattery', () => {
// 100 Ah at 20 h rate drawn at rated 5 A lasts 20 h for any k.
approx(peukertHours(100,20,5,1.2),20,1e-9);
// At 10 A with k=1.2: 20*(100/200)^1.2 = 8.71 h, effective 87.1 Ah.
approx(peukertHours(100,20,10,1.2),8.706,0.01);
approx(effectiveAh(100,20,10,1.2),87.06,0.1);
approx(peukertHours(100,20,10,1),10,1e-9);
});
