import test from 'node:test'; import assert from 'node:assert/strict';
import { riserCount, actualRiserMm, treadFromBlondelMm, isComfortableStair } from '../src/core/stairCalc.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('stairCalc', () => {
  assert.equal(riserCount(2800), 15);
  approx(actualRiserMm(2800, 15), 186.67);
  approx(treadFromBlondelMm(186.67), 256.67);
  assert.equal(isComfortableStair(175, 280), true);
  assert.equal(isComfortableStair(220, 200), false);
  assert.throws(() => riserCount(0), RangeError);
});
