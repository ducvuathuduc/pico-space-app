import test from 'node:test'; import assert from 'node:assert/strict';
import { fitScale, fitsRoom } from '../src/core/playAreaFit.js';
test('scales down to fit, never up', () => {
  assert.equal(fitScale(3, 4, 4), 0.5333);
  assert.equal(fitScale(1, 4, 4), 1);
  assert.equal(fitsRoom(1, 4, 4), true); assert.equal(fitsRoom(3, 4, 4), false);
});
