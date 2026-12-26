import test from 'node:test'; import assert from 'node:assert/strict';
import {peakWavelength,radiatedPowerPerArea,radiatedPower} from '../src/core/blackbody.js';
test('blackbody',()=>{assert.ok(Math.abs(peakWavelength(5778)-5.015e-7)<2e-9);assert.ok(Math.abs(radiatedPowerPerArea(300)-459.3)<1);assert.ok(Math.abs(radiatedPower(300,2)-2*radiatedPowerPerArea(300))<1e-9);});
