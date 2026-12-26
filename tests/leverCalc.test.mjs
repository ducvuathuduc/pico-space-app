import test from 'node:test'; import assert from 'node:assert/strict';
import {leverEffort,leverTorque,leverClass} from '../src/core/leverCalc.js';
test('leverCalc',()=>{assert.equal(leverEffort(100,0.5,2),25);assert.equal(leverTorque(50,2),100);assert.equal(leverClass(1,0,2),1);assert.equal(leverClass(0,1,2),2);assert.equal(leverClass(0,2,1),3);});
