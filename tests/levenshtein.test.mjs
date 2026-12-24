import test from 'node:test'; import assert from 'node:assert/strict';
import {levenshtein,similarity,closestMatch} from '../src/core/levenshtein.js';
test('levenshtein',()=>{assert.equal(levenshtein('kitten','sitting'),3);assert.equal(levenshtein('','abc'),3);assert.equal(levenshtein('same','same'),0);
assert.equal(similarity('abc','abc'),1);assert.ok(similarity('gallery','gallary')>0.8);
assert.deepEqual(closestMatch('gallary',['museum','gallery','garden']),{match:'gallery',distance:1});});
