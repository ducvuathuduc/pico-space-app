import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { capstanTensionRatio, holdingForceN, wrapAngleNeededRad, wrapTurnsNeeded } from '../src/core/capstanBeltFriction.js';
test('capstanBeltFriction', () => {
approx(capstanTensionRatio(0.3,Math.PI),2.56633,1e-4);
approx(holdingForceN(1000,0.3,Math.PI),389.66,0.05);
approx(wrapAngleNeededRad(10,0.3),7.67528,1e-4);
approx(wrapTurnsNeeded(10,0.3),1.2217,1e-3);
});
