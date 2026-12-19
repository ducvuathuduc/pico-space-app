import test from 'node:test'; import assert from 'node:assert/strict';
import { maskOf, collides } from '../src/core/collisionLayers.js';
test('mask overlap decides collision', () => {
  assert.equal(maskOf('exhibit', 'ui'), 5);
  assert.equal(collides(maskOf('visitor'), maskOf('exhibit', 'visitor')), true);
  assert.equal(collides(maskOf('ui'), maskOf('guardian')), false);
});
