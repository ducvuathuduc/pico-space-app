// Undo stack (pure logic): curation edits (favourite, annotate, queue)
// can be undone/redone; a new action clears the redo branch.
export function createUndoStack(limit=50){
  if(!Number.isInteger(limit)||limit<=0) throw new Error('limit must be positive');
  let past=[],future=[];
  return {push(action){past.push(action);if(past.length>limit)past.shift();future=[];},
    undo(){const a=past.pop()??null; if(a)future.push(a); return a;},
    redo(){const a=future.pop()??null; if(a)past.push(a); return a;},
    get canUndo(){return past.length>0;}, get canRedo(){return future.length>0;},
    clear(){past=[];future=[];}};}
