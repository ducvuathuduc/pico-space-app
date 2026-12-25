import test from 'node:test'; import assert from 'node:assert/strict';
import {NOTES,transposeNote,transposeChord} from '../src/core/chordTranspose.js';
test('chordTranspose',()=>{assert.equal(transposeNote('C',2),'D');assert.equal(transposeNote('B',1),'C');assert.deepEqual(transposeChord(['C','E','G'],2),['D','F#','A']);});
