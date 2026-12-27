import test from 'node:test'; import assert from 'node:assert/strict';
import { coolingBtu, btuToTons, btuToKw, adjustedBtu } from '../src/core/hvacLoad.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('hvacLoad', () => {
  assert.equal(coolingBtu(1000), 20000);
  approx(btuToTons(24000), 2, 1e-9);
  approx(btuToKw(3412.14), 1, 0.001);
  assert.equal(adjustedBtu(1000, 4, 1), 22400);
  assert.equal(adjustedBtu(1000), 20000);
});
