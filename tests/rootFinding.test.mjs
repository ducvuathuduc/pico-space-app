import test from 'node:test'; import assert from 'node:assert/strict';
import { bisection, newton, secant } from '../src/core/rootFinding.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('rootFinding', () => {
  approx(bisection((x) => x * x - 2, 0, 2), Math.SQRT2);
  approx(newton((x) => x * x - 2, (x) => 2 * x, 1), Math.SQRT2);
  approx(secant((x) => x * x - 2, 1, 2), Math.SQRT2);
  approx(bisection((x) => Math.cos(x) - x, 0, 1), 0.7390851332, 1e-9);
  assert.throws(() => bisection((x) => x * x + 1, -1, 1), RangeError);
});
