import test from 'node:test'; import assert from 'node:assert/strict';
import {fileSizeMB,bitrateMbps} from '../src/core/videoBitrate.js';
test('videoBitrate',()=>{assert.equal(fileSizeMB(8,60),60);assert.equal(bitrateMbps(60,60),8);assert.equal(fileSizeMB(25,3600),11250);});
