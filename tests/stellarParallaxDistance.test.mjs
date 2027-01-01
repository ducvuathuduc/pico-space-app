import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { parallaxDistancePc, parsecsToLightYears, parallaxDistanceFromMas, distanceModulusMag } from '../src/core/stellarParallaxDistance.js';
test('stellarParallaxDistance', () => {
approx(parallaxDistancePc(0.1),10,1e-9);
approx(parallaxDistanceFromMas(100),10,1e-9);
approx(parsecsToLightYears(10),32.6156,1e-3);
approx(distanceModulusMag(100),5,1e-9);
});
