import test from 'node:test'; import assert from 'node:assert/strict';
import {pressure,hydrostaticPressure,atmToPa,paToAtm,forceFromPressure} from '../src/core/pressureCalc.js';
test('pressureCalc',()=>{assert.equal(pressure(100,2),50);assert.ok(Math.abs(hydrostaticPressure(1000,10)-98066.5)<1e-6);assert.equal(atmToPa(2),202650);assert.equal(paToAtm(101325),1);assert.equal(forceFromPressure(50,2),100);});
