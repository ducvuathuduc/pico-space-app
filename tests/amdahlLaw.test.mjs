import test from 'node:test'; import assert from 'node:assert/strict';
import { speedup, maxSpeedup, efficiency, parallelFractionForSpeedup } from '../src/core/amdahlLaw.js';
const approx = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('amdahlLaw', () => {
  approx(speedup(0.9, 10), 5.263);
  approx(maxSpeedup(0.9), 10);
  approx(efficiency(5.263, 10), 0.526);
  approx(parallelFractionForSpeedup(5, 10), 0.889);
  approx(speedup(1, 8), 8);
  approx(speedup(0, 8), 1);
});
