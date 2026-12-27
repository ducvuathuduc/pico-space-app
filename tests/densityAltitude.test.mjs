import test from 'node:test'; import assert from 'node:assert/strict';
import { isaTempC, densityAltitudeFt, performanceWarning } from '../src/core/densityAltitude.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('densityAltitude', () => {
  approx(isaTempC(0), 15, 1e-9);
  approx(isaTempC(5000), 5.1, 0.01);
  approx(densityAltitudeFt(5000, 25), 7388, 1);
  approx(densityAltitudeFt(0, 15), 0, 1e-9);
  assert.equal(performanceWarning(9000), 'high');
  assert.equal(performanceWarning(6000), 'caution');
  assert.equal(performanceWarning(1000), 'normal');
});
