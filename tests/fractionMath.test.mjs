import test from 'node:test'; import assert from 'node:assert/strict';
import {gcd,lcm,simplifyFraction,addFractions,fractionToDecimal} from '../src/core/fractionMath.js';
test('fractionMath',()=>{assert.equal(gcd(1920,1080),120);assert.equal(lcm(4,6),12);
assert.deepEqual(simplifyFraction(1920,1080),{n:16,d:9});
assert.deepEqual(addFractions({n:1,d:2},{n:1,d:3}),{n:5,d:6});
assert.equal(fractionToDecimal({n:1,d:4}),0.25);});
