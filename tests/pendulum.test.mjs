import test from 'node:test'; import assert from 'node:assert/strict';
import {pendulumPeriod,pendulumFrequency,pendulumAngle} from '../src/core/pendulum.js';
test('pendulum',()=>{assert.ok(Math.abs(pendulumPeriod(1)-2.006)<0.001);
assert.ok(Math.abs(pendulumFrequency(1)*pendulumPeriod(1)-1)<1e-12);
assert.equal(pendulumAngle(0.3,1,0),0.3);});
