import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { rrIntervalSeconds, qtcBazettMs, qtcFridericiaMs } from '../src/core/qtcBazettCorrection.js';
test('qtcBazettCorrection', () => {
approx(rrIntervalSeconds(75),0.8,1e-12);
approx(qtcBazettMs(400,1),400,1e-9);
approx(qtcBazettMs(360,0.8),402.49,0.05);
approx(qtcFridericiaMs(360,0.8),387.80,0.05);
});
