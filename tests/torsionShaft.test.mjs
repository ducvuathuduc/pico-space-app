import test from 'node:test'; import assert from 'node:assert/strict';
import { polarMomentSolid, polarMomentHollow, torsionShearPa, twistAngleRad } from '../src/core/torsionShaft.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('torsionShaft', () => {
const J=polarMomentSolid(0.05);
approx(J,6.136e-7,1e-9);
approx(torsionShearPa(100,0.025,J),4.074e6,5000);
assert.ok(polarMomentHollow(0.05,0.04)<J);
approx(twistAngleRad(100,1,79e9,J),100/(79e9*J),1e-12);
});
