import test from 'node:test'; import assert from 'node:assert/strict';
import { maxDrawdown, currentDrawdown, recoveryGain } from '../src/core/maxDrawdown.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('maxDrawdown', () => {
  approx(maxDrawdown([100, 120, 90, 110]), 0.25, 1e-9);
  approx(maxDrawdown([1, 2, 3, 4]), 0, 1e-9);
  approx(currentDrawdown([100, 120, 90]), 0.25, 1e-9);
  approx(recoveryGain(0.25), 0.3333, 0.001);
  approx(recoveryGain(0.5), 1, 1e-9);
});
