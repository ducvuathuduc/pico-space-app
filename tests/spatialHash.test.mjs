import test from 'node:test';import assert from 'node:assert/strict';
import {createSpatialHash} from '../src/core/spatialHash.js';
test('radius query finds only nearby ids',()=>{
 const h=createSpatialHash(4);h.insert('a',0,0);h.insert('b',3,0);h.insert('c',20,20);
 assert.deepEqual(h.queryRadius(0,0,3.5),['a','b']);
 assert.deepEqual(h.queryRadius(0,0,1),['a']);assert.deepEqual(h.queryRadius(-9,-9,2),[]);});
