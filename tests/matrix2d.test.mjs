import test from 'node:test'; import assert from 'node:assert/strict';
import {identity2d,multiply2d,apply2d,determinant2d,invert2d,rotation2d} from '../src/core/matrix2d.js';
test('matrix2d',()=>{assert.deepEqual(apply2d(identity2d(),3,4),{x:3,y:4});
const m=multiply2d([1,0,0,1,10,20],[2,0,0,2,0,0]);assert.deepEqual(apply2d(m,1,1),{x:12,y:22});
assert.equal(determinant2d([2,0,0,3,0,0]),6);
const p=apply2d(invert2d(m),12,22);assert.ok(Math.abs(p.x-1)<1e-9&&Math.abs(p.y-1)<1e-9);
const r=apply2d(rotation2d(Math.PI/2),1,0);assert.ok(Math.abs(r.x)<1e-9&&Math.abs(r.y-1)<1e-9);});
