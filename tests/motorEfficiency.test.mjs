import test from 'node:test'; import assert from 'node:assert/strict';
import { efficiency, shaftPowerW, torqueFromPowerNm, threePhaseInputW, slip } from '../src/core/motorEfficiency.js';
const approx = (a, b, e = 0.1) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('motorEfficiency', () => {
  approx(efficiency(750, 1000), 0.75, 1e-9);
  approx(shaftPowerW(10, 1500), 1570.8);
  approx(torqueFromPowerNm(1570.8, 1500), 10, 0.01);
  approx(threePhaseInputW(400, 10, 0.85), 5889, 1);
  approx(slip(1500, 1440), 0.04, 1e-9);
});
