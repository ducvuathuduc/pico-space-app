import test from 'node:test'; import assert from 'node:assert/strict';
import {mixingTemperature,heatCapacity,tempRise} from '../src/core/calorimetry.js';
test('calorimetry',()=>{assert.equal(mixingTemperature(1,4186,80,1,4186,20),50);assert.equal(mixingTemperature(2,100,90,1,100,30),70);assert.equal(heatCapacity(2,500),1000);assert.equal(tempRise(10000,1,1000),10);});
