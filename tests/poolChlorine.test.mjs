import test from 'node:test'; import assert from 'node:assert/strict';
import { chlorineDoseGrams, shockDoseGrams, chlorineStatus } from '../src/core/poolChlorine.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('poolChlorine', () => {
  approx(chlorineDoseGrams(50000, 2), 100, 1e-9);
  approx(chlorineDoseGrams(50000, 2, 0.65), 153.8, 0.1);
  approx(shockDoseGrams(50000), 500, 1e-9);
  assert.equal(chlorineStatus(0.5), 'low');
  assert.equal(chlorineStatus(2), 'ideal');
  assert.equal(chlorineStatus(8), 'shock-level');
  assert.throws(() => chlorineDoseGrams(50000, 2, 0), RangeError);
});
