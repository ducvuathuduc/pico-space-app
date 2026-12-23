import test from 'node:test'; import assert from 'node:assert/strict';
import {poissonPmf,poissonCdf} from '../src/core/poissonProbability.js';
test('poissonProbability',()=>{assert.ok(Math.abs(poissonPmf(0,2)-Math.exp(-2))<1e-12);
assert.ok(Math.abs(poissonPmf(2,2)-2*Math.exp(-2))<1e-12);
assert.ok(poissonCdf(20,2)>0.999);});
