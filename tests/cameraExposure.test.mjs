import test from 'node:test'; import assert from 'node:assert/strict';
import {exposureValue,shutterForEv} from '../src/core/cameraExposure.js';
test('cameraExposure',()=>{assert.ok(Math.abs(exposureValue(8,1/125)-13)<0.05);assert.ok(Math.abs(shutterForEv(8,13)-1/128)<1e-9);});
