import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { imageDistance, magnification, focalLengthFromDistances } from '../src/core/mirrorEquation.js';
test('mirrorEquation', () => {
approx(imageDistance(10,30),15,1e-12);
approx(magnification(10,30),-0.5,1e-12);
approx(focalLengthFromDistances(30,15),10,1e-12);
approx(imageDistance(10,20),20,1e-12);
});
