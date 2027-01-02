import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { clipScale, clippedNorm } from '../src/core/gradientClippingNorm.js';
test('gradientClippingNorm', () => {
approx(clipScale(10,1),0.1,1e-9);
approx(clippedNorm(10,1),1,1e-9);
approx(clipScale(0.5,1),1,1e-9);
});
