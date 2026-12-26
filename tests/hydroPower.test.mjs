import test from 'node:test'; import assert from 'node:assert/strict';
import {hydroPower,flowForPower} from '../src/core/hydroPower.js';
test('hydroPower',()=>{assert.ok(Math.abs(hydroPower(1,10,1)-98066.5)<1e-6);assert.ok(Math.abs(flowForPower(hydroPower(2,15),15)-2)<1e-12);assert.ok(hydroPower(10,100)>8000000);});
