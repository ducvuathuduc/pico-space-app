import test from 'node:test'; import assert from 'node:assert/strict';
import {bmi,bmiCategory,healthyWeightRange} from '../src/core/bmiCalc.js';
test('bmiCalc',()=>{assert.equal(Math.round(bmi(70,1.75)*10)/10,22.9);assert.equal(bmiCategory(22.9),'healthy');assert.equal(bmiCategory(31),'obese');assert.deepEqual(healthyWeightRange(2).map(Math.round),[74,100]);});
