import test from 'node:test'; import assert from 'node:assert/strict';
import {percentChange,percentOf,applyPercent,reversePercent} from '../src/core/percentageChange.js';
test('percentageChange',()=>{assert.equal(percentChange(80,100),25);assert.equal(percentChange(100,80),-20);assert.equal(percentOf(25,200),12.5);assert.ok(Math.abs(applyPercent(200,10)-220)<1e-9);assert.ok(Math.abs(reversePercent(220,10)-200)<1e-9);});
