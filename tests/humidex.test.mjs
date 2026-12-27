import test from 'node:test'; import assert from 'node:assert/strict';
import { vapourPressureHpa, humidex, humidexComfort } from '../src/core/humidex.js';
const approx = (a, b, e = 0.5) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('humidex', () => {
  approx(vapourPressureHpa(25), 32.2);
  approx(humidex(30, 25), 42.3);
  assert.ok(humidex(30, 15) < humidex(30, 25));
  assert.equal(humidexComfort(25), 'comfortable');
  assert.equal(humidexComfort(35), 'caution');
  assert.equal(humidexComfort(42), 'dangerous');
  assert.equal(humidexComfort(50), 'extreme');
});
