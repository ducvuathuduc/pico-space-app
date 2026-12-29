import test from 'node:test'; import assert from 'node:assert/strict';
import { encodeVarint, decodeVarint, zigzagEncode, zigzagDecode } from '../src/core/varintCodec.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('varintCodec', () => {
assert.deepEqual(encodeVarint(0), [0]);
assert.deepEqual(encodeVarint(127), [127]);
assert.deepEqual(encodeVarint(128), [128, 1]);
assert.deepEqual(encodeVarint(300), [172, 2]);
assert.deepEqual(decodeVarint([172, 2, 99]), { value: 300, bytesRead: 2 });
assert.equal(decodeVarint(encodeVarint(123456789)).value, 123456789);
assert.equal(zigzagEncode(-1), 1);
assert.equal(zigzagEncode(1), 2);
assert.equal(zigzagDecode(zigzagEncode(-42)), -42);
assert.throws(() => encodeVarint(-1), RangeError);
});
