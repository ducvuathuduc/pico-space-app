import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { rankineKa, rankineKp, activeEarthForce } from '../src/core/rankineEarthPressure.js';
test('rankineEarthPressure', () => {
approx(rankineKa(30),0.3333333333333333,1e-9);
approx(rankineKp(30),3,1e-9);
approx(activeEarthForce(1/3,18,5),75.0,1e-9);
});
