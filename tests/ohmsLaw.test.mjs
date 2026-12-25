import test from 'node:test'; import assert from 'node:assert/strict';
import {voltage,current,resistance,powerW} from '../src/core/ohmsLaw.js';
test('ohmsLaw',()=>{assert.equal(voltage(2,6),12);assert.equal(current(12,6),2);assert.equal(resistance(12,2),6);assert.equal(powerW(12,2),24);});
