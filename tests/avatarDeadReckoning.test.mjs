import test from 'node:test'; import assert from 'node:assert/strict';
import { predictAvatarPosition, needsCorrection } from '../src/core/avatarDeadReckoning.js';
test('avatarDeadReckoning extrapolates with a drift cap', () => {
  assert.deepEqual(predictAvatarPosition([0,0,0],[2,0,-1],0.1),[0.2,0,-0.1]);
  assert.deepEqual(predictAvatarPosition([0,0,0],[2,0,0],5),[0.5,0,0]); // capped at 0.25s
  assert.equal(needsCorrection([0,0,0],[0.1,0,0]),false);
  assert.equal(needsCorrection([0,0,0],[0.5,0,0]),true);
});
