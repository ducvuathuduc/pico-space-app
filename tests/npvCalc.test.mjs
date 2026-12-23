import test from 'node:test'; import assert from 'node:assert/strict';
import {npv,paybackPeriod} from '../src/core/npvCalc.js';
test('npvCalc',()=>{assert.equal(npv(0,[-100,60,60]),20);
assert.ok(Math.abs(npv(0.1,[-100,110]))<1e-9);
assert.equal(paybackPeriod([-100,50,50]),2);
assert.equal(paybackPeriod([-100,10]),Infinity);});
