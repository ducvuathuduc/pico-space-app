import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { meanArterialPressure, pulsePressure, isHypotensiveMap } from '../src/core/meanArterialPressure.js';
test('meanArterialPressure', () => {
approx(meanArterialPressure(120,80),93.33,0.01);
approx(pulsePressure(120,80),40,1e-12);
assert.equal(isHypotensiveMap(90,50),true);
assert.equal(isHypotensiveMap(120,80),false);
});
