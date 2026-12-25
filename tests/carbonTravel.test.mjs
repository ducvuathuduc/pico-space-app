import test from 'node:test'; import assert from 'node:assert/strict';
import {CO2_G_PER_KM,tripCo2Kg,treesToOffset} from '../src/core/carbonTravel.js';
test('carbonTravel',()=>{assert.equal(tripCo2Kg('car',100),19.2);assert.equal(tripCo2Kg('bike',50),0);assert.equal(treesToOffset(210),10);});
