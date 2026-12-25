import test from 'node:test'; import assert from 'node:assert/strict';
import {dailyYieldKwh,panelsNeeded} from '../src/core/solarYield.js';
test('solarYield',()=>{assert.equal(dailyYieldKwh(5,4.5),18);assert.equal(panelsNeeded(18,450,4.5),12);});
