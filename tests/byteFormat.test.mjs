import test from 'node:test'; import assert from 'node:assert/strict';
import {formatBytes,parseBytes} from '../src/core/byteFormat.js';
test('byteFormat',()=>{assert.equal(formatBytes(0),'0 B');assert.equal(formatBytes(512),'512 B');
assert.equal(formatBytes(1536),'1.5 KB');assert.equal(formatBytes(1024**3),'1 GB');
assert.equal(parseBytes('1.5 KB'),1536);assert.equal(parseBytes('2 MB'),2*1024*1024);});
