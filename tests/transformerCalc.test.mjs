import test from 'node:test'; import assert from 'node:assert/strict';
import {turnsRatio,secondaryVoltage,secondaryCurrent,reflectedImpedance} from '../src/core/transformerCalc.js';
test('transformerCalc',()=>{assert.equal(turnsRatio(1000,100),0.1);assert.equal(secondaryVoltage(230,0.1),23);assert.equal(secondaryCurrent(1,0.1),10);assert.equal(reflectedImpedance(8,0.5),32);});
