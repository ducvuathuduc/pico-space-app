import test from 'node:test'; import assert from 'node:assert/strict';
import {dynamicPressure,speedFromPressureDiff,pressureAtSpeed} from '../src/core/bernoulli.js';
test('bernoulli',()=>{assert.equal(dynamicPressure(1000,2),2000);assert.equal(speedFromPressureDiff(2000,1000),2);assert.equal(pressureAtSpeed(101325,1.225,0,0),101325);assert.ok(pressureAtSpeed(101325,1.225,0,10)<101325);});
