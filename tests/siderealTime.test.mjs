import test from 'node:test'; import assert from 'node:assert/strict';
import { gmstDegrees, localSiderealDegrees, siderealDegreesToHours } from '../src/core/siderealTime.js';
const approx=(a,b,e=0.01)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('siderealTime', () => {
// J2000.0 epoch GMST is about 280.46 degrees (18h41m).
approx(gmstDegrees(Date.UTC(2000,0,1,12)),280.4606,0.01);
approx(siderealDegreesToHours(280.4606),18.697,0.01);
const g=gmstDegrees(Date.UTC(2026,0,1));
approx(localSiderealDegrees(Date.UTC(2026,0,1),15),(g+15)%360,1e-9);
assert.ok(g>=0&&g<360);
});
