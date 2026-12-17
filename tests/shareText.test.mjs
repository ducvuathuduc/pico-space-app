import test from 'node:test'; import assert from 'node:assert/strict';
import {shareText,truncateForShare} from '../src/core/shareText.js';
test('share text carries title, subtitle and deep link',()=>{
  const s=shareText({id:'torus-knot',title:'Torus Knot',subtitle:'Topology'},
    'https://example.test/gallery/');
  assert.ok(s.includes('Torus Knot')); assert.ok(s.includes('?exhibit=torus-knot'));
  assert.throws(()=>shareText({},'x'));
  assert.equal(truncateForShare('hello',10),'hello');
  assert.ok(truncateForShare('x'.repeat(50),10).endsWith('…'));});
