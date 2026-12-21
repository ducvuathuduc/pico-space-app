import test from 'node:test'; import assert from 'node:assert/strict';
import { blinkOpacity, blinkPhase, shouldMoveAt } from '../src/core/blinkTransition.js';
test('blinkTransition fades out, moves at midpoint, fades back in', () => {
  assert.equal(blinkOpacity(0),0);
  assert.equal(blinkOpacity(150),1);
  assert.equal(blinkOpacity(300),0);
  assert.equal(blinkPhase(0),'idle');
  assert.equal(blinkPhase(100),'fading-out');
  assert.equal(blinkPhase(200),'fading-in');
  assert.equal(blinkPhase(300),'done');
  assert.equal(shouldMoveAt(149),false); assert.equal(shouldMoveAt(150),true);
});
