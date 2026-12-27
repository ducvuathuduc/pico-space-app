import test from 'node:test'; import assert from 'node:assert/strict';
import { speedOfSound, machNumber, speedFromMach, machRegime } from '../src/core/soundSpeedMach.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('soundSpeedMach', () => {
  approx(speedOfSound(20), 343.4, 0.1);
  approx(machNumber(343.42, 20), 1, 0.01);
  approx(speedFromMach(2, 20), 686.8, 0.5);
  assert.equal(machRegime(0.5), 'subsonic');
  assert.equal(machRegime(1), 'transonic');
  assert.equal(machRegime(2), 'supersonic');
  assert.equal(machRegime(6), 'hypersonic');
});
