import test from 'node:test'; import assert from 'node:assert/strict';
import {luhnValid,luhnCheckDigit,maskCard} from '../src/core/luhnCheck.js';
test('luhnCheck',()=>{assert.ok(luhnValid('4242 4242 4242 4242'));assert.ok(!luhnValid('4242424242424241'));
assert.equal(luhnCheckDigit('424242424242424'),'2');assert.equal(maskCard('4242424242424242'),'************4242');});
