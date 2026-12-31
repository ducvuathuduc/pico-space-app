import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { braggAngleDeg, planeSpacing, maxOrder } from '../src/core/braggDiffraction.js';
test('braggDiffraction', () => {
// Cu K-alpha 0.154 nm on 0.200 nm planes.
approx(braggAngleDeg(1,0.154,0.2),22.64,0.01);
approx(planeSpacing(1,0.154,braggAngleDeg(1,0.154,0.2)),0.2,1e-12);
assert.equal(maxOrder(0.154,0.2),2);
});
