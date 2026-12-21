import test from 'node:test'; import assert from 'node:assert/strict';
import { fitRect } from '../src/core/aspectFit.js';
test('aspectFit letterboxes contain and crops cover', () => {
  assert.deepEqual(fitRect(400, 200, 100, 100), {width:100, height:50, scale:0.25, x:0, y:25});
  const cover = fitRect(400, 200, 100, 100, 'cover');
  assert.equal(cover.width, 200); assert.equal(cover.height, 100); assert.equal(cover.x, -50);
  assert.throws(() => fitRect(0, 200, 100, 100), RangeError);
  assert.throws(() => fitRect(400, 200, 100, 100, 'stretch'), RangeError);
});
