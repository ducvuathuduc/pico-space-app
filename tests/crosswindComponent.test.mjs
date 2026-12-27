import test from 'node:test'; import assert from 'node:assert/strict';
import { windComponents, crosswindKt, headwindKt } from '../src/core/crosswindComponent.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('crosswindComponent', () => {
  approx(crosswindKt(20, 120, 90), 10, 0.01);
  approx(headwindKt(20, 120, 90), 17.32, 0.01);
  approx(crosswindKt(20, 180, 90), 20, 0.01);
  approx(headwindKt(20, 270, 90), -20, 0.01);
  const c = windComponents(10, 90, 90);
  approx(c.crosswindKt, 0, 1e-9); approx(c.headwindKt, 10, 1e-9);
});
