import test from 'node:test'; import assert from 'node:assert/strict';
import {slope,intercept,yAt,xAt,areParallel,arePerpendicular} from '../src/core/slopeIntercept.js';
test('slopeIntercept',()=>{assert.equal(slope(0,1,2,5),2);assert.equal(intercept(2,5,2),1);assert.equal(yAt(2,1,3),7);assert.equal(xAt(2,1,7),3);assert.equal(areParallel(2,2),true);assert.equal(arePerpendicular(2,-0.5),true);});
