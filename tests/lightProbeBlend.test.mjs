import test from 'node:test'; import assert from 'node:assert/strict';
import { blendColor } from '../src/core/lightProbeBlend.js';
test('midpoint and clamped ends', () => {
  assert.deepEqual(blendColor({r:0,g:100,b:200},{r:100,g:200,b:0},0.5), {r:50,g:150,b:100});
  assert.deepEqual(blendColor({r:0,g:0,b:0},{r:10,g:10,b:10},2), {r:10,g:10,b:10});
});
