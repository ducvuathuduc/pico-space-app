import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { wavelengthNm, seriesLimitNm } from '../src/core/rydbergWavelength.js';
test('rydbergWavelength', () => {
// Balmer alpha (3->2) is the red 656 nm line; Lyman alpha (2->1) is 122 nm.
approx(wavelengthNm(2,3),656.3,1);
approx(wavelengthNm(1,2),121.6,0.5);
approx(seriesLimitNm(2),364.6,1);
});
