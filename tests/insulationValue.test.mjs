import test from 'node:test'; import assert from 'node:assert/strict';
import { rValue, totalRValue, uValue, heatFluxWm2, requiredThicknessM } from '../src/core/insulationValue.js';
const approx = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('insulationValue', () => {
  approx(rValue(0.1, 0.04), 2.5);
  approx(totalRValue([0.5, 2.5]), 3);
  approx(uValue([0.5, 2.5]), 0.333);
  approx(heatFluxWm2(1 / 3, 20), 6.667);
  approx(requiredThicknessM(2.5, 0.04), 0.1);
  assert.throws(() => rValue(0.1, 0), RangeError);
});
