import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { quarterBridgeRatio, halfBridgeRatio, fullBridgeRatio, strainFromQuarterBridgeRatio } from '../src/core/wheatstoneBridgeStrain.js';
test('wheatstoneBridgeStrain', () => {
approx(quarterBridgeRatio(2,0.001),4.995e-4,1e-7);
approx(halfBridgeRatio(2,0.001),0.001,1e-12);
approx(fullBridgeRatio(2,0.001),0.002,1e-12);
approx(strainFromQuarterBridgeRatio(0.0004995005,2),0.001,1e-7);
});
