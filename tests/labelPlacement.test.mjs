import test from 'node:test';import assert from 'node:assert/strict';
import {deoverlapLabels} from '../src/core/labelPlacement.js';
test('crowded labels spread, spaced labels untouched',()=>{
 assert.deepEqual(deoverlapLabels([0,0.5,1],1.2),[0,1.2,2.4]);
 assert.deepEqual(deoverlapLabels([0,3,6],1.2),[0,3,6]);
 assert.deepEqual(deoverlapLabels([],1.2),[]);});
