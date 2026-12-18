import test from 'node:test';import assert from 'node:assert/strict';
import {gradeNetwork,suitableForMultiuser} from '../src/core/networkGrade.js';
test('grades by combined score',()=>{
 assert.equal(gradeNetwork({rttMs:30,jitterMs:5}),'excellent');
 assert.equal(gradeNetwork({rttMs:100,jitterMs:10}),'good');
 assert.equal(gradeNetwork({rttMs:200}),'fair');assert.equal(gradeNetwork({rttMs:400}),'poor');
 assert.equal(gradeNetwork({}),'unknown');assert.equal(suitableForMultiuser({rttMs:50}),true);
 assert.equal(suitableForMultiuser({rttMs:500}),false);});
