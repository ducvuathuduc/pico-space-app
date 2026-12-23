import test from 'node:test'; import assert from 'node:assert/strict';
import {quadraticPoint,quadraticTangent,quadraticLength} from '../src/core/quadraticBezier.js';
test('quadraticBezier',()=>{const a={x:0,y:0},b={x:1,y:2},c={x:2,y:0};
assert.deepEqual(quadraticPoint(a,b,c,0.5),{x:1,y:1});
assert.deepEqual(quadraticTangent(a,b,c,0.5),{x:2,y:0});
assert.ok(quadraticLength(a,b,c)>2&&quadraticLength(a,b,c)<3);});
