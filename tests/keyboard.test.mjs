import test from 'node:test'; import assert from 'node:assert/strict';
import { actionForKey, helpLine } from '../src/core/keyboard.js';
test('maps keys incl. shift+tab; unknown keys are null', () => {
  assert.equal(actionForKey('Tab'), 'next');
  assert.equal(actionForKey('Tab', { shiftKey: true }), 'prev');
  assert.equal(actionForKey('F'), 'toggle-favourite');
  assert.equal(actionForKey('z'), null); assert.equal(actionForKey(''), null);
});
test('help line mentions tour and favourite without duplicates', () => {
  const h = helpLine(); assert.match(h, /guided tour/); assert.match(h, /favourite/);
  assert.equal(h.split('Q/E snap-turn').length - 1, 1);
});
