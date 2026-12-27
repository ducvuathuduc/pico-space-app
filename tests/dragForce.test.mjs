import test from 'node:test'; import assert from 'node:assert/strict';
import { dragForce, dragPower, terminalVelocity } from '../src/core/dragForce.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('dragForce', () => {
  approx(dragForce(1.225, 10, 0.5, 2), 61.25, 0.01);
  approx(dragPower(1.225, 10, 0.5, 2), 612.5, 0.1);
  approx(terminalVelocity(80, 1.225, 1, 0.7), 42.8, 0.3);
  assert.ok(dragForce(1.225, 20, 0.5, 2) > 3.9 * dragForce(1.225, 10, 0.5, 2));
  assert.throws(() => dragForce(0, 10, 0.5, 2), RangeError);
});
