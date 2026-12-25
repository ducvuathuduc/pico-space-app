import test from 'node:test'; import assert from 'node:assert/strict';
import {ledResistor,resistorPower,nearestE12} from '../src/core/ledResistor.js';
test('ledResistor',()=>{assert.equal(ledResistor(5,2,0.02),150);assert.equal(resistorPower(5,2,0.02),0.06);assert.equal(nearestE12(150),150);assert.equal(nearestE12(160),180);});
