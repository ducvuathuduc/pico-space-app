import test from 'node:test'; import assert from 'node:assert/strict';
import {compound,ruleOf72,doublingYears} from '../src/core/compoundGrowth.js';
test('compoundGrowth',()=>{assert.equal(Math.round(compound(1000,10,1,1)),1100);assert.equal(ruleOf72(8),9);assert.ok(Math.abs(doublingYears(10)-7.27)<0.01);});
