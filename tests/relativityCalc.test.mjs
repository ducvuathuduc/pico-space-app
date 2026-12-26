import test from 'node:test'; import assert from 'node:assert/strict';
import {lorentzGamma,dilatedTime,contractedLength,restEnergy,LIGHT_SPEED} from '../src/core/relativityCalc.js';
test('relativityCalc',()=>{assert.equal(lorentzGamma(0),1);assert.ok(Math.abs(lorentzGamma(0.6*LIGHT_SPEED)-1.25)<1e-12);assert.ok(Math.abs(dilatedTime(4,0.6*LIGHT_SPEED)-5)<1e-12);assert.ok(Math.abs(contractedLength(10,0.6*LIGHT_SPEED)-8)<1e-12);assert.ok(restEnergy(1)>8.9e16);});
