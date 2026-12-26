import test from 'node:test'; import assert from 'node:assert/strict';
import {GAS_CONSTANT,gasPressure,gasVolume,gasMoles,gasTemperature} from '../src/core/idealGas.js';
test('idealGas',()=>{assert.ok(Math.abs(gasPressure(1,273.15,0.022414)-101325)<200);assert.ok(Math.abs(gasMoles(101325,0.022414,273.15)-1)<0.01);assert.ok(Math.abs(gasTemperature(gasPressure(2,300,0.05),0.05,2)-300)<1e-9);assert.ok(Math.abs(gasVolume(1,300,gasPressure(1,300,0.02))-0.02)<1e-12);});
