import test from 'node:test'; import assert from 'node:assert/strict';
import {quantile,median,iqr,percentileRank} from '../src/core/quantile.js';
test('quantile',()=>{assert.equal(median([1,2,3,4]),2.5);assert.equal(quantile([1,2,3,4],0.25),1.75);
assert.equal(quantile([10,20,30],0),10);assert.equal(quantile([10,20,30],1),30);
assert.equal(iqr([1,2,3,4]),1.5);assert.equal(percentileRank([1,2,3,4],3),62.5);});
