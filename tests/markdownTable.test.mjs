import test from 'node:test';import assert from 'node:assert/strict';
import {toMarkdownTable} from '../src/core/markdownTable.js';
test('header, separator, escaped pipe',()=>{
 const md=toMarkdownTable([{id:'a',name:'x|y'}],['id','name']);
 assert.equal(md,'| id | name |\n| --- | --- |\n| a | x\\|y |');});
