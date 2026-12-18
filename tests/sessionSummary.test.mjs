import test from 'node:test';import assert from 'node:assert/strict';
import {summarizeSession} from '../src/core/sessionSummary.js';
test('counts unique views and actions, ignores unknown',()=>{
 const s=summarizeSession([{type:'view',id:'a'},{type:'view',id:'a'},{type:'view',id:'b'},
  {type:'select'},{type:'favourite'},{type:'teleport'},{type:'mystery'}]);
 assert.deepEqual(s,{uniqueViewed:2,selects:1,favourites:1,teleports:1,totalEvents:7});
 assert.equal(summarizeSession([]).totalEvents,0);});
