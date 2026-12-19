import test from 'node:test'; import assert from 'node:assert/strict';
import { estimateDrift, recommendedDeadzone } from '../src/core/controllerDrift.js';
test('mean drift and deadzone', () => {
  const d = estimateDrift([{x:0.1,y:0},{x:0.1,y:0.2}]);
  assert.deepEqual(d, { x: 0.1, y: 0.1, magnitude: 0.1414 });
  assert.equal(recommendedDeadzone(d), 0.1714);
  assert.deepEqual(estimateDrift([]), { x: 0, y: 0, magnitude: 0 });
});
