import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { anionGap, albuminCorrectedGap } from '../src/core/anionGap.js';
test('anionGap', () => {
approx(anionGap(140,105,24),11,1e-12);
approx(albuminCorrectedGap(140,105,24,2.0),16,1e-12);
approx(albuminCorrectedGap(140,105,24,4.0),11,1e-12);
});
