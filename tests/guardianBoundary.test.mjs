import test from 'node:test';import assert from 'node:assert/strict';
import {boundaryState} from '../src/core/guardianBoundary.js';
test('inside, warning band, outside',()=>{
 assert.deepEqual(boundaryState(0,0),{inside:true,margin:5,warning:false});
 assert.equal(boundaryState(4.7,0).warning,true);assert.equal(boundaryState(4.7,0).inside,true);
 assert.equal(boundaryState(3,4).inside,true);assert.equal(boundaryState(6,0).inside,false);
 assert.equal(boundaryState(6,0).margin,-1);});
