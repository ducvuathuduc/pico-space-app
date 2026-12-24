import test from 'node:test'; import assert from 'node:assert/strict';
import {mean,stdDev,zScores,outliers} from '../src/core/zScore.js';
test('zScore',()=>{assert.equal(mean([1,2,3,4]),2.5);
assert.ok(Math.abs(stdDev([2,4,4,4,5,5,7,9])-2)<1e-12);
const zs=zScores([10,10,10,10,50]);assert.ok(zs[4]>1.9);
assert.deepEqual(outliers([1,1,1,1,1,1,1,100],2),[100]);
assert.deepEqual(zScores([7,7]),[0,0]);});
