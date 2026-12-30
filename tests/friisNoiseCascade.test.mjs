import test from 'node:test'; import assert from 'node:assert/strict';
import { friisNoiseFactor, noiseFigureDb, dbToLinear } from '../src/core/friisNoiseCascade.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('friisNoiseCascade', () => {
approx(friisNoiseFactor([{noiseFactor:2,gain:10}]),2);
// F = 2 + (4-1)/10 = 2.3
approx(friisNoiseFactor([{noiseFactor:2,gain:10},{noiseFactor:4,gain:5}]),2.3);
approx(noiseFigureDb(2),3.0103,0.001);
approx(dbToLinear(10),10);
});
