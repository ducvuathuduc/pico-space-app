import test from 'node:test'; import assert from 'node:assert/strict';
import {taxDue,effectiveRate} from '../src/core/progressiveTax.js';
test('progressiveTax',()=>{const b=[{upTo:10000,rate:0.1},{upTo:40000,rate:0.2},{rate:0.3}];assert.equal(taxDue(50000,b),10000);assert.equal(effectiveRate(50000,b),0.2);assert.equal(taxDue(5000,b),500);});
