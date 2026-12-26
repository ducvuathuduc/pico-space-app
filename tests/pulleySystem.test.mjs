import test from 'node:test'; import assert from 'node:assert/strict';
import {pulleyEffort,ropePulled,mechanicalAdvantage} from '../src/core/pulleySystem.js';
test('pulleySystem',()=>{assert.equal(pulleyEffort(400,4),100);assert.equal(pulleyEffort(400,4,0.8),125);assert.equal(ropePulled(2,4),8);assert.equal(mechanicalAdvantage(400,100),4);});
