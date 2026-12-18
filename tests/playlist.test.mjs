import test from 'node:test';import assert from 'node:assert/strict';
import {createPlaylist} from '../src/core/playlist.js';
test('repeat all wraps, off stops, one holds',()=>{
 const p=createPlaylist(['a','b']);assert.equal(p.current(),'a');
 assert.equal(p.next(),'b');assert.equal(p.next(),'a');assert.equal(p.previous(),'b');
 const off=createPlaylist(['a'],{repeat:'off'});assert.equal(off.next(),null);
 const one=createPlaylist(['a','b'],{repeat:'one'});assert.equal(one.next(),'a');
 assert.equal(createPlaylist([]).current(),null);});
