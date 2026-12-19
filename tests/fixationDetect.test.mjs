import test from 'node:test'; import assert from 'node:assert/strict';
import { isFixation } from '../src/core/fixationDetect.js';
test('stable gaze fixates, wandering does not', () => {
  assert.equal(isFixation([{x:0,y:0,t:0},{x:0.5,y:0,t:150}]), true);
  assert.equal(isFixation([{x:0,y:0,t:0},{x:5,y:0,t:150}]), false);
  assert.equal(isFixation([{x:0,y:0,t:0},{x:0,y:0,t:50}]), false);
});
