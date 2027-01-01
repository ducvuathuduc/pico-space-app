import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { brewsterAngleDeg, refractionAngleAtBrewsterDeg, indexRatioFromBrewsterDeg } from '../src/core/brewsterAngle.js';
test('brewsterAngle', () => {
approx(brewsterAngleDeg(1,1.5),56.3099,1e-3);
approx(brewsterAngleDeg(1,1.33),53.06,0.05);
approx(refractionAngleAtBrewsterDeg(1,1.5),33.6901,1e-3);
approx(indexRatioFromBrewsterDeg(56.30993247),1.5,1e-6);
});
