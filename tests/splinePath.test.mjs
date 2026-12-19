import test from 'node:test'; import assert from 'node:assert/strict';
import { catmullRom } from '../src/core/splinePath.js';
test('passes through inner points', () => {
  const p = [{x:0,y:0,z:0},{x:1,y:0,z:0},{x:2,y:0,z:0},{x:3,y:0,z:0}];
  assert.equal(catmullRom(...p, 0).x, 1);
  assert.equal(catmullRom(...p, 1).x, 2);
  assert.equal(catmullRom(...p, 0.5).x, 1.5);
});
