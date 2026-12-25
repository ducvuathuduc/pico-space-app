import test from 'node:test'; import assert from 'node:assert/strict';
import {dividerOutput,dividerCurrent} from '../src/core/voltageDivider.js';
test('voltageDivider',()=>{assert.equal(dividerOutput(12,1000,1000),6);assert.equal(dividerOutput(10,3000,1000),2.5);assert.equal(dividerCurrent(12,1000,1000),0.006);});
