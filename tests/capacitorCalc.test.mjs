import test from 'node:test'; import assert from 'node:assert/strict';
import {capacitorCharge,capacitorEnergy,parallelCapacitance,seriesCapacitance} from '../src/core/capacitorCalc.js';
test('capacitorCalc',()=>{assert.equal(capacitorCharge(0.001,10),0.01);assert.equal(capacitorEnergy(2,3),9);assert.equal(parallelCapacitance([1,2,3]),6);assert.ok(Math.abs(seriesCapacitance([2,2])-1)<1e-12);});
