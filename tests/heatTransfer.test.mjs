import test from 'node:test'; import assert from 'node:assert/strict';
import {sensibleHeat,conductionRate,heatingTime} from '../src/core/heatTransfer.js';
test('heatTransfer',()=>{assert.equal(sensibleHeat(1,4186,10),41860);assert.equal(conductionRate(0.5,10,20,0.1),1000);assert.equal(heatingTime(41860,1000),41.86);});
