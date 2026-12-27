import test from 'node:test'; import assert from 'node:assert/strict';
import { eulerCriticalLoadN, slendernessRatio, criticalStressPa, radiusOfGyrationM } from '../src/core/columnBuckling.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('columnBuckling', () => {
  approx(eulerCriticalLoadN(1, 3, 200e9, 8e-6), 1.754e6, 1000);
  approx(slendernessRatio(1, 3, 0.05), 60, 1e-9);
  approx(criticalStressPa(1.754e6, 0.01), 175.4e6, 1e5);
  approx(radiusOfGyrationM(8e-6, 0.0032), 0.05, 1e-9);
  assert.ok(eulerCriticalLoadN(0.5, 3, 200e9, 8e-6) > eulerCriticalLoadN(1, 3, 200e9, 8e-6) * 3.9);
});
