import test from 'node:test'; import assert from 'node:assert/strict';
import { vo2maxFromCooper, cooperDistanceFor, fitnessCategory, pacePerKmSec } from '../src/core/vo2maxCooper.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('vo2maxCooper', () => {
  approx(vo2maxFromCooper(2800), 51.3, 0.1);
  approx(cooperDistanceFor(51.3), 2800, 5);
  assert.equal(fitnessCategory(30), 'poor');
  assert.equal(fitnessCategory(45), 'good');
  assert.equal(fitnessCategory(55), 'excellent');
  approx(pacePerKmSec(2400), 300, 1e-9);
});
