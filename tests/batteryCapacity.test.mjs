import test from 'node:test'; import assert from 'node:assert/strict';
import {wattHours,runtimeHours,cRate,chargeTimeHours} from '../src/core/batteryCapacity.js';
test('batteryCapacity',()=>{assert.equal(wattHours(12,100),1200);assert.equal(runtimeHours(1200,100),12);assert.equal(cRate(50,100),0.5);assert.ok(Math.abs(chargeTimeHours(100,10,1)-10)<1e-12);});
