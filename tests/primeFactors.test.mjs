import test from 'node:test'; import assert from 'node:assert/strict';
import {isPrime,primeFactors,distinctPrimeFactors} from '../src/core/primeFactors.js';
test('primeFactors',()=>{assert.equal(isPrime(97),true);assert.equal(isPrime(91),false);assert.equal(isPrime(1),false);assert.deepEqual(primeFactors(360),[2,2,2,3,3,5]);assert.deepEqual(distinctPrimeFactors(360),[2,3,5]);assert.deepEqual(primeFactors(13),[13]);});
