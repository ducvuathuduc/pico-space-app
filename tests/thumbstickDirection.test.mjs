import test from 'node:test'; import assert from 'node:assert/strict';
import { thumbstickDirection } from '../src/core/thumbstickDirection.js';
test('thumbstickDirection classifies sectors and centre', () => {
  assert.equal(thumbstickDirection(0.1, 0.1).direction, 'C');
  assert.equal(thumbstickDirection(1, 0).direction, 'E');
  assert.equal(thumbstickDirection(0.7, 0.7).direction, 'NE');
  assert.equal(thumbstickDirection(0, -1).direction, 'S');
  assert.equal(thumbstickDirection(-0.7, -0.7).direction, 'SW');
  assert.equal(thumbstickDirection(3, 0).magnitude, 1);
});
