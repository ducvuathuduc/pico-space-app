import test from 'node:test'; import assert from 'node:assert/strict';
import { toPolar, toCartesian, normalizeAngle, normalizeAnglePositive } from '../src/core/polarCoords.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('polarCoords', () => {
  const p = toPolar(1, 1);
  approx(p.radius, Math.SQRT2); approx(p.theta, Math.PI / 4);
  const c = toCartesian(2, Math.PI / 2);
  approx(c.x, 0); approx(c.y, 2);
  approx(normalizeAngle(3 * Math.PI), Math.PI);
  approx(normalizeAngle(-3 * Math.PI / 2), Math.PI / 2);
  approx(normalizeAnglePositive(-Math.PI / 2), 3 * Math.PI / 2);
});
