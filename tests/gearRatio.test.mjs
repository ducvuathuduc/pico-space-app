import test from 'node:test'; import assert from 'node:assert/strict';
import {gearRatio,outputRpm,outputTorque} from '../src/core/gearRatio.js';
test('gearRatio',()=>{assert.equal(gearRatio(20,60),3);assert.equal(outputRpm(3000,3),1000);assert.equal(outputTorque(50,3,0.9),135);});
