import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { recessionVelocityKmS, hubbleDistanceMpc, redshiftApprox, hubbleTimeGyr } from '../src/core/hubbleLawDistance.js';
test('hubbleLawDistance', () => {
approx(recessionVelocityKmS(100),7000,1e-9);
approx(hubbleDistanceMpc(14000),200,1e-9);
approx(redshiftApprox(7000),0.023349,1e-5);
approx(hubbleTimeGyr(70),13.968,0.01);
});
