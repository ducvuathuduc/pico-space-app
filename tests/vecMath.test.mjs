import test from 'node:test';import assert from 'node:assert/strict';
import {add,sub,scale,dot,length,normalize,distance} from '../src/core/vecMath.js';
test('vector arithmetic',()=>{
 assert.deepEqual(add({x:1,y:2,z:3},{x:4,y:5,z:6}),{x:5,y:7,z:9});
 assert.deepEqual(sub({x:4,y:5,z:6},{x:1,y:2,z:3}),{x:3,y:3,z:3});
 assert.deepEqual(scale({x:1,y:-2,z:3},2),{x:2,y:-4,z:6});
 assert.equal(dot({x:1,y:0,z:0},{x:0,y:1,z:0}),0);
 assert.equal(length({x:3,y:4,z:0}),5);assert.equal(distance({x:0,y:0,z:0},{x:3,y:4,z:0}),5);
 assert.deepEqual(normalize({x:0,y:0,z:0}),{x:0,y:0,z:0});
 assert.ok(Math.abs(length(normalize({x:1,y:2,z:2}))-1)<1e-9);});
