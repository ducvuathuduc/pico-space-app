import test from 'node:test'; import assert from 'node:assert/strict';
import {rayBox} from '../src/core/rayBox.js';
test('rayBox',()=>{assert.deepEqual(rayBox({x:-5,y:0,z:0},{x:1,y:0,z:0},{x:-1,y:-1,z:-1},{x:1,y:1,z:1}),[4,6]);
assert.equal(rayBox({x:-5,y:5,z:0},{x:1,y:0,z:0},{x:-1,y:-1,z:-1},{x:1,y:1,z:1}),null);});
