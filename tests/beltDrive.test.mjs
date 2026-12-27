import test from 'node:test'; import assert from 'node:assert/strict';
import { drivenRpm, beltLength, beltSpeedMs, torqueRatio } from '../src/core/beltDrive.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('beltDrive', () => {
  approx(drivenRpm(1450, 100, 200), 725);
  approx(beltLength(500, 200, 100), 1476.24);
  approx(beltSpeedMs(100, 1450), 7.59);
  approx(torqueRatio(100, 200), 2);
});
