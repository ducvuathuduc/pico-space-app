import test from 'node:test'; import assert from 'node:assert/strict';
import {gcd,lcm,areCoprime,gcdMany} from '../src/core/gcdLcm.js';
test('gcdLcm',()=>{assert.equal(gcd(48,36),12);assert.equal(lcm(4,6),12);assert.equal(areCoprime(8,15),true);assert.equal(areCoprime(8,12),false);assert.equal(gcdMany([24,36,60]),12);});
