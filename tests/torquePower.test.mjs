import test from 'node:test'; import assert from 'node:assert/strict';
import {powerFromTorque,torqueFromPower,wattsToHp} from '../src/core/torquePower.js';
test('torquePower',()=>{assert.ok(Math.abs(powerFromTorque(100,3000)-31416)<1);assert.ok(Math.abs(torqueFromPower(31416,3000)-100)<0.01);assert.ok(Math.abs(wattsToHp(745.7)-1)<1e-9);});
