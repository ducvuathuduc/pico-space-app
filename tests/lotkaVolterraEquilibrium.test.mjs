import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { lvPreyEquilibrium, lvPredatorEquilibrium } from '../src/core/lotkaVolterraEquilibrium.js';
test('lotkaVolterraEquilibrium', () => {
approx(lvPreyEquilibrium(0.4,0.02,0.1),200.0,1e-9);
approx(lvPredatorEquilibrium(1.1,0.02),55,1e-9);
});
