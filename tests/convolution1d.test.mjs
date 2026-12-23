import test from 'node:test'; import assert from 'node:assert/strict';
import {convolve1d,movingSum} from '../src/core/convolution1d.js';
test('convolution1d',()=>{assert.deepEqual(convolve1d([1,2,3],[1,1]),[1,3,5,3]);
assert.deepEqual(movingSum([1,2,3,4],2),[3,5,7]);});
