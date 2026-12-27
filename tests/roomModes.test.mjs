import test from 'node:test'; import assert from 'node:assert/strict';
import { axialModeHz, axialModes, schroederHz } from '../src/core/roomModes.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('roomModes', () => {
  approx(axialModeHz(5), 34.3, 0.01);
  approx(axialModeHz(5, 2), 68.6, 0.01);
  assert.equal(axialModes(5, 3).length, 3);
  approx(schroederHz(0.5, 50), 200, 0.01);
  assert.ok(axialModeHz(3) > axialModeHz(6));
});
