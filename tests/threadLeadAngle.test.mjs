import test from 'node:test'; import assert from 'node:assert/strict';
import { threadLeadMm, leadAngleDeg, squareThreadEfficiency } from '../src/core/threadLeadAngle.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('threadLeadAngle', () => {
approx(threadLeadMm(2,3),6);
approx(leadAngleDeg(Math.PI*10,10,1),45,1e-9); // lead = pi*d -> 45 deg
assert.ok(leadAngleDeg(2,10,2)>leadAngleDeg(2,10,1));
assert.ok(squareThreadEfficiency(10,0.1)>0&&squareThreadEfficiency(10,0.1)<1);
approx(squareThreadEfficiency(10,0),1,1e-9);
});
