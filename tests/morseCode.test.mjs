import test from 'node:test'; import assert from 'node:assert/strict';
import {toMorse,fromMorse} from '../src/core/morseCode.js';
test('morseCode',()=>{assert.equal(toMorse('SOS'),'... --- ...');assert.equal(fromMorse('... --- ...'),'SOS');assert.equal(toMorse('PICO'),'.--. .. -.-. ---');});
