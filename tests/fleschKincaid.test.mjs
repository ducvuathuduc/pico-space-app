import test from 'node:test'; import assert from 'node:assert/strict';
import { countSyllables, textStats, readingEase, gradeLevel } from '../src/core/fleschKincaid.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('fleschKincaid', () => {
  assert.equal(countSyllables('cat'), 1);
  assert.equal(countSyllables('banana'), 3);
  const s = textStats('The cat sat.');
  assert.equal(s.words, 3); assert.equal(s.sentences, 1); assert.equal(s.syllables, 3);
  approx(readingEase('The cat sat.'), 119.2, 0.5);
  assert.ok(gradeLevel('The cat sat.') < 2);
});
