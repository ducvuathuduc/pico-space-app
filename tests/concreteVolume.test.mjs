import test from 'node:test'; import assert from 'node:assert/strict';
import { slabVolumeM3, dryVolumeM3, bagsNeeded, mixFractions } from '../src/core/concreteVolume.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('concreteVolume', () => {
  approx(slabVolumeM3(5, 4, 0.1), 2);
  approx(dryVolumeM3(2), 3.08);
  assert.equal(bagsNeeded(2, 0.011), 182);
  const f = mixFractions(1, 2, 4);
  approx(f.cement, 1 / 7);
  approx(f.sand + f.aggregate + f.cement, 1);
  assert.throws(() => bagsNeeded(1, 0), RangeError);
});
