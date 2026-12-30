import test from 'node:test'; import assert from 'node:assert/strict';
import { orificeFlowM3s, torricelliVelocityMs, circleAreaM2 } from '../src/core/orificeFlow.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('orificeFlow', () => {
approx(torricelliVelocityMs(5),9.903,0.01);
approx(circleAreaM2(0.1),0.007854,1e-6);
// Cd=1, A=0.01, dP=5000 Pa, rho=1000 -> Q=0.01*sqrt(10)
approx(orificeFlowM3s(1,0.01,5000),0.031623,1e-6);
assert.ok(orificeFlowM3s(0.6,0.01,5000)<orificeFlowM3s(1,0.01,5000));
});
