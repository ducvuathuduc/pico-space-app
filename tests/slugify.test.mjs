import test from 'node:test';import assert from 'node:assert/strict';
import {slugify} from '../src/core/slugify.js';
test('diacritics, punctuation, empty fallback',()=>{
 assert.equal(slugify('Đồ Gốm Bát Tràng!'),'do-gom-bat-trang');
 assert.equal(slugify('  Bronze   Mask  '),'bronze-mask');
 assert.equal(slugify(''),'exhibit');assert.equal(slugify('!!!'),'exhibit');});
