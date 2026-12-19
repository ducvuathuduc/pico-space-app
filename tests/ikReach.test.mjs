import test from 'node:test'; import assert from 'node:assert/strict';
import { clampReach } from '../src/core/ikReach.js';
test('reachable passes, far target pulled in', () => {
  assert.equal(clampReach({x:0,y:0,z:0},{x:0.3,y:0,z:0},0.6).clamped, false);
  assert.deepEqual(clampReach({x:0,y:0,z:0},{x:2,y:0,z:0},0.6), {x:0.6,y:0,z:0,clamped:true});
});
