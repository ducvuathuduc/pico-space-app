import test from 'node:test'; import assert from 'node:assert/strict';
import {monthlyPayment,totalInterest} from '../src/core/loanPayment.js';
test('loanPayment',()=>{assert.equal(Math.round(monthlyPayment(12000,0,12)),1000);assert.equal(Math.round(monthlyPayment(100000,6,360)),600);assert.ok(totalInterest(100000,6,360)>115000);});
