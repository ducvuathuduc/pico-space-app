import test from 'node:test';import assert from 'node:assert/strict';
import {relativeTime} from '../src/core/relativeTime.js';
test('en/vi past and future',()=>{
 assert.equal(relativeTime(5*60000),'5m ago');assert.equal(relativeTime(2*3600000),'2h ago');
 assert.equal(relativeTime(3*86400000,'vi'),'3 ngày trước');
 assert.equal(relativeTime(-60000,'vi'),'sau 1 phút');assert.equal(relativeTime(-30000),'in 30s');});
