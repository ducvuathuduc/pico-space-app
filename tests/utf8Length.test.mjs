import test from 'node:test'; import assert from 'node:assert/strict';
import {utf8ByteLength,truncateUtf8,codePointCount} from '../src/core/utf8Length.js';
test('utf8Length',()=>{assert.equal(utf8ByteLength('abc'),3);assert.equal(utf8ByteLength('é'),2);
assert.equal(utf8ByteLength('😀'),4);assert.equal(codePointCount('a😀b'),3);
assert.equal(truncateUtf8('a😀b',3),'a');assert.equal(truncateUtf8('a😀b',5),'a😀');});
