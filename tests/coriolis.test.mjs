import test from 'node:test'; import assert from 'node:assert/strict';
import { coriolisParameter, inertialPeriodHours, deflectionDirection } from '../src/core/coriolis.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('coriolis', () => {
  approx(coriolisParameter(45), 1.031e-4, 1e-7);
  approx(coriolisParameter(0), 0, 1e-12);
  approx(coriolisParameter(-45), -1.031e-4, 1e-7);
  approx(inertialPeriodHours(45), 16.93, 0.05);
  approx(inertialPeriodHours(90), 11.97, 0.05);
  assert.equal(deflectionDirection(30), 'right');
  assert.equal(deflectionDirection(-30), 'left');
  assert.equal(deflectionDirection(0), 'none');
  assert.throws(() => inertialPeriodHours(0), RangeError);
});
