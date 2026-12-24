import test from 'node:test'; import assert from 'node:assert/strict';
import {fibonacci,fibonacciSequence,isFibonacci,goldenRatioApprox} from '../src/core/fibonacciSeq.js';
test('fibonacciSeq',()=>{assert.equal(fibonacci(10),55);assert.equal(fibonacci(0),0);
assert.deepEqual(fibonacciSequence(7),[0,1,1,2,3,5,8]);
assert.ok(isFibonacci(21));assert.ok(!isFibonacci(22));
assert.ok(Math.abs(goldenRatioApprox(20)-1.6180339887)<1e-6);});
