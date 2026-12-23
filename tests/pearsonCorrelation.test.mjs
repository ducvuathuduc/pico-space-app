import test from 'node:test'; import assert from 'node:assert/strict';
import {pearson,covariance} from '../src/core/pearsonCorrelation.js';
test('pearsonCorrelation',()=>{assert.ok(Math.abs(pearson([1,2,3],[2,4,6])-1)<1e-12);
assert.ok(Math.abs(pearson([1,2,3],[6,4,2])+1)<1e-12);
assert.equal(covariance([1,2,3],[1,2,3]),2/3);});
