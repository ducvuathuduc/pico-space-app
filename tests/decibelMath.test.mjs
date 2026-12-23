import test from 'node:test'; import assert from 'node:assert/strict';
import {addDecibels,amplitudeToDb,dbToAmplitude,decibelDifferenceRatio} from '../src/core/decibelMath.js';
test('decibelMath',()=>{assert.ok(Math.abs(addDecibels([60,60])-63.0103)<0.001);
assert.equal(amplitudeToDb(10),20);assert.equal(dbToAmplitude(20),10);
assert.equal(decibelDifferenceRatio(10),10);});
