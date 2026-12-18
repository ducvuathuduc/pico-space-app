import test from 'node:test';import assert from 'node:assert/strict';
import {arcPoints,landingPoint} from '../src/core/teleportArc.js';
test('arc starts at origin, gravity bends it down',()=>{
 const pts=arcPoints({x:0,y:1.6,z:0},{x:2,y:3,z:0},{steps:10,dt:0.1});
 assert.equal(pts.length,11);assert.deepEqual(pts[0],{x:0,y:1.6,z:0});
 assert.ok(pts[3].y>pts[0].y);assert.ok(landingPoint({x:0,y:0,z:0},{x:1,y:0,z:0}).y<0);
 assert.throws(()=>arcPoints({x:0,y:0,z:0},{x:0,y:0,z:0},{steps:0}),RangeError);});
