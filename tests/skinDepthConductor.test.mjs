import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { skinDepthM, surfaceResistanceOhmPerSquare } from '../src/core/skinDepthConductor.js';
test('skinDepthConductor', () => {
approx(skinDepthM(1.68e-8,60),8.422e-3,1e-5);
approx(skinDepthM(1.68e-8,1e6),6.524e-5,1e-7);
approx(surfaceResistanceOhmPerSquare(1.68e-8,60),1.995e-6,1e-8);
});
