import test from 'node:test'; import assert from 'node:assert/strict';
import {skewness,excessKurtosis,distributionShape} from '../src/core/skewness.js';
test('skewness',()=>{assert.ok(Math.abs(skewness([1,2,3,4,5]))<1e-12);
assert.ok(skewness([1,1,1,1,10])>1);assert.ok(skewness([1,9,9,9,9])<-1);
assert.ok(Math.abs(excessKurtosis([1,2,3,4,5])+1.3)<0.01);
assert.equal(distributionShape([1,2,3,4,5]),'roughly symmetric');});
