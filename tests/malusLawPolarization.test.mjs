import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { malusIntensity, unpolarizedThroughPolarizer, angleFromIntensityRatioDeg } from '../src/core/malusLawPolarization.js';
test('malusLawPolarization', () => {
approx(malusIntensity(100,60),25,1e-9);
approx(malusIntensity(100,0),100,1e-9);
approx(unpolarizedThroughPolarizer(100),50,1e-9);
approx(angleFromIntensityRatioDeg(0.25),60,1e-9);
});
