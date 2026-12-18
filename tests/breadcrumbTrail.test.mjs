import test from 'node:test';import assert from 'node:assert/strict';
import {createTrail} from '../src/core/breadcrumbTrail.js';
test('trail dedupes, bounds and reports back target',()=>{
 const t=createTrail(3);t.visit('a');t.visit('b');t.visit('a');
 assert.deepEqual(t.list(),['a','b']);assert.equal(t.back(),'b');
 t.visit('c');t.visit('d');assert.deepEqual(t.list(),['d','c','a']);
 t.clear();assert.equal(t.size,0);assert.equal(t.back(),null);});
