import test from 'node:test'; import assert from 'node:assert/strict';
import {wavBytes,wavMB} from '../src/core/audioFileSize.js';
test('audioFileSize',()=>{assert.equal(wavBytes(60),10584000);assert.ok(Math.abs(wavMB(60)-10.584)<1e-9);assert.equal(wavBytes(1,8000,8,1),8000);});
