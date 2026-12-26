import test from 'node:test'; import assert from 'node:assert/strict';
import {energyKwh,energyCost,dailyCost,monthlyKwh} from '../src/core/energyCost.js';
test('energyCost',()=>{assert.equal(energyKwh(1000,2),2);assert.equal(energyCost(2,3000),6000);assert.equal(dailyCost(100,10,3000),3000);assert.equal(monthlyKwh(100,10),30);});
