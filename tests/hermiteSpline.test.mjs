import test from 'node:test'; import assert from 'node:assert/strict';
import {hermiteValue,hermiteDerivative} from '../src/core/hermiteSpline.js';
test('hermiteSpline',()=>{assert.equal(hermiteValue(0,0,1,0,0.5),0.5);
assert.equal(hermiteValue(0,0,1,0,0),0);assert.equal(hermiteValue(0,0,1,0,1),1);
assert.equal(hermiteDerivative(0,0,1,0,0.5),1.5);});
