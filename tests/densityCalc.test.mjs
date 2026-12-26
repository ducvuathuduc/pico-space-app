import test from 'node:test'; import assert from 'node:assert/strict';
import {density,massFromDensity,volumeFromDensity,specificGravity,floatsInWater} from '../src/core/densityCalc.js';
test('densityCalc',()=>{assert.equal(density(1000,1),1000);assert.equal(massFromDensity(800,2),1600);assert.equal(volumeFromDensity(1600,800),2);assert.equal(specificGravity(800),0.8);assert.equal(floatsInWater(800),true);assert.equal(floatsInWater(1200),false);});
