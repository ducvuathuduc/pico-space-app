import test from 'node:test'; import assert from 'node:assert/strict';
import{batteryWarn}from'../src/core/controllerBattery.js';
test('controllerBattery',()=>{assert.equal(batteryWarn(5),'critical');assert.equal(batteryWarn(80),'ok');});
