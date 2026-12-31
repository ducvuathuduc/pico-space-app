import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { fluxFromEnclosedCharge, enclosedChargeFromFlux, fluxThroughArea, EPSILON0 } from '../src/core/gaussLawFlux.js';
test('gaussLawFlux', () => {
approx(fluxFromEnclosedCharge(EPSILON0),1,1e-12);
approx(enclosedChargeFromFlux(fluxFromEnclosedCharge(3e-9)),3e-9,1e-21);
approx(fluxThroughArea(100,2,60),100,1e-9);
approx(fluxThroughArea(100,2,90),0,1e-9);
});
