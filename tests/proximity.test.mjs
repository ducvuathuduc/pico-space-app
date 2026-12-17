import test from 'node:test'; import assert from 'node:assert/strict';
import {distance3d,nearestExhibit,exhibitsWithin,proximityLevel} from '../src/core/proximity.js';
const pts=[{id:'a',x:0,y:0,z:0},{id:'b',x:3,y:4,z:0},{id:'c',x:1,y:0,z:0}];
test('distance, nearest and within-radius ordering',()=>{
  assert.equal(distance3d(pts[0],pts[1]),5);
  assert.equal(nearestExhibit(pts,{x:.9,y:0,z:0}).id,'c');
  assert.deepEqual(exhibitsWithin(pts,pts[0],1).map(x=>x.id),['a','c']);
  assert.throws(()=>exhibitsWithin(pts,pts[0],-1));});
test('proximity levels',()=>{assert.equal(proximityLevel(.5),'near');
  assert.equal(proximityLevel(2),'mid');assert.equal(proximityLevel(9),'far');});
