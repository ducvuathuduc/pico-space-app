import test from 'node:test'; import assert from 'node:assert/strict';
import {isValidIsbn13,isValidIsbn10,isValidIsbn,isbn13CheckDigit} from '../src/core/isbnCheck.js';
test('isbnCheck',()=>{assert.ok(isValidIsbn13('978-0-306-40615-7'));assert.ok(!isValidIsbn13('9780306406158'));
assert.ok(isValidIsbn10('0-306-40615-2'));assert.ok(!isValidIsbn10('0306406153'));
assert.ok(isValidIsbn('9780306406157'));assert.equal(isbn13CheckDigit('978030640615'),'7');});
