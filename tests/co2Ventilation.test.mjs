import test from 'node:test'; import assert from 'node:assert/strict';
import { steadyStateCo2, requiredAirflowLps, decayCo2 } from '../src/core/co2Ventilation.js';
test('co2Ventilation mass balance and decay', () => {
  assert.equal(steadyStateCo2({ occupants: 10, airflowLps: 50 }), 1420);
  assert.ok(Math.abs(requiredAirflowLps({ occupants: 10, targetPpm: 1000 }) - 86.2069) < 0.001);
  assert.equal(decayCo2(1420, 420, 0, 100, 600), 1420);
  assert.ok(Math.abs(decayCo2(1420, 420, 100, 100, 600) - 968.8) < 0.5);
});
