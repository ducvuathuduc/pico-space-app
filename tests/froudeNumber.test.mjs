import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { froudeNumber, hullSpeedKnots, speedForFroude } from '../src/core/froudeNumber.js';
test('froudeNumber', () => {
approx(froudeNumber(10,25),0.639,0.001);
approx(hullSpeedKnots(36),8.04,1e-9);
approx(speedForFroude(froudeNumber(10,25),25),10,1e-12);
});
