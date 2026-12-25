import test from 'node:test'; import assert from 'node:assert/strict';
import {caesar,rot13} from '../src/core/caesarCipher.js';
test('caesarCipher',()=>{assert.equal(caesar('Hello',3),'Khoor');assert.equal(caesar('Khoor',-3),'Hello');assert.equal(rot13(rot13('PicoSpace')),'PicoSpace');});
