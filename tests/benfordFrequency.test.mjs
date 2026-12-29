import test from 'node:test'; import assert from 'node:assert/strict';
import { benfordProbability, benfordExpectedCount, benfordDistribution } from '../src/core/benfordFrequency.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('benfordFrequency', () => {
approx(benfordProbability(1), 0.30103, 1e-5);
approx(benfordProbability(9), 0.04576, 1e-5);
approx(benfordDistribution().reduce((a, b) => a + b, 0), 1, 1e-12);
approx(benfordExpectedCount(1, 1000), 301.03, 0.01);
assert.throws(() => benfordProbability(0), RangeError);
});
