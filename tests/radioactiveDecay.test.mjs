import test from 'node:test'; import assert from 'node:assert/strict';
import {remainingFraction,remainingAmount,decayConstant,halfLivesElapsed} from '../src/core/radioactiveDecay.js';
test('radioactiveDecay',()=>{assert.equal(remainingFraction(10,10),0.5);assert.equal(remainingAmount(100,20,10),25);assert.ok(Math.abs(decayConstant(10)-0.06931471805599453)<1e-15);assert.equal(halfLivesElapsed(30,10),3);});
