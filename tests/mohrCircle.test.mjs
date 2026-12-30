import test from 'node:test'; import assert from 'node:assert/strict';
import { principalStresses, principalAngleDeg, vonMisesPlane } from '../src/core/mohrCircle.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('mohrCircle', () => {
const p=principalStresses(80,20,30); // avg 50, R = hypot(30,30)=42.426
approx(p.sigma1,92.426,0.001); approx(p.sigma2,7.574,0.001); approx(p.tauMax,42.426,0.001);
approx(principalAngleDeg(80,20,30),22.5,1e-9);
approx(vonMisesPlane(100,0,0),100);
approx(vonMisesPlane(0,0,50),Math.sqrt(7500),1e-9);
});
