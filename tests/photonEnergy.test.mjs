import test from 'node:test'; import assert from 'node:assert/strict';
import {photonEnergy,photonEnergyFromWavelength,joulesToEv,wavelengthFromEnergy} from '../src/core/photonEnergy.js';
test('photonEnergy',()=>{const green=photonEnergyFromWavelength(532e-9);assert.ok(Math.abs(joulesToEv(green)-2.33)<0.01);assert.ok(Math.abs(wavelengthFromEnergy(green)-532e-9)<1e-15);assert.ok(photonEnergy(1e15)>0);});
