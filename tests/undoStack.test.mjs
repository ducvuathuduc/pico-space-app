import test from 'node:test'; import assert from 'node:assert/strict';
import {createUndoStack} from '../src/core/undoStack.js';
test('undo/redo walk history; new push clears redo; limit caps',()=>{
  const s=createUndoStack(2); s.push('a'); s.push('b'); s.push('c');
  assert.equal(s.undo(),'c'); assert.equal(s.undo(),'b');
  assert.equal(s.undo(),null); assert.equal(s.redo(),'b');
  s.push('d'); assert.equal(s.canRedo,false); assert.throws(()=>createUndoStack(0));});
