import test from 'node:test'; import assert from 'node:assert/strict';
import {simpleExponentialSmoothing,holtForecast} from '../src/core/exponentialSmoothing.js';
test('exponentialSmoothing',()=>{assert.deepEqual(simpleExponentialSmoothing([10,20,30],0.5),[10,15,22.5]);
assert.deepEqual(simpleExponentialSmoothing([5,5,5],0.3),[5,5,5]);
const f=holtForecast([10,12,14,16],0.8,0.5,2);
assert.ok(Math.abs(f[0]-18)<0.5);assert.ok(f[1]>f[0]);});
