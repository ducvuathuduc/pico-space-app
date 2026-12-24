import test from 'node:test'; import assert from 'node:assert/strict';
import {passwordPoolSize,passwordEntropyBits,passwordStrength,crackTimeSeconds} from '../src/core/passwordEntropy.js';
test('passwordEntropy',()=>{assert.equal(passwordPoolSize('abc'),26);assert.equal(passwordPoolSize('aA1!'),95);
assert.ok(Math.abs(passwordEntropyBits('abcd')-4*Math.log2(26))<1e-9);
assert.equal(passwordStrength('abc'),'very weak');
assert.equal(passwordStrength('Correct-Horse-Battery-9!'),'very strong');
assert.ok(crackTimeSeconds('Correct-Horse-Battery-9!')>crackTimeSeconds('abc'));});
