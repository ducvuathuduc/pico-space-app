import test from 'node:test'; import assert from 'node:assert/strict';
import {catmullRomPoint,catmullRomTangent} from '../src/core/catmullRom.js';
test('catmullRom',()=>{const p=[{x:0,y:0},{x:1,y:1},{x:2,y:1},{x:3,y:0}];
assert.deepEqual(catmullRomPoint(...p,0),{x:1,y:1});
assert.deepEqual(catmullRomPoint(...p,1),{x:2,y:1});
assert.equal(catmullRomTangent(...p,0.5).x,1);});
