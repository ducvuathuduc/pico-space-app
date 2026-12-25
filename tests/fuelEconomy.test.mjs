import test from 'node:test'; import assert from 'node:assert/strict';
import {lPer100Km,mpgToL100,tripFuelCost} from '../src/core/fuelEconomy.js';
test('fuelEconomy',()=>{assert.equal(lPer100Km(40,500),8);assert.ok(Math.abs(mpgToL100(29.4)-8)<0.01);assert.equal(tripFuelCost(500,8,25000),1000000);});
