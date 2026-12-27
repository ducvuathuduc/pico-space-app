import test from 'node:test'; import assert from 'node:assert/strict';
import { quarterMs, eighthMs, dottedEighthMs, tripletEighthMs, barMs, bpmFromQuarterMs } from '../src/core/tempoDelay.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('tempoDelay', () => {
  approx(quarterMs(120), 500, 1e-9);
  approx(eighthMs(120), 250, 1e-9);
  approx(dottedEighthMs(120), 375, 1e-9);
  approx(tripletEighthMs(120), 166.67, 0.01);
  approx(barMs(120), 2000, 1e-9);
  approx(bpmFromQuarterMs(500), 120, 1e-9);
});
