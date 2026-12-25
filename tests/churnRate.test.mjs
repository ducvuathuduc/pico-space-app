import test from 'node:test'; import assert from 'node:assert/strict';
import {churnRate,retentionRate,projectedCustomers} from '../src/core/churnRate.js';
test('churnRate',()=>{assert.equal(churnRate(25,500),5);assert.equal(retentionRate(25,500),95);assert.equal(Math.round(projectedCustomers(1000,10,2)),810);});
