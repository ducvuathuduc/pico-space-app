import test from 'node:test'; import assert from 'node:assert/strict';
import {erlangB,erlangC,utilization} from '../src/core/erlangQueue.js';
test('erlangQueue',()=>{assert.ok(Math.abs(erlangB(1,1)-0.5)<1e-12);
assert.ok(erlangB(5,2)<erlangB(2,2));
assert.ok(erlangC(5,2)>0&&erlangC(5,2)<1);
assert.equal(erlangC(2,2),1);assert.equal(utilization(4,2),0.5);});
