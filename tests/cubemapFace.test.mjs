import test from 'node:test'; import assert from 'node:assert/strict';
import { directionToCubemap } from '../src/core/cubemapFace.js';
test('cubemapFace picks the major-axis face with centred UVs', () => {
  assert.deepEqual(directionToCubemap({x:1,y:0,z:0}), {face:'+x', u:0.5, v:0.5});
  assert.deepEqual(directionToCubemap({x:0,y:-2,z:0}), {face:'-y', u:0.5, v:0.5});
  assert.equal(directionToCubemap({x:0.1,y:0.2,z:-3}).face, '-z');
  const corner = directionToCubemap({x:1,y:1,z:0});
  assert.ok(corner.u >= 0 && corner.u <= 1 && corner.v >= 0 && corner.v <= 1);
  assert.throws(() => directionToCubemap({x:0,y:0,z:0}), RangeError);
});
