import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { mostellerBsa, duBoisBsa } from '../src/core/bodySurfaceArea.js';
test('bodySurfaceArea', () => {
approx(mostellerBsa(170,70),1.818,0.001);
approx(duBoisBsa(170,70),1.81,0.02);
approx(mostellerBsa(180,80),2.0,1e-12);
});
