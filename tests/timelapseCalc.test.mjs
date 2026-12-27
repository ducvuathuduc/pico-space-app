import test from 'node:test'; import assert from 'node:assert/strict';
import { framesForClip, intervalSec, clipSecFor, storageMb, speedupFactor } from '../src/core/timelapseCalc.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('timelapseCalc', () => {
  assert.equal(framesForClip(10, 30), 300);
  approx(intervalSec(3600, 10, 30), 12, 1e-9);
  approx(clipSecFor(3600, 12, 30), 10, 1e-9);
  approx(storageMb(300, 25), 7500, 1e-9);
  approx(speedupFactor(3600, 10), 360, 1e-9);
});
