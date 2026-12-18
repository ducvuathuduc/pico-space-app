import test from 'node:test';import assert from 'node:assert/strict';
import {toCsv} from '../src/core/csvExport.js';
test('plain, comma, quote and missing fields',()=>{
 const csv=toCsv([{id:'a',name:'Vase, blue'},{id:'b',name:'Say "hi"'}],['id','name','note']);
 assert.equal(csv,'id,name,note\na,"Vase, blue",\nb,"Say ""hi""",\n');});
