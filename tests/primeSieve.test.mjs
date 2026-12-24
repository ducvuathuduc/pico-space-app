import test from 'node:test'; import assert from 'node:assert/strict';
import {primesUpTo,isPrime,nextPrime} from '../src/core/primeSieve.js';
test('primeSieve',()=>{assert.deepEqual(primesUpTo(20),[2,3,5,7,11,13,17,19]);
assert.ok(isPrime(97));assert.ok(!isPrime(91));assert.ok(!isPrime(1));
assert.equal(nextPrime(100),101);assert.equal(nextPrime(13),13);});
