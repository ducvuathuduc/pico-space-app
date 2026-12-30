import test from 'node:test'; import assert from 'node:assert/strict';
import { base58Encode, base58Decode } from '../src/core/base58Codec.js';
test('base58Codec', () => {
// "Hello World!" is the canonical Base58 example.
const bytes=[...new TextEncoder().encode('Hello World!')];
assert.equal(base58Encode(bytes),'2NEpo7TZRRrLZSi2U');
assert.deepEqual(base58Decode('2NEpo7TZRRrLZSi2U'),bytes);
assert.equal(base58Encode([0,0,1]),'112');
assert.deepEqual(base58Decode('112'),[0,0,1]);
assert.throws(()=>base58Decode('0'),RangeError);
});
