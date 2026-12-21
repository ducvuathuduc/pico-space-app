import test from 'node:test'; import assert from 'node:assert/strict';
import { smoothTurnVelocity, turnAngleStep } from '../src/core/smoothTurn.js';
test('smoothTurnVelocity ramps toward target without overshoot', () => {
  assert.equal(smoothTurnVelocity(0,90,180,0.1),18);
  assert.equal(smoothTurnVelocity(80,90,180,0.1),90);
  assert.equal(smoothTurnVelocity(90,0,180,0.25),45);
  assert.equal(smoothTurnVelocity(0,-90,180,0.1),-18);
  assert.equal(turnAngleStep(90,0.5),45);
});
