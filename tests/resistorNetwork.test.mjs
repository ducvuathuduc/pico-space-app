import test from 'node:test'; import assert from 'node:assert/strict';
import {seriesResistance,parallelResistance,currentThrough,parallelBranchCurrent} from '../src/core/resistorNetwork.js';
test('resistorNetwork',()=>{assert.equal(seriesResistance([10,20,30]),60);assert.ok(Math.abs(parallelResistance([10,10])-5)<1e-12);assert.equal(currentThrough(12,4),3);assert.equal(parallelBranchCurrent(3,10,20),2);});
