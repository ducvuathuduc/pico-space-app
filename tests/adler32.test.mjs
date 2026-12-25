import test from 'node:test'; import assert from 'node:assert/strict';
import {adler32} from '../src/core/adler32.js';
test('adler32',()=>{assert.equal(adler32('Wikipedia'),300286872);assert.equal(adler32(''),1);assert.equal(adler32('abc'),38600999);});
