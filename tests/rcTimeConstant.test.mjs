import test from 'node:test'; import assert from 'node:assert/strict';
import {rcTau,chargeVoltage,dischargeVoltage,timeToChargeFraction} from '../src/core/rcTimeConstant.js';
test('rcTimeConstant',()=>{assert.equal(rcTau(1000,0.001),1);assert.ok(Math.abs(chargeVoltage(10,1,1)-6.321205588285577)<1e-12);assert.ok(Math.abs(dischargeVoltage(10,1,1)-3.6787944117144233)<1e-12);assert.ok(Math.abs(timeToChargeFraction(0.5,1)-Math.LN2)<1e-12);});
