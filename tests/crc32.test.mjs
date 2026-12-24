import test from 'node:test'; import assert from 'node:assert/strict';
import {crc32,crc32Hex,verifyCrc32} from '../src/core/crc32.js';
test('crc32',()=>{assert.equal(crc32('123456789'),0xCBF43926);assert.equal(crc32(''),0);
assert.equal(crc32Hex('123456789'),'cbf43926');assert.ok(verifyCrc32('123456789','cbf43926'));
assert.ok(!verifyCrc32('123456788','cbf43926'));assert.equal(crc32(new Uint8Array([49,50,51])),crc32('123'));});
