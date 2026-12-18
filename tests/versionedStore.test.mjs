import test from 'node:test';import assert from 'node:assert/strict';
import {serializeVersioned,parseVersioned} from '../src/core/versionedStore.js';
test('round trip, migrate old, garbage falls back',()=>{
 assert.deepEqual(parseVersioned(serializeVersioned({a:1})),{a:1});
 const old=JSON.stringify({version:1,data:{vol:5}});
 assert.deepEqual(parseVersioned(old,{migrate:(d,v)=>({volume:d.vol,from:v})}),{volume:5,from:1});
 assert.equal(parseVersioned('not json',{fallback:'fb'}),'fb');
 assert.equal(parseVersioned(old,{fallback:'fb'}),'fb');});
