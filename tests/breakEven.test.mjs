import test from 'node:test'; import assert from 'node:assert/strict';
import {breakEvenUnits,contributionMargin,profitAt} from '../src/core/breakEven.js';
test('breakEven',()=>{assert.equal(breakEvenUnits(1000,50,30),50);
assert.equal(contributionMargin(50,30),20);assert.equal(profitAt(50,1000,50,30),0);
assert.equal(breakEvenUnits(1000,30,30),Infinity);});
