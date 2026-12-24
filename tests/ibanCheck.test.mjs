import test from 'node:test'; import assert from 'node:assert/strict';
import {isValidIban,formatIban} from '../src/core/ibanCheck.js';
test('ibanCheck',()=>{assert.ok(isValidIban('GB29 NWBK 6016 1331 9268 19'));
assert.ok(!isValidIban('GB29 NWBK 6016 1331 9268 18'));
assert.ok(isValidIban('DE89370400440532013000'));
assert.equal(formatIban('GB29NWBK60161331926819'),'GB29 NWBK 6016 1331 9268 19');});
