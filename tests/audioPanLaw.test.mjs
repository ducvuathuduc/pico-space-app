import test from 'node:test'; import assert from 'node:assert/strict';
import { constantPowerPan, panFromAzimuth } from '../src/core/audioPanLaw.js';
test('audioPanLaw keeps total power constant across the field', () => {
  const centre = constantPowerPan(0);
  assert.ok(Math.abs(centre.left - Math.SQRT1_2) < 1e-12);
  assert.ok(Math.abs(centre.left ** 2 + centre.right ** 2 - 1) < 1e-12);
  assert.deepEqual(constantPowerPan(-1), { left: 1, right: 0 });
  const right = constantPowerPan(1);
  assert.ok(Math.abs(right.left) < 1e-12 && Math.abs(right.right - 1) < 1e-12);
  assert.equal(panFromAzimuth(90), 1);
  assert.equal(panFromAzimuth(0), 0);
});
