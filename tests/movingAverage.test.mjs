import test from 'node:test'; import assert from 'node:assert/strict';
import {movingAverage,weightedMovingAverage,cumulativeAverage} from '../src/core/movingAverage.js';
test('movingAverage',()=>{assert.deepEqual(movingAverage([1,2,3,4],2),[1.5,2.5,3.5]);
assert.deepEqual(movingAverage([2,2,2],3),[2]);
assert.deepEqual(weightedMovingAverage([1,2,3],[1,2]),[5/3,8/3]);
assert.deepEqual(cumulativeAverage([2,4,6]),[2,3,4]);});
