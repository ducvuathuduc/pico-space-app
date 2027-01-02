import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { thinFilmOpticalPath, thinFilmOrder, minThicknessConstructive } from '../src/core/thinFilmInterference.js';
test('thinFilmInterference', () => {
approx(thinFilmOpticalPath(1.5,200),600,1e-9);
approx(thinFilmOrder(1.5,200,600),1,1e-9);
approx(minThicknessConstructive(1.5,600),200,1e-9);
});
