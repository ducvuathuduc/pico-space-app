import test from 'node:test'; import assert from 'node:assert/strict';
import {binomialPmf,binomialCdf,binomialMean} from '../src/core/binomialProbability.js';
test('binomialProbability',()=>{assert.ok(Math.abs(binomialPmf(5,10,0.5)-0.24609375)<1e-9);
assert.ok(Math.abs(binomialCdf(10,10,0.5)-1)<1e-9);assert.equal(binomialMean(10,0.3),3);});
