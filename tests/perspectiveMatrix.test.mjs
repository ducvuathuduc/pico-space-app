import test from 'node:test'; import assert from 'node:assert/strict';
import {perspectiveMatrix,horizontalFov,frustumHeightAt} from '../src/core/perspectiveMatrix.js';
test('perspectiveMatrix',()=>{const m=perspectiveMatrix(Math.PI/2,1,0.1,100);
assert.ok(Math.abs(m[0]-1)<1e-12);assert.ok(Math.abs(m[5]-1)<1e-12);assert.equal(m[11],-1);
assert.ok(Math.abs(horizontalFov(Math.PI/2,1)-Math.PI/2)<1e-12);
assert.ok(Math.abs(frustumHeightAt(Math.PI/2,10)-20)<1e-9);
assert.throws(()=>perspectiveMatrix(1,1,10,1),RangeError);});
