import test from 'node:test'; import assert from 'node:assert/strict';
import {BETZ_LIMIT,windPower,maxWindPower,sweptArea} from '../src/core/windPower.js';
test('windPower',()=>{assert.ok(Math.abs(BETZ_LIMIT-0.5925925925925926)<1e-15);assert.ok(Math.abs(sweptArea(1)-Math.PI)<1e-12);assert.ok(windPower(1.225,10,10)>70000&&windPower(1.225,10,10)<80000);assert.ok(maxWindPower(1.225,10,10)>windPower(1.225,10,10));});
