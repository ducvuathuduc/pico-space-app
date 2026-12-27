import test from 'node:test'; import assert from 'node:assert/strict';
import { glideRangeM, sinkRateMs, glideTimeSec, glideAngleDeg } from '../src/core/glideRatio.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('glideRatio', () => {
  assert.equal(glideRangeM(1000, 10), 10000);
  approx(sinkRateMs(25, 10), 2.5, 1e-9);
  approx(glideTimeSec(1000, 25, 10), 400, 1e-9);
  approx(glideAngleDeg(10), 5.71, 0.01);
  assert.ok(glideAngleDeg(40) < glideAngleDeg(10));
});
