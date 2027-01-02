import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { speciesArea, speciesAreaRatio } from '../src/core/speciesAreaRelationship.js';
test('speciesAreaRelationship', () => {
approx(speciesArea(10,100,0.25),31.622776601683796,1e-9);
approx(speciesAreaRatio(100,200,0.25),1.189207115002721,1e-9);
});
