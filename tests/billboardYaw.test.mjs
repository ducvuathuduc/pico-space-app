import test from 'node:test'; import assert from 'node:assert/strict';
import { yawToFace, pitchToFace, shortestYawDelta } from '../src/core/billboardYaw.js';
const close = (a,b) => assert.ok(Math.abs(a-b) < 1e-9, `${a} != ${b}`);
test('billboardYaw faces the visitor without flipping', () => {
  close(yawToFace({x:0,z:0}, {x:0,z:5}), 0);
  close(yawToFace({x:0,z:0}, {x:5,z:0}), Math.PI/2);
  close(pitchToFace({x:0,y:0,z:0}, {x:0,y:1,z:1}), Math.PI/4);
  close(pitchToFace({x:0,y:0,z:0}, {x:0,y:10,z:0.1}), Math.PI/3);
  close(shortestYawDelta(Math.PI - 0.1, -Math.PI + 0.1), 0.2);
});
