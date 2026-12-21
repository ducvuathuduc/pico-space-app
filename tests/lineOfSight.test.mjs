import test from 'node:test'; import assert from 'node:assert/strict';
import { segmentCircleDistance, hasLineOfSight, blockingObstacle } from '../src/core/lineOfSight.js';
const a = {x:0,z:0}, b = {x:10,z:0};
test('lineOfSight detects pedestals between visitor and exhibit', () => {
  assert.equal(segmentCircleDistance(a, b, {x:5,z:3}), 3);
  assert.equal(hasLineOfSight(a, b, [{x:5,z:3,r:1}]), true);
  assert.equal(hasLineOfSight(a, b, [{x:5,z:0,r:1}]), false);
  assert.equal(blockingObstacle(a, b, [{x:5,z:0,r:1}]).x, 5);
  assert.equal(blockingObstacle(a, b, []), null);
  // Obstacle behind the visitor does not block.
  assert.equal(hasLineOfSight(a, b, [{x:-5,z:0,r:1}]), true);
});
