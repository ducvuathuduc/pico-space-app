import test from 'node:test'; import assert from 'node:assert/strict';
import { sectorAt, sectorCenterAngle, stickAngle } from '../src/core/radialMenu.js';
test('radialMenu maps stick angle to a sector with deadzone', () => {
  assert.equal(sectorAt(0, 0.9, 4), 0);
  assert.equal(sectorAt(Math.PI/2, 0.9, 4), 1);
  assert.equal(sectorAt(Math.PI, 0.9, 4), 2);
  assert.equal(sectorAt(-Math.PI/2, 0.9, 4), 3);
  assert.equal(sectorAt(0, 0.1, 4), -1);
  assert.equal(sectorAt(sectorCenterAngle(3, 8), 1, 8), 3);
  assert.ok(Math.abs(stickAngle(0, 1) - Math.PI/2) < 1e-9);
  assert.throws(() => sectorAt(0, 1, 1), RangeError);
});
