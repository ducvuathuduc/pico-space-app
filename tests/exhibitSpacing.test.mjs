import test from 'node:test'; import assert from 'node:assert/strict';
import { findSpacingViolations, nearestNeighbourDistance } from '../src/core/exhibitSpacing.js';
test('exhibitSpacing flags close pairs sorted by distance', () => {
  const ex=[{id:'a',pos:[0,0,0]},{id:'b',pos:[0.5,0,0]},{id:'c',pos:[3,0,0]}];
  const v=findSpacingViolations(ex,1);
  assert.equal(v.length,1); assert.equal(v[0].a,'a'); assert.equal(v[0].b,'b');
  assert.equal(findSpacingViolations(ex,0.4).length,0);
  assert.equal(nearestNeighbourDistance(ex,'c'),2.5);
  assert.equal(nearestNeighbourDistance(ex,'nope'),null);
});
