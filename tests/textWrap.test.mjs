import test from 'node:test';import assert from 'node:assert/strict';
import {wrapText} from '../src/core/textWrap.js';
test('wraps on word boundaries, splits long words',()=>{
 assert.deepEqual(wrapText('the quick brown fox jumps',10),['the quick','brown fox','jumps']);
 assert.deepEqual(wrapText('abcdefghij',4),['abcd','efgh','ij']);
 assert.deepEqual(wrapText('   '),[]);});
