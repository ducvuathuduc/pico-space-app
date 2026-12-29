import test from 'node:test'; import assert from 'node:assert/strict';
import { pooledSd, cohensD, effectSizeLabel } from '../src/core/cohensD.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('cohensD', () => {
approx(pooledSd([2, 4, 6], [1, 3, 5]), 2);
approx(cohensD([2, 4, 6], [1, 3, 5]), 0.5);
approx(cohensD([1, 3, 5], [2, 4, 6]), -0.5);
assert.equal(effectSizeLabel(0.1), 'negligible');
assert.equal(effectSizeLabel(0.85), 'large');
});
