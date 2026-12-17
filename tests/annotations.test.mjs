import test from 'node:test'; import assert from 'node:assert/strict';
import {createAnnotations,parseAnnotations} from '../src/core/annotations.js';
test('annotations trim, cap, clear on empty and round-trip',()=>{
  const a=createAnnotations(); a.set('x','  hello  '); assert.equal(a.get('x'),'hello');
  assert.equal(a.set('y','z'.repeat(400)).length,280);
  a.set('x',''); assert.equal(a.has('x'),false);
  const b=parseAnnotations(a.serialize(),['y']); assert.equal(b.get('y').length,280);
  assert.equal(parseAnnotations('nope').size,0);});
