import test from 'node:test'; import assert from 'node:assert/strict';
import { hyperfocalMm, dofLimitsMm } from '../src/core/depthOfField.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('depthOfField', () => {
  approx(hyperfocalMm(50, 8) / 1000, 10.83, 0.05);
  const d = dofLimitsMm(50, 8, 5000);
  assert.ok(d.nearMm < 5000 && d.farMm > 5000);
  const inf = dofLimitsMm(50, 8, 20000);
  assert.equal(inf.farMm, Infinity);
  assert.ok(hyperfocalMm(50, 2) > hyperfocalMm(50, 8));
});
