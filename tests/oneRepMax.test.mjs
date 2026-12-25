import test from 'node:test'; import assert from 'node:assert/strict';
import {epley,brzycki,percentOfMax} from '../src/core/oneRepMax.js';
test('oneRepMax',()=>{assert.equal(epley(100,1),100);assert.equal(Math.round(epley(100,10)),133);assert.equal(Math.round(brzycki(100,10)),133);assert.equal(percentOfMax(80,100),80);});
