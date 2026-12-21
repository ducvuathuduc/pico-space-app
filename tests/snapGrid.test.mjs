import test from 'node:test'; import assert from 'node:assert/strict';
import { snapValue, snapPosition, snapAngleDeg } from '../src/core/snapGrid.js';
test('snapGrid rounds to grid, normalises angles to [0,360)', () => {
  assert.equal(snapValue(1.24,0.5),1);
  assert.equal(snapValue(1.26,0.5),1.5);
  assert.deepEqual(snapPosition([0.24,1.26,-0.26],0.5),[0,1.5,-0.5]);
  assert.equal(snapAngleDeg(44,15),45);
  assert.equal(snapAngleDeg(359,15),0);
  assert.equal(snapAngleDeg(-10,15),345);
  assert.throws(()=>snapValue(1,0),RangeError);
});
