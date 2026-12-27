import test from 'node:test'; import assert from 'node:assert/strict';
import { usableCapacity, faultTolerance, capacityEfficiency } from '../src/core/raidCapacity.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('raidCapacity', () => {
  assert.equal(usableCapacity(0, 4, 2000), 8000);
  assert.equal(usableCapacity(1, 2, 2000), 2000);
  assert.equal(usableCapacity(5, 4, 2000), 6000);
  assert.equal(usableCapacity(6, 4, 2000), 4000);
  assert.equal(usableCapacity(10, 4, 2000), 4000);
  assert.equal(faultTolerance(6), 2);
  assert.equal(faultTolerance(0), 0);
  approx(capacityEfficiency(5, 4), 0.75);
  assert.throws(() => usableCapacity(3, 4, 2000), RangeError);
});
