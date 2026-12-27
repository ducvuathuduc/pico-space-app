import test from 'node:test'; import assert from 'node:assert/strict';
import { slopePercent, ratioDenominator, maxRiseForRun, minRunForRise, isAdaCompliant } from '../src/core/rampSlope.js';
const approx = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('rampSlope', () => {
  approx(slopePercent(100, 1200), 8.333);
  approx(ratioDenominator(100, 1200), 12);
  approx(maxRiseForRun(6000), 500);
  approx(minRunForRise(450), 5400);
  assert.equal(isAdaCompliant(100, 1200), true);
  assert.equal(isAdaCompliant(100, 800), false);
});
