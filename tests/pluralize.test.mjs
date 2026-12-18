import test from 'node:test';import assert from 'node:assert/strict';
import {countLabel} from '../src/core/pluralize.js';
test('en singular/plural, vi invariant',()=>{
 assert.equal(countLabel(1,'exhibit'),'1 exhibit');
 assert.equal(countLabel(6,'exhibit'),'6 exhibits');
 assert.equal(countLabel(0,'exhibit'),'0 exhibits');
 assert.equal(countLabel(6,'hiện vật','vi'),'6 hiện vật');});
